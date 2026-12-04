import fs from 'fs';
import path from 'path';
import { ALTA_SEED_DATA } from '../src/data/altaSeed.ts';
import type {
  AnalyticsEvent,
  CareerOpening,
  CmsRole,
  CompanyStat,
  InsightArticle,
  LeadershipSlot,
  LeadStatus,
  LeadSubmission,
  Milestone,
  ProjectCaseStudy,
  SiteDatabase,
  SiteSettings,
} from '../src/types/alta.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'alta-cms.json');
let cachedDb: SiteDatabase | null = null;

function ensureDb(): SiteDatabase {
  if (cachedDb) return cachedDb;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DB_PATH)) {
      const initial = structuredClone(ALTA_SEED_DATA);
      cachedDb = initial;
      try {
        fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), 'utf-8');
      } catch {
        // Keep in-memory copy when filesystem is read-only
      }
      return initial;
    }
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as SiteDatabase;
    let updated = false;
    for (const seedInd of ALTA_SEED_DATA.industries) {
      if (!parsed.industries.some((i) => i.slug === seedInd.slug)) {
        parsed.industries.push(structuredClone(seedInd));
        updated = true;
      }
    }
    const projStat = parsed.stats.find((s) => s.id === 'stat-projects');
    if (projStat && projStat.value === '640+') {
      projStat.value = '1,350';
      projStat.label = 'Projects Delivered';
      projStat.footnote = 'Published in ALTA Computec Digital Profile v2.0 (GITEX Dubai 2026)';
      projStat.lastVerified = '2026-12-03';
      updated = true;
    }
    cachedDb = parsed;
    if (updated) {
      saveDb(parsed);
    }
    return parsed;
  } catch {
    const fallback = structuredClone(ALTA_SEED_DATA);
    cachedDb = fallback;
    return fallback;
  }
}

function saveDb(db: SiteDatabase): void {
  cachedDb = db;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const tmpPath = `${DB_PATH}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(db, null, 2), 'utf-8');
    fs.renameSync(tmpPath, DB_PATH);
  } catch {
    // Preserve in-memory state if live filesystem is read-only
  }
}

function appendAudit(db: SiteDatabase, actorRole: CmsRole, action: string, target: string): void {
  db.auditLog.unshift({
    id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    actorRole,
    action,
    target,
    timestamp: new Date().toISOString(),
  });
  if (db.auditLog.length > 100) {
    db.auditLog = db.auditLog.slice(0, 100);
  }
}

export function getPublicSiteData(): Omit<SiteDatabase, 'leads' | 'analytics' | 'auditLog'> {
  const db = ensureDb();
  return {
    settings: db.settings,
    stats: db.stats,
    milestones: db.milestones,
    solutions: db.solutions,
    industries: db.industries,
    partners: db.partners,
    projects: db.projects.filter((p) => p.status === 'Published'),
    articles: db.articles.filter((a) => a.status === 'Published'),
    leadership: db.leadership,
    careers: db.careers,
    migrationInventory: db.migrationInventory,
  };
}

export function getAdminSnapshot(): SiteDatabase {
  return ensureDb();
}

export function updateStats(stats: CompanyStat[], actorRole: CmsRole): CompanyStat[] {
  const db = ensureDb();
  db.stats = stats;
  appendAudit(db, actorRole, 'Updated company credibility statistics', 'CompanyStats');
  saveDb(db);
  return db.stats;
}

export function updateSettings(partial: Partial<SiteSettings>, actorRole: CmsRole): SiteSettings {
  const db = ensureDb();
  db.settings = { ...db.settings, ...partial };
  appendAudit(db, actorRole, 'Updated corporate & GITEX site settings', 'SiteSettings');
  saveDb(db);
  return db.settings;
}

export function upsertArticle(article: InsightArticle, actorRole: CmsRole): InsightArticle[] {
  const db = ensureDb();
  const idx = db.articles.findIndex((a) => a.id === article.id);
  if (idx >= 0) {
    db.articles[idx] = article;
    appendAudit(db, actorRole, `Updated insight article (${article.status})`, article.title);
  } else {
    db.articles.unshift(article);
    appendAudit(db, actorRole, `Created insight article (${article.status})`, article.title);
  }
  saveDb(db);
  return db.articles;
}

export function deleteArticle(id: string, actorRole: CmsRole): InsightArticle[] {
  const db = ensureDb();
  const found = db.articles.find((a) => a.id === id);
  db.articles = db.articles.filter((a) => a.id !== id);
  appendAudit(db, actorRole, 'Deleted insight article', found?.title ?? id);
  saveDb(db);
  return db.articles;
}

export function upsertProject(project: ProjectCaseStudy, actorRole: CmsRole): ProjectCaseStudy[] {
  const db = ensureDb();
  const idx = db.projects.findIndex((p) => p.id === project.id);
  if (idx >= 0) {
    db.projects[idx] = project;
    appendAudit(db, actorRole, `Updated project case study (${project.status})`, project.title);
  } else {
    db.projects.unshift(project);
    appendAudit(db, actorRole, `Added project case study (${project.status})`, project.title);
  }
  saveDb(db);
  return db.projects;
}

export function addMilestone(milestone: Milestone, actorRole: CmsRole): Milestone[] {
  const db = ensureDb();
  db.milestones.push(milestone);
  appendAudit(db, actorRole, 'Added corporate milestone', `${milestone.year} — ${milestone.title}`);
  saveDb(db);
  return db.milestones;
}

export function deleteMilestone(id: string, actorRole: CmsRole): Milestone[] {
  const db = ensureDb();
  db.milestones = db.milestones.filter((m) => m.id !== id);
  appendAudit(db, actorRole, 'Removed corporate milestone', id);
  saveDb(db);
  return db.milestones;
}

export function upsertLeadership(slot: LeadershipSlot, actorRole: CmsRole): LeadershipSlot[] {
  const db = ensureDb();
  const idx = db.leadership.findIndex((l) => l.id === slot.id);
  if (idx >= 0) {
    db.leadership[idx] = slot;
  } else {
    db.leadership.push(slot);
  }
  appendAudit(db, actorRole, 'Updated leadership profile slot', slot.roleTitle);
  saveDb(db);
  return db.leadership;
}

export function addCareer(career: CareerOpening, actorRole: CmsRole): CareerOpening[] {
  const db = ensureDb();
  db.careers.unshift(career);
  appendAudit(db, actorRole, 'Added career opening', career.title);
  saveDb(db);
  return db.careers;
}

export function createLead(
  payload: Omit<LeadSubmission, 'id' | 'referenceCode' | 'status' | 'createdAt'>,
): LeadSubmission {
  const db = ensureDb();
  const num = 1000 + db.leads.length + 1;
  const lead: LeadSubmission = {
    ...payload,
    id: `lead-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    referenceCode: `ALTA-2026-${num}`,
    status: 'New',
    createdAt: new Date().toISOString(),
  };
  db.leads.unshift(lead);
  db.analytics.unshift({
    id: `evt-${Date.now()}`,
    eventType: lead.leadType === 'AI Readiness Assessment' ? 'assessment_completed' : 'form_conversion',
    label: lead.leadType,
    path: lead.leadType === 'GITEX 2026 Meeting' ? '/gitex-2026' : '/contact',
    timestamp: lead.createdAt,
  });
  saveDb(db);
  return lead;
}

export function updateLeadStatus(id: string, status: LeadStatus, actorRole: CmsRole): LeadSubmission | null {
  const db = ensureDb();
  const lead = db.leads.find((l) => l.id === id);
  if (!lead) return null;
  lead.status = status;
  appendAudit(db, actorRole, `Updated lead status to ${status}`, lead.referenceCode);
  saveDb(db);
  return lead;
}

export function recordAnalyticsEvent(
  eventType: AnalyticsEvent['eventType'],
  label: string,
  eventPath: string,
): void {
  const db = ensureDb();
  db.analytics.unshift({
    id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    eventType,
    label,
    path: eventPath,
    timestamp: new Date().toISOString(),
  });
  if (db.analytics.length > 500) {
    db.analytics = db.analytics.slice(0, 500);
  }
  saveDb(db);
}
