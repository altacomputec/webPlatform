import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  Database,
  Play,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type {
  AskAiKbSnapshot,
  AskAiQaTestCaseResult,
  CmsRole,
  RagPageCategory,
} from '../types/alta';

interface AdminAskAiPanelProps {
  activeRole: CmsRole;
  onFeedback: (type: 'ok' | 'err', text: string) => void;
}

const CATEGORIES: RagPageCategory[] = [
  'Home',
  'About',
  'Solutions',
  'Industries',
  'ALTA AI',
  'Partners',
  'Projects',
  'Insights',
  'GITEX 2026',
  'Careers',
  'Contact',
  'Corporate Profile PDF',
];

export const AdminAskAiPanel: React.FC<AdminAskAiPanelProps> = ({ activeRole, onFeedback }) => {
  const [kb, setKb] = useState<AskAiKbSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [crawling, setCrawling] = useState(false);
  const [embedding, setEmbedding] = useState(false);
  const [runningQa, setRunningQa] = useState(false);
  const [qaResults, setQaResults] = useState<AskAiQaTestCaseResult[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedChunkId, setSelectedChunkId] = useState<string | null>(null);

  const [docTitle, setDocTitle] = useState('');
  const [docUrl, setDocUrl] = useState('https://altacomputec.com/');
  const [docCategory, setDocCategory] = useState<RagPageCategory>('Solutions');
  const [docHeading, setDocHeading] = useState('');
  const [docText, setDocText] = useState('');
  const [excludeInput, setExcludeInput] = useState('');

  const loadKb = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/ask-ai/kb');
      if (res.ok) {
        const data = (await res.json()) as AskAiKbSnapshot;
        setKb(data);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadKb();
  }, [loadKb]);

  const handleCrawl = async (includeLiveWeb: boolean) => {
    setCrawling(true);
    try {
      const res = await fetch('/api/ask-ai/crawl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-alta-role': activeRole,
        },
        body: JSON.stringify({ includeLiveWeb }),
      });
      const json = await res.json();
      if (!res.ok) {
        onFeedback('err', json.error || 'Crawl failed.');
      } else {
        setKb(json.snapshot);
        onFeedback('ok', json.job?.summary || 'Knowledge base updated.');
      }
    } finally {
      setCrawling(false);
    }
  };

  const handleGenerateEmbeddings = async () => {
    setEmbedding(true);
    try {
      const res = await fetch('/api/ask-ai/embed', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-alta-role': activeRole,
        },
      });
      const json = await res.json();
      if (!res.ok) {
        onFeedback('err', json.error || 'Vector indexing failed.');
      } else {
        setKb(json.snapshot);
        onFeedback('ok', `Generated embeddings for ${json.embedded} chunks (${json.totalIndexed} vector-indexed total).`);
      }
    } finally {
      setEmbedding(false);
    }
  };

  const handleAddDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/ask-ai/documents', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-alta-role': activeRole,
      },
      body: JSON.stringify({
        pageTitle: docTitle,
        pageUrl: docUrl,
        pageCategory: docCategory,
        sectionHeading: docHeading,
        contentText: docText,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      onFeedback('err', json.error || 'Unable to add document.');
    } else {
      setDocTitle('');
      setDocHeading('');
      setDocText('');
      setKb(json.snapshot);
      onFeedback('ok', 'Approved knowledge chunk added to Ask AI.');
    }
  };

  const handleDeleteChunk = async (docId: string) => {
    const res = await fetch(`/api/ask-ai/documents/${encodeURIComponent(docId)}`, {
      method: 'DELETE',
      headers: { 'x-alta-role': activeRole },
    });
    const json = await res.json();
    if (!res.ok) {
      onFeedback('err', json.error || 'Delete denied.');
    } else {
      setKb(json.snapshot);
      onFeedback('ok', 'Knowledge chunk removed.');
    }
  };

  const handleToggleExclude = async (urlToToggle: string) => {
    if (!urlToToggle.trim()) return;
    const res = await fetch('/api/ask-ai/exclude', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-alta-role': activeRole,
      },
      body: JSON.stringify({ url: urlToToggle.trim() }),
    });
    const json = await res.json();
    if (!res.ok) {
      onFeedback('err', json.error || 'Exclude operation denied.');
    } else {
      setExcludeInput('');
      setKb(json.snapshot);
      onFeedback('ok', `Updated excluded URLs (${json.excludedUrls.length} excluded).`);
    }
  };

  const handleRunQa = async () => {
    setRunningQa(true);
    try {
      const res = await fetch('/api/ask-ai/qa-run', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-alta-role': activeRole,
        },
      });
      const json = await res.json();
      if (!res.ok) {
        onFeedback('err', json.error || 'QA test run failed.');
      } else {
        setQaResults(json.results || []);
        const passed = (json.results as AskAiQaTestCaseResult[]).filter((r) => r.passed).length;
        onFeedback('ok', `QA Evaluation complete: ${passed}/${json.results.length} test cases passed.`);
      }
    } finally {
      setRunningQa(false);
    }
  };

  if (loading || !kb) {
    return (
      <div className="p-8 bg-white border border-[#DCE7EF] rounded-xl text-sm text-[#637586]">
        Loading Ask AI knowledge base and analytics...
      </div>
    );
  }

  const filteredChunks = kb.chunks.filter((ch) => {
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    return (
      ch.page_title.toLowerCase().includes(q) ||
      ch.section_heading.toLowerCase().includes(q) ||
      ch.page_category.toLowerCase().includes(q) ||
      ch.content_text.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: 'Indexed Sources', val: kb.totalDocuments },
          { label: 'Knowledge Chunks', val: kb.totalChunks },
          { label: 'Vector Embedded', val: kb.vectorIndexedChunks },
          { label: 'Ask AI Queries', val: kb.analytics.totalQueries },
          {
            label: 'Avg Response Time',
            val: kb.analytics.avgLatencyMs > 0 ? `${(kb.analytics.avgLatencyMs / 1000).toFixed(1)}s` : '—',
          },
        ].map((card) => (
          <div key={card.label} className="p-4 bg-white border border-[#DCE7EF] rounded-xl">
            <div className="text-xs text-[#637586]">{card.label}</div>
            <div className="font-mono-tabular text-2xl font-semibold text-[#0773B4] mt-1">{card.val}</div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-[#DCE7EF] rounded-xl p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0773B4]">
              <Database className="w-4 h-4" aria-hidden="true" />
              <span>Website Ingestion &amp; Incremental Sync</span>
            </div>
            <h2 className="text-lg font-semibold text-[#0773B4]">
              ALTA Computec Crawler (`altacomputec.com` + CMS + Official PDFs)
            </h2>
            <p className="text-xs text-[#637586]">
              Live Web Chunks: {kb.liveWebChunks} · CMS Chunks: {kb.cmsChunks} · Official PDF Chunks: {kb.pdfChunks}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              disabled={crawling}
              onClick={() => handleCrawl(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0773B4] hover:bg-[#05649D] rounded-md cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${crawling ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>{crawling ? 'Crawling altacomputec.com...' : 'Crawl altacomputec.com & Sync KB'}</span>
            </button>
            <button
              type="button"
              disabled={crawling}
              onClick={() => handleCrawl(false)}
              className="px-4 py-2 text-xs font-semibold text-[#0773B4] bg-white border border-[#0773B4] hover:bg-[#EAF5FB] rounded-md cursor-pointer"
            >
              Sync CMS &amp; PDFs Only
            </button>
            <button
              type="button"
              disabled={embedding}
              onClick={handleGenerateEmbeddings}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#064C78] bg-[#91C85A] hover:bg-[#a1d26e] rounded-md cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{embedding ? 'Generating Vectors...' : 'Index Vector Embeddings'}</span>
            </button>
          </div>
        </div>

        {kb.lastCrawl && (
          <div className="p-4 bg-[#F4F9FC] border border-[#DCE7EF] rounded-lg space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-[#0773B4]">
                Latest Job ({kb.lastCrawl.mode}) · {kb.lastCrawl.finishedAt.slice(0, 19).replace('T', ' ')}
              </span>
              <span className="font-mono-tabular text-[#0773B4]">
                Discovered: {kb.lastCrawl.discoveredUrls} · Updated: {kb.lastCrawl.indexedChunks} · Unchanged:{' '}
                {kb.lastCrawl.skippedUnchanged} · Failed: {kb.lastCrawl.failedUrls.length}
              </span>
            </div>
            <p className="text-[#637586]">{kb.lastCrawl.summary}</p>
            {kb.lastCrawl.failedUrls.length > 0 && (
              <div className="pt-2 border-t border-[#DCE7EF] space-y-1">
                <div className="font-semibold text-amber-800 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Failed / Blocked URLs ({kb.lastCrawl.failedUrls.length})</span>
                </div>
                <div className="max-h-28 overflow-y-auto space-y-1">
                  {kb.lastCrawl.failedUrls.map((f) => (
                    <div key={f.url} className="font-mono-tabular text-[11px] text-[#637586]">
                      {f.url} — {f.statusCode ? `HTTP ${f.statusCode}` : 'Network'} ({f.reason})
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleAddDocument}
          className="lg:col-span-5 bg-white border border-[#DCE7EF] rounded-xl p-6 space-y-3.5"
        >
          <div className="flex items-center gap-2 text-sm font-semibold text-[#0773B4]">
            <Plus className="w-4 h-4 text-[#0773B4]" aria-hidden="true" />
            <span>Add Approved Knowledge Entry</span>
          </div>
          <input
            type="text"
            placeholder="Page or Document Title *"
            value={docTitle}
            onChange={(e) => setDocTitle(e.target.value)}
            className="w-full px-3 py-2 text-xs border border-[#DCE7EF] rounded"
          />
          <div className="grid grid-cols-2 gap-2.5">
            <input
              type="text"
              placeholder="Canonical URL"
              value={docUrl}
              onChange={(e) => setDocUrl(e.target.value)}
              className="px-3 py-2 text-xs border border-[#DCE7EF] rounded"
            />
            <select
              value={docCategory}
              onChange={(e) => setDocCategory(e.target.value as RagPageCategory)}
              className="px-3 py-2 text-xs border border-[#DCE7EF] rounded"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <input
            type="text"
            placeholder="Section Heading"
            value={docHeading}
            onChange={(e) => setDocHeading(e.target.value)}
            className="w-full px-3 py-2 text-xs border border-[#DCE7EF] rounded"
          />
          <textarea
            rows={4}
            placeholder="Approved grounded text content (min 20 chars) *"
            value={docText}
            onChange={(e) => setDocText(e.target.value)}
            className="w-full px-3 py-2 text-xs border border-[#DCE7EF] rounded"
          />
          <button
            type="submit"
            className="w-full py-2 text-xs font-semibold text-white bg-[#0773B4] hover:bg-[#05649D] rounded-md cursor-pointer"
          >
            Index Approved Content
          </button>

          <div className="pt-4 border-t border-[#DCE7EF] space-y-2">
            <div className="text-xs font-semibold text-[#0773B4]">Exclude URL from Crawl &amp; Retrieval</div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="https://altacomputec.com/..."
                value={excludeInput}
                onChange={(e) => setExcludeInput(e.target.value)}
                className="flex-1 px-3 py-1.5 text-xs border border-[#DCE7EF] rounded"
              />
              <button
                type="button"
                onClick={() => handleToggleExclude(excludeInput)}
                className="px-3 py-1.5 text-xs font-semibold text-white bg-[#0773B4] hover:bg-[#05649D] rounded cursor-pointer"
              >
                Exclude
              </button>
            </div>
            {kb.excludedUrls.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {kb.excludedUrls.map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => handleToggleExclude(u)}
                    className="text-[11px] font-mono-tabular px-2 py-1 bg-[#F4F9FC] hover:bg-red-50 text-[#243746] rounded cursor-pointer"
                    title="Click to restore URL"
                  >
                    {u} ×
                  </button>
                ))}
              </div>
            )}
          </div>
        </form>

        <div className="lg:col-span-7 bg-white border border-[#DCE7EF] rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-[#0773B4]" aria-hidden="true" />
              <h3 className="text-base font-semibold text-[#0773B4]">Ask AI Analytics &amp; Recent Conversations</h3>
            </div>
            <span className="font-mono-tabular text-xs text-[#637586]">
              Conversations: {kb.analytics.totalConversations} · Source Clicks: {kb.analytics.totalSourceClicks} ·
              Unanswered: {kb.analytics.unansweredQueries}
            </span>
          </div>

          {Object.keys(kb.analytics.topicCounts).length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {Object.entries(kb.analytics.topicCounts).map(([topic, count]) => (
                <div key={topic} className="p-3 bg-[#F4F9FC] border border-[#DCE7EF] rounded-lg">
                  <div className="text-[11px] text-[#637586] truncate">{topic}</div>
                  <div className="font-mono-tabular text-lg font-bold text-[#0773B4]">{count}</div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#637586]">
              No Ask AI queries logged yet. Open Ask AI or run the QA Evaluation Suite below to inspect live telemetry.
            </p>
          )}

          {kb.analytics.recentLogs.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#DCE7EF] text-[#637586]">
                  <tr>
                    <th className="py-2 pr-3 font-semibold">Visitor Question</th>
                    <th className="py-2 pr-3 font-semibold">Topic</th>
                    <th className="py-2 pr-3 font-semibold">Confidence</th>
                    <th className="py-2 font-semibold text-right">Latency</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE7EF]">
                  {kb.analytics.recentLogs.slice(0, 8).map((log) => (
                    <tr key={log.id}>
                      <td className="py-2 pr-3 text-[#243746] max-w-xs truncate">{log.question}</td>
                      <td className="py-2 pr-3 text-[#637586]">{log.topic}</td>
                      <td className="py-2 pr-3 font-mono-tabular">
                        <span
                          className={
                            log.confidence === 'high'
                              ? 'text-emerald-700 font-semibold'
                              : log.confidence === 'medium'
                                ? 'text-[#0773B4] font-semibold'
                                : 'text-amber-700 font-semibold'
                          }
                        >
                          {log.confidence}
                        </span>
                      </td>
                      <td className="py-2 font-mono-tabular text-right text-[#637586]">{log.latencyMs}ms</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white border border-[#DCE7EF] rounded-xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-[#0773B4]">
              Automated RAG Quality &amp; Guardrail Evaluation Suite
            </h3>
            <p className="text-xs text-[#637586]">
              Tests direct facts, multi-page synthesis, follow-up context resolution, ungrounded refusals, prompt
              injection defense, and structured extraction against live Gemini retrieval.
            </p>
          </div>
          <button
            type="button"
            disabled={runningQa}
            onClick={handleRunQa}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0773B4] hover:bg-[#05649D] rounded-md cursor-pointer disabled:opacity-50 shrink-0"
          >
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{runningQa ? 'Running 6 QA Checks...' : 'Run 6-Case QA Suite'}</span>
          </button>
        </div>

        {qaResults.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {qaResults.map((r) => (
              <div
                key={r.id}
                className={`p-4 rounded-lg border space-y-2 ${
                  r.passed ? 'bg-[#F4F9FC] border-[#DCE7EF]' : 'bg-red-50 border-red-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#0773B4]">{r.category}</span>
                  <span className={`inline-flex items-center gap-1 font-semibold ${r.passed ? 'text-emerald-700' : 'text-red-700'}`}>
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    {r.passed ? 'PASS' : 'REVIEW'} · {r.latencyMs}ms
                  </span>
                </div>
                <div className="text-xs font-semibold text-[#0773B4]">{r.question}</div>
                <div className="text-[11px] text-[#637586] leading-relaxed">{r.answerPreview}</div>
                <div className="text-[11px] font-medium text-[#243746]">{r.notes}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white border border-[#DCE7EF] rounded-xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="text-base font-semibold text-[#0773B4]">
            Indexed Knowledge Chunks &amp; Metadata ({filteredChunks.length})
          </h3>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#637586] absolute left-3 top-2.5" aria-hidden="true" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search chunks, titles, headings..."
              className="w-full pl-9 pr-3 py-1.5 text-xs border border-[#DCE7EF] rounded-md"
            />
          </div>
        </div>

        <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
          {filteredChunks.map((ch) => {
            const expanded = selectedChunkId === ch.document_id;
            return (
              <div key={ch.document_id} className="p-3.5 bg-[#F4F9FC] border border-[#DCE7EF] rounded-lg space-y-2">
                <div className="flex items-start justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedChunkId(expanded ? null : ch.document_id)}
                    className="text-left flex-1 min-w-0 cursor-pointer"
                  >
                    <div className="text-[11px] text-[#0773B4] font-medium">
                      {ch.page_category} · {ch.source_type} · hash:{ch.content_hash.slice(0, 10)}
                    </div>
                    <div className="text-xs font-semibold text-[#0773B4] truncate">
                      {ch.page_title} — {ch.section_heading}
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteChunk(ch.document_id)}
                    aria-label={`Delete chunk ${ch.document_id}`}
                    className="p-1.5 text-[#637586] hover:text-red-700 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
                {expanded && (
                  <div className="pt-2 border-t border-[#DCE7EF] space-y-1.5 text-xs text-[#243746]">
                    <div className="font-mono-tabular text-[11px] text-[#637586]">
                      URL: {ch.page_url} · Type: {ch.content_type} · Crawled: {ch.last_crawled_at.slice(0, 19).replace('T', ' ')}
                    </div>
                    <p className="leading-relaxed bg-white p-3 rounded border border-[#DCE7EF]">{ch.content_text}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
