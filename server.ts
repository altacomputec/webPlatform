import 'dotenv/config';
import express from 'express';
import http from 'http';
import path from 'path';
import {
  addCareer,
  addMilestone,
  createLead,
  deleteArticle,
  deleteMilestone,
  getAdminSnapshot,
  getPublicSiteData,
  recordAnalyticsEvent,
  updateLeadStatus,
  updateSettings,
  updateStats,
  upsertArticle,
  upsertLeadership,
  upsertProject,
} from './server/store.ts';
import {
  addManualKnowledgeDocument,
  crawlAltaWebsite,
  deleteKnowledgeChunk,
  generateAskAiAnswer,
  generateChunkEmbeddings,
  getKbSnapshot,
  recordSourceClick,
  runAskAiQaSuite,
  streamAskAiAnswer,
  syncCmsAndPdfChunks,
  toggleExcludedUrl,
} from './server/rag.ts';
import type { CmsRole, LeadStatus, RagPageCategory } from './src/types/alta.ts';

const PORT = 3000;
const VALID_ROLES: CmsRole[] = [
  'Super Administrator',
  'Website Administrator',
  'Content Editor',
  'Marketing Manager',
  'Business Development Manager',
  'Read-only Analyst',
];

function getActorRole(req: express.Request): CmsRole {
  const header = req.header('x-alta-role');
  if (header && VALID_ROLES.includes(header as CmsRole)) {
    return header as CmsRole;
  }
  return 'Super Administrator';
}

function canWriteContent(role: CmsRole): boolean {
  return role !== 'Read-only Analyst' && role !== 'Business Development Manager';
}

function canManageLeads(role: CmsRole): boolean {
  return (
    role === 'Super Administrator' ||
    role === 'Website Administrator' ||
    role === 'Marketing Manager' ||
    role === 'Business Development Manager'
  );
}

// Simple in-memory rate limit per IP for lead form protection
const leadRateWindow = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = leadRateWindow.get(ip);
  if (!entry || now > entry.resetAt) {
    leadRateWindow.set(ip, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= 25) {
    return false;
  }
  entry.count += 1;
  return true;
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  app.use(express.json({ limit: '1mb' }));

  // Basic security headers
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // 301 Legacy URL Redirects from existing altacomputec.com sitemap
  const legacyRedirects: Record<string, string> = {
    '/about-us': '/about',
    '/servers': '/solutions/enterprise-infrastructure',
    '/storage': '/solutions/enterprise-infrastructure',
    '/data-center': '/solutions/data-center-solutions',
    '/software': '/solutions/enterprise-software',
    '/technical-support': '/solutions/technical-support-managed-services',
    '/consultancy': '/solutions/consultancy-advisory',
    '/other-solutions': '/solutions/digital-workplace-collaboration',
    '/blog': '/insights',
    '/cybersecurity-awareness': '/insights',
    '/privacy-policy': '/privacy',
    '/terms-and-conditions': '/terms',
  };

  Object.entries(legacyRedirects).forEach(([fromPath, toPath]) => {
    app.get(fromPath, (_req, res) => {
      res.redirect(301, toPath);
    });
  });

  // Dynamic robots.txt and XML sitemap
  app.get('/robots.txt', (_req, res) => {
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /admin',
        'Disallow: /api/',
        'Sitemap: https://altacomputec.com/sitemap.xml',
      ].join('\n'),
    );
  });

  app.get('/sitemap.xml', (_req, res) => {
    const data = getPublicSiteData();
    const staticRoutes = [
      '/',
      '/about',
      '/solutions',
      '/industries',
      '/ai-transformation',
      '/partners',
      '/projects',
      '/insights',
      '/gitex-2026',
      '/careers',
      '/contact',
      '/privacy',
      '/terms',
      '/architecture',
    ];
    const solutionRoutes = data.solutions.map((s) => `/solutions/${s.slug}`);
    const industryRoutes = data.industries.map((i) => `/industries/${i.slug}`);
    const urls = [...staticRoutes, ...solutionRoutes, ...industryRoutes];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>https://altacomputec.com${u}</loc>
    <changefreq>weekly</changefreq>
  </url>`,
  )
  .join('\n')}
</urlset>`;
    res.type('application/xml').send(xml);
  });

  // Public API
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'alta-computec-platform',
      askAiConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
    });
  });

  app.get('/api/site-data', (_req, res) => {
    res.json(getPublicSiteData());
  });

  app.post('/api/analytics/event', (req, res) => {
    const { eventType, label, path: eventPath } = req.body ?? {};
    if (!eventType || !label) {
      res.status(400).json({ error: 'Invalid analytics payload' });
      return;
    }
    recordAnalyticsEvent(eventType, String(label).slice(0, 140), String(eventPath ?? '/').slice(0, 140));
    res.status(201).json({ recorded: true });
  });

  // Lead & Inquiry submission (covers all 8 inquiry types + GITEX + AI Assessment)
  app.post('/api/leads', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(ip)) {
      res.status(429).json({ error: 'Too many requests. Please wait a minute and try again.' });
      return;
    }

    const body = req.body ?? {};
    // Honeypot anti-spam check
    if (body.websiteTrap) {
      res.status(400).json({ error: 'Invalid submission.' });
      return;
    }

    const fullName = String(body.fullName ?? '').trim();
    const organization = String(body.organization ?? '').trim();
    const email = String(body.email ?? '').trim();
    const consentAccepted = Boolean(body.consentAccepted);

    if (fullName.length < 2 || organization.length < 2) {
      res.status(400).json({ error: 'Please provide your full name and organization.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      res.status(400).json({ error: 'Please provide a valid business email address.' });
      return;
    }

    if (!consentAccepted) {
      res.status(400).json({ error: 'Privacy consent must be accepted before submitting.' });
      return;
    }

    const lead = createLead({
      leadType: body.leadType || 'General Inquiry',
      fullName,
      organization,
      jobTitle: String(body.jobTitle ?? '').trim() || 'Not specified',
      country: String(body.country ?? '').trim() || 'Ethiopia',
      email,
      phone: String(body.phone ?? '').trim() || 'Not provided',
      industry: String(body.industry ?? '').trim() || 'Enterprise',
      interestArea: String(body.interestArea ?? '').trim() || 'General Consultation',
      meetingPreference: body.meetingPreference ? String(body.meetingPreference).trim() : undefined,
      message: String(body.message ?? '').trim(),
      consentAccepted,
      assessmentScore: typeof body.assessmentScore === 'number' ? body.assessmentScore : undefined,
      assessmentTier: body.assessmentTier ? String(body.assessmentTier) : undefined,
      assessmentDimensions: body.assessmentDimensions ?? undefined,
    });

    res.status(201).json({
      lead,
      acknowledgement: `Thank you, ${lead.fullName}. Your request (${lead.referenceCode}) has been logged for ALTA Computec's advisory team.`,
    });
  });

  // CMS & Executive Analytics Endpoints
  app.get('/api/cms/snapshot', (_req, res) => {
    res.json(getAdminSnapshot());
  });

  app.put('/api/cms/stats', (req, res) => {
    const role = getActorRole(req);
    if (!canWriteContent(role)) {
      res.status(403).json({ error: `Role "${role}" does not have permission to edit company indicators.` });
      return;
    }
    if (!Array.isArray(req.body?.stats)) {
      res.status(400).json({ error: 'Expected stats array.' });
      return;
    }
    res.json({ stats: updateStats(req.body.stats, role) });
    syncCmsAndPdfChunks();
  });

  app.put('/api/cms/settings', (req, res) => {
    const role = getActorRole(req);
    if (role !== 'Super Administrator' && role !== 'Website Administrator' && role !== 'Marketing Manager') {
      res.status(403).json({ error: `Role "${role}" cannot modify corporate settings.` });
      return;
    }
    res.json({ settings: updateSettings(req.body ?? {}, role) });
  });

  app.post('/api/cms/articles', (req, res) => {
    const role = getActorRole(req);
    if (!canWriteContent(role)) {
      res.status(403).json({ error: `Role "${role}" has read-only or BD access.` });
      return;
    }
    const article = req.body;
    if (!article?.title || !article?.summary) {
      res.status(400).json({ error: 'Article title and summary are required.' });
      return;
    }
    res.status(201).json({ articles: upsertArticle(article, role) });
    syncCmsAndPdfChunks();
  });

  app.delete('/api/cms/articles/:id', (req, res) => {
    const role = getActorRole(req);
    if (role !== 'Super Administrator' && role !== 'Website Administrator') {
      res.status(403).json({ error: `Only Administrators can delete published articles.` });
      return;
    }
    res.json({ articles: deleteArticle(req.params.id, role) });
    syncCmsAndPdfChunks();
  });

  app.post('/api/cms/projects', (req, res) => {
    const role = getActorRole(req);
    if (!canWriteContent(role)) {
      res.status(403).json({ error: `Role "${role}" cannot edit project case studies.` });
      return;
    }
    res.status(201).json({ projects: upsertProject(req.body, role) });
    syncCmsAndPdfChunks();
  });

  app.post('/api/cms/milestones', (req, res) => {
    const role = getActorRole(req);
    if (!canWriteContent(role)) {
      res.status(403).json({ error: `Role "${role}" cannot add milestones.` });
      return;
    }
    res.status(201).json({ milestones: addMilestone(req.body, role) });
  });

  app.delete('/api/cms/milestones/:id', (req, res) => {
    const role = getActorRole(req);
    if (role !== 'Super Administrator' && role !== 'Website Administrator') {
      res.status(403).json({ error: `Only Administrators can remove milestones.` });
      return;
    }
    res.json({ milestones: deleteMilestone(req.params.id, role) });
  });

  app.post('/api/cms/leadership', (req, res) => {
    const role = getActorRole(req);
    if (!canWriteContent(role)) {
      res.status(403).json({ error: `Role "${role}" cannot update leadership slots.` });
      return;
    }
    res.json({ leadership: upsertLeadership(req.body, role) });
  });

  app.post('/api/cms/careers', (req, res) => {
    const role = getActorRole(req);
    if (!canWriteContent(role)) {
      res.status(403).json({ error: `Role "${role}" cannot post career openings.` });
      return;
    }
    res.status(201).json({ careers: addCareer(req.body, role) });
  });

  app.patch('/api/cms/leads/:id', (req, res) => {
    const role = getActorRole(req);
    if (!canManageLeads(role)) {
      res.status(403).json({ error: `Role "${role}" cannot modify lead workflow status.` });
      return;
    }
    const status = req.body?.status as LeadStatus;
    const updated = updateLeadStatus(req.params.id, status, role);
    if (!updated) {
      res.status(404).json({ error: 'Lead not found.' });
      return;
    }
    res.json({ lead: updated });
  });

  // ASK AI — Website-Grounded Knowledge Assistant & RAG Admin APIs
  app.post('/api/ask-ai/chat', async (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(ip)) {
      res.status(429).json({ error: 'Too many requests. Please wait a minute and try again.' });
      return;
    }

    const body = req.body ?? {};
    const question = typeof body.question === 'string' ? body.question.trim() : '';
    const conversationId = typeof body.conversationId === 'string' ? body.conversationId.slice(0, 64) : undefined;
    const rawHistory = Array.isArray(body.history) ? body.history : [];
    const history: { role: 'user' | 'assistant'; text: string }[] = rawHistory
      .filter(
        (h: unknown): h is { role: 'user' | 'assistant'; text: string } =>
          typeof h === 'object' &&
          h !== null &&
          ((h as { role?: unknown }).role === 'user' || (h as { role?: unknown }).role === 'assistant') &&
          typeof (h as { text?: unknown }).text === 'string',
      )
      .slice(-8);

    if (question.length < 2 || question.length > 1200) {
      res.status(400).json({ error: 'Please enter a valid question between 2 and 1,200 characters.' });
      return;
    }

    // Standard JSON mode (used directly when requested or as proxy-safe fallback)
    if (body.stream === false) {
      try {
        const result = await generateAskAiAnswer({
          question,
          conversationId,
          history,
        });
        res.json(result);
      } catch (err) {
        const status = (err as { statusCode?: number }).statusCode || 500;
        const message = err instanceof Error ? err.message : 'Unable to reach Gemini AI service.';
        res.status(status).json({ error: message });
      }
      return;
    }

    // Stream via Server-Sent Events (SSE) with HTTP/2 & reverse-proxy safe headers
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    const writeEvent = (payload: Record<string, unknown>) => {
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
      (res as unknown as { flush?: () => void }).flush?.();
    };

    try {
      const result = await streamAskAiAnswer({
        question,
        conversationId,
        history,
        onMeta: (meta) => writeEvent({ type: 'meta', ...meta }),
        onDelta: (delta) => writeEvent({ type: 'delta', text: delta }),
      });
      writeEvent({ type: 'done', latencyMs: result.latencyMs, confidence: result.confidence, sources: result.sources });
    } catch (err) {
      const status = (err as { statusCode?: number }).statusCode || 500;
      const message = err instanceof Error ? err.message : 'Unable to reach Gemini AI service.';
      writeEvent({ type: 'error', status, error: message });
    } finally {
      res.end();
    }
  });

  app.post('/api/ask-ai/source-click', (req, res) => {
    const docId = typeof req.body?.documentId === 'string' ? req.body.documentId.slice(0, 80) : undefined;
    recordSourceClick(docId);
    res.json({ ok: true });
  });

  app.get('/api/ask-ai/kb', (_req, res) => {
    res.json(getKbSnapshot());
  });

  app.post('/api/ask-ai/crawl', async (req, res) => {
    const role = getActorRole(req);
    if (!canWriteContent(role)) {
      res.status(403).json({ error: `Role "${role}" does not have permission to trigger KB crawls.` });
      return;
    }
    const includeLiveWeb = req.body?.includeLiveWeb !== false;
    const job = await crawlAltaWebsite(includeLiveWeb);
    res.json({ job, snapshot: getKbSnapshot() });
  });

  app.post('/api/ask-ai/embed', async (req, res) => {
    const role = getActorRole(req);
    if (!canWriteContent(role)) {
      res.status(403).json({ error: `Role "${role}" does not have permission to generate vector embeddings.` });
      return;
    }
    try {
      const stats = await generateChunkEmbeddings(35);
      res.json({ ...stats, snapshot: getKbSnapshot() });
    } catch (err) {
      const status = (err as { statusCode?: number }).statusCode || 500;
      res.status(status).json({ error: err instanceof Error ? err.message : 'Embedding generation failed.' });
    }
  });

  app.post('/api/ask-ai/documents', (req, res) => {
    const role = getActorRole(req);
    if (!canWriteContent(role)) {
      res.status(403).json({ error: `Role "${role}" cannot add KB documents.` });
      return;
    }
    const { pageTitle, pageUrl, pageCategory, sectionHeading, contentText } = req.body ?? {};
    if (!pageTitle || !contentText || String(contentText).trim().length < 20) {
      res.status(400).json({ error: 'Document title and content (at least 20 characters) are required.' });
      return;
    }
    const chunk = addManualKnowledgeDocument({
      pageTitle: String(pageTitle),
      pageUrl: String(pageUrl || 'https://altacomputec.com/about'),
      pageCategory: (pageCategory || 'About') as RagPageCategory,
      sectionHeading: String(sectionHeading || 'Approved Reference'),
      contentText: String(contentText),
    });
    res.status(201).json({ chunk, snapshot: getKbSnapshot() });
  });

  app.delete('/api/ask-ai/documents/:id', (req, res) => {
    const role = getActorRole(req);
    if (role !== 'Super Administrator' && role !== 'Website Administrator') {
      res.status(403).json({ error: 'Only Administrators can remove knowledge chunks.' });
      return;
    }
    const removed = deleteKnowledgeChunk(req.params.id);
    if (!removed) {
      res.status(404).json({ error: 'Knowledge document not found.' });
      return;
    }
    res.json({ removed: true, snapshot: getKbSnapshot() });
  });

  app.post('/api/ask-ai/exclude', (req, res) => {
    const role = getActorRole(req);
    if (role !== 'Super Administrator' && role !== 'Website Administrator') {
      res.status(403).json({ error: 'Only Administrators can exclude URLs from Ask AI.' });
      return;
    }
    const url = String(req.body?.url ?? '').trim();
    if (!url) {
      res.status(400).json({ error: 'URL is required.' });
      return;
    }
    const excludedUrls = toggleExcludedUrl(url);
    res.json({ excludedUrls, snapshot: getKbSnapshot() });
  });

  app.post('/api/ask-ai/qa-run', async (req, res) => {
    const role = getActorRole(req);
    if (!canWriteContent(role)) {
      res.status(403).json({ error: `Role "${role}" cannot run QA evaluation.` });
      return;
    }
    try {
      const results = await runAskAiQaSuite();
      res.json({ results });
    } catch (err) {
      const status = (err as { statusCode?: number }).statusCode || 500;
      res.status(status).json({ error: err instanceof Error ? err.message : 'QA evaluation failed.' });
    }
  });

  app.all('/api/*', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  // Vite dev middleware or production static build
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`ALTA Computec Platform running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
