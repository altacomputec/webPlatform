import React, { useCallback, useEffect, useState } from 'react';
import { BarChart3, Bot, CheckCircle2, FileText, Globe, Layers, Shield, Users } from 'lucide-react';
import { AdminAskAiPanel } from '../components/AdminAskAiPanel';
import { AltaPageHero } from '../components/VisualFrame';
import { useSite } from '../context/SiteContext';
import type {
  CmsRole,
  CompanyStat,
  GovernanceCategory,
  InsightArticle,
  LeadStatus,
  SiteDatabase,
  WorkflowStatus,
} from '../types/alta';

type AdminTab = 'overview' | 'ask-ai' | 'leads' | 'stats' | 'articles' | 'milestones' | 'migration' | 'audit';

const ROLES: CmsRole[] = [
  'Super Administrator',
  'Website Administrator',
  'Content Editor',
  'Marketing Manager',
  'Business Development Manager',
  'Read-only Analyst',
];

export const AdminCmsPage: React.FC = () => {
  const { refreshSiteData } = useSite();
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [activeRole, setActiveRole] = useState<CmsRole>('Super Administrator');
  const [snapshot, setSnapshot] = useState<SiteDatabase | null>(null);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const [statsDraft, setStatsDraft] = useState<CompanyStat[]>([]);
  const [artTitle, setArtTitle] = useState('');
  const [artKind, setArtKind] = useState<InsightArticle['kind']>('News & Events');
  const [artTopic, setArtTopic] = useState('Enterprise AI');
  const [artSummary, setArtSummary] = useState('');
  const [artBody, setArtBody] = useState('');
  const [artStatus, setArtStatus] = useState<WorkflowStatus>('Published');
  const [artGov, setArtGov] = useState<GovernanceCategory>('A');

  const [msYear, setMsYear] = useState('2026');
  const [msTitle, setMsTitle] = useState('');
  const [msDesc, setMsDesc] = useState('');

  const loadSnapshot = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/cms/snapshot');
      if (res.ok) {
        const data = (await res.json()) as SiteDatabase;
        setSnapshot(data);
        setStatsDraft(data.stats);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadSnapshot();
  }, [loadSnapshot]);

  const showMsg = (type: 'ok' | 'err', text: string) => {
    setFeedback({ type, text });
    setTimeout(() => setFeedback(null), 4500);
  };

  const handleSaveStats = async () => {
    const res = await fetch('/api/cms/stats', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'x-alta-role': activeRole,
      },
      body: JSON.stringify({ stats: statsDraft }),
    });
    const json = await res.json();
    if (!res.ok) {
      showMsg('err', json.error || 'Permission denied.');
    } else {
      showMsg('ok', 'Company indicators updated and audited.');
      await loadSnapshot();
      await refreshSiteData();
    }
  };

  const handleLeadStatusChange = async (id: string, status: LeadStatus) => {
    const res = await fetch(`/api/cms/leads/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-alta-role': activeRole,
      },
      body: JSON.stringify({ status }),
    });
    const json = await res.json();
    if (!res.ok) {
      showMsg('err', json.error || 'Cannot update lead status.');
    } else {
      showMsg('ok', `Lead ${json.lead.referenceCode} updated to ${status}.`);
      await loadSnapshot();
    }
  };

  const handlePublishArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!artTitle.trim() || !artSummary.trim()) {
      showMsg('err', 'Title and summary are required.');
      return;
    }
    const slug = artTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const res = await fetch('/api/cms/articles', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-alta-role': activeRole,
      },
      body: JSON.stringify({
        id: `art-${Date.now()}`,
        slug,
        title: artTitle,
        kind: artKind,
        topic: artTopic,
        publishedDate: new Date().toISOString().slice(0, 10),
        readTime: '3 min read',
        author: `${activeRole} · ALTA Editorial`,
        summary: artSummary,
        body: artBody
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        governance: artGov,
        status: artStatus,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      showMsg('err', json.error || 'Permission denied.');
    } else {
      setArtTitle('');
      setArtSummary('');
      setArtBody('');
      showMsg('ok', `Article saved with status "${artStatus}".`);
      await loadSnapshot();
      await refreshSiteData();
    }
  };

  const handleDeleteArticle = async (id: string) => {
    const res = await fetch(`/api/cms/articles/${id}`, {
      method: 'DELETE',
      headers: { 'x-alta-role': activeRole },
    });
    const json = await res.json();
    if (!res.ok) {
      showMsg('err', json.error || 'Delete denied.');
    } else {
      showMsg('ok', 'Article removed.');
      await loadSnapshot();
      await refreshSiteData();
    }
  };

  const handleAddMilestone = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!msTitle.trim() || !msDesc.trim()) {
      showMsg('err', 'Milestone title and description are required.');
      return;
    }
    const res = await fetch('/api/cms/milestones', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-alta-role': activeRole,
      },
      body: JSON.stringify({
        id: `ms-${Date.now()}`,
        year: msYear,
        title: msTitle,
        description: msDesc,
        category: 'Capability',
        governance: 'B',
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      showMsg('err', json.error || 'Permission denied.');
    } else {
      setMsTitle('');
      setMsDesc('');
      showMsg('ok', 'Milestone added to corporate timeline.');
      await loadSnapshot();
      await refreshSiteData();
    }
  };

  if (loading || !snapshot) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 space-y-4">
        <div className="h-8 w-64 bg-[#EAF5FB] rounded animate-pulse" />
        <div className="h-40 bg-[#F4F9FC] rounded animate-pulse" />
      </div>
    );
  }

  const pageViews = snapshot.analytics.filter((e) => e.eventType === 'page_view').length;
  const pdfDownloads = snapshot.analytics.filter((e) => e.eventType === 'pdf_download').length;
  const assessments = snapshot.analytics.filter((e) => e.eventType === 'assessment_completed').length;
  const gitexLeads = snapshot.leads.filter((l) => l.leadType === 'GITEX 2026 Meeting').length;

  return (
    <div className="min-h-screen bg-[#F4F9FC] flex flex-col">
      <AltaPageHero paddingClassName="py-10 lg:py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#91C85A]">ALTA Computec PLC · Governance &amp; Publishing</p>
            <h1 className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight">
              CMS &amp; Executive Portal
            </h1>
            <p className="text-sm text-[#EAF5FB] max-w-2xl">
              Manage verified indicators, GITEX leads, Ask AI knowledge indexing, and RBAC-audited content releases.
            </p>
          </div>
          <div className="text-xs font-medium text-[#EAF5FB]">
            Active Role: <span className="font-semibold text-[#91C85A]">{activeRole}</span>
          </div>
        </div>
      </AltaPageHero>

      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Sidebar Navigation */}
        <aside className="w-full lg:w-68 bg-[#064C78] text-white shrink-0 p-6 space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-medium text-[#91C85A]">Workspace Controls</div>
            <div className="text-base font-semibold text-white">Navigation &amp; Role</div>
          </div>

        <div className="space-y-1.5">
          <label htmlFor="rbac-role" className="block text-[11px] font-medium text-[#EAF5FB]">
            Active RBAC Role
          </label>
          <select
            id="rbac-role"
            value={activeRole}
            onChange={(e) => setActiveRole(e.target.value as CmsRole)}
            className="w-full px-3 py-2 text-xs bg-[#0773B4]/40 border border-white/25 rounded text-white"
          >
            {ROLES.map((r) => (
              <option key={r} value={r} className="text-[#243746]">
                {r}
              </option>
            ))}
          </select>
        </div>

        <nav className="space-y-1" aria-label="CMS sections">
          {[
            { id: 'overview', label: 'Executive Analytics', icon: BarChart3 },
            { id: 'ask-ai', label: 'Ask AI KB & Crawler', icon: Bot },
            { id: 'leads', label: `Leads & GITEX CRM (${snapshot.leads.length})`, icon: Users },
            { id: 'stats', label: 'Credibility Indicators', icon: Layers },
            { id: 'articles', label: 'News & Insights CMS', icon: FileText },
            { id: 'milestones', label: 'Corporate Timeline', icon: Globe },
            { id: 'migration', label: 'Migration Inventory', icon: Shield },
            { id: 'audit', label: 'RBAC Audit Log', icon: CheckCircle2 },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as AdminTab)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  active ? 'bg-[#0773B4] text-white' : 'text-[#EAF5FB] hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 p-6 lg:p-10 space-y-6 overflow-x-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#DCE7EF]">
          <div className="text-xs text-[#637586]">
            CMS / <span className="font-semibold text-[#0773B4] capitalize">{activeTab}</span> · Role:{' '}
            <span className="font-semibold text-[#0773B4]">{activeRole}</span>
          </div>
          {feedback && (
            <div
              role="status"
              className={`px-4 py-2 rounded text-xs font-medium border ${
                feedback.type === 'ok'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-red-50 border-red-200 text-red-800'
              }`}
            >
              {feedback.text}
            </div>
          )}
        </div>

        {/* OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Captured Leads', val: snapshot.leads.length },
                { label: 'GITEX 2026 Meeting Requests', val: gitexLeads },
                { label: 'Corporate PDF Downloads', val: pdfDownloads },
                { label: 'AI Assessments Completed', val: assessments },
              ].map((m) => (
                <div key={m.label} className="p-5 bg-white border border-[#DCE7EF] rounded-xl">
                  <div className="text-xs text-[#637586]">{m.label}</div>
                  <div className="font-mono-tabular text-3xl font-semibold text-[#0773B4] mt-1">{m.val}</div>
                </div>
              ))}
            </div>

            <div className="bg-white border border-[#DCE7EF] rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-[#0773B4]">Recent Conversion &amp; Engagement Telemetry</h2>
                <span className="font-mono-tabular text-xs text-[#637586]">Page Views Logged: {pageViews}</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#DCE7EF] text-[#637586]">
                    <tr>
                      <th className="py-2 pr-4 font-semibold">Event Type</th>
                      <th className="py-2 pr-4 font-semibold">Label</th>
                      <th className="py-2 pr-4 font-semibold">Route</th>
                      <th className="py-2 font-semibold text-right">Timestamp</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DCE7EF]">
                    {snapshot.analytics.slice(0, 10).map((evt) => (
                      <tr key={evt.id}>
                        <td className="py-2.5 pr-4 font-medium text-[#243746]">{evt.eventType}</td>
                        <td className="py-2.5 pr-4 text-[#243746]">{evt.label}</td>
                        <td className="py-2.5 pr-4 font-mono-tabular text-[#0773B4]">{evt.path}</td>
                        <td className="py-2.5 font-mono-tabular text-[#637586] text-right">
                          {evt.timestamp.slice(0, 19).replace('T', ' ')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ask-ai' && (
          <AdminAskAiPanel activeRole={activeRole} onFeedback={showMsg} />
        )}

        {activeTab === 'leads' && (
          <div className="bg-white border border-[#DCE7EF] rounded-xl p-6 space-y-4">
            <h2 className="text-lg font-semibold text-[#0773B4]">Business Inquiries, GITEX &amp; Assessment CRM</h2>
            {snapshot.leads.length === 0 ? (
              <p className="text-sm text-[#637586]">No leads submitted yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#DCE7EF] text-[#637586]">
                    <tr>
                      <th className="py-2.5 pr-3 font-semibold">Reference</th>
                      <th className="py-2.5 pr-3 font-semibold">Workflow</th>
                      <th className="py-2.5 pr-3 font-semibold">Contact &amp; Org</th>
                      <th className="py-2.5 pr-3 font-semibold">Interest / Score</th>
                      <th className="py-2.5 pr-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DCE7EF]">
                    {snapshot.leads.map((lead) => (
                      <tr key={lead.id} className="align-top">
                        <td className="py-3 pr-3 font-mono-tabular font-semibold text-[#0773B4]">
                          {lead.referenceCode}
                        </td>
                        <td className="py-3 pr-3 font-medium text-[#243746]">{lead.leadType}</td>
                        <td className="py-3 pr-3">
                          <div className="font-semibold text-[#243746]">{lead.fullName}</div>
                          <div className="text-[#637586]">
                            {lead.organization} · {lead.country}
                          </div>
                          <div className="text-[#637586]">{lead.email}</div>
                        </td>
                        <td className="py-3 pr-3 max-w-xs">
                          <div className="text-[#243746]">{lead.interestArea}</div>
                          {typeof lead.assessmentScore === 'number' && (
                            <div className="font-mono-tabular text-[#0773B4] mt-0.5">
                              AI Score: {lead.assessmentScore}/5.0
                            </div>
                          )}
                          {lead.message && <div className="text-[#637586] mt-1">{lead.message}</div>}
                        </td>
                        <td className="py-3 pr-3">
                          <select
                            value={lead.status}
                            onChange={(e) => handleLeadStatusChange(lead.id, e.target.value as LeadStatus)}
                            aria-label={`Lead status for ${lead.referenceCode}`}
                            className="px-2 py-1 border border-[#DCE7EF] rounded bg-white text-xs"
                          >
                            {(['New', 'Qualified', 'In Review', 'Scheduled', 'Closed'] as LeadStatus[]).map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'stats' && (
          <div className="bg-white border border-[#DCE7EF] rounded-xl p-6 space-y-5">
            <div className="space-y-1">
              <h2 className="text-lg font-semibold text-[#0773B4]">Company Credibility Indicators</h2>
              <p className="text-xs text-[#637586]">
                Administrators can update published historical figures and verification footnotes here.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {statsDraft.map((st, idx) => (
                <div key={st.id} className="p-4 bg-[#F4F9FC] border border-[#DCE7EF] rounded-lg space-y-2.5">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#637586] mb-1">Value</label>
                      <input
                        type="text"
                        value={st.value}
                        onChange={(e) =>
                          setStatsDraft((prev) =>
                            prev.map((item, i) => (i === idx ? { ...item, value: e.target.value } : item)),
                          )
                        }
                        className="w-full px-3 py-1.5 text-sm font-mono-tabular bg-white border border-[#DCE7EF] rounded"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#637586] mb-1">Label</label>
                      <input
                        type="text"
                        value={st.label}
                        onChange={(e) =>
                          setStatsDraft((prev) =>
                            prev.map((item, i) => (i === idx ? { ...item, label: e.target.value } : item)),
                          )
                        }
                        className="w-full px-3 py-1.5 text-sm bg-white border border-[#DCE7EF] rounded"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#637586] mb-1">Verification Footnote</label>
                    <input
                      type="text"
                      value={st.footnote}
                      onChange={(e) =>
                        setStatsDraft((prev) =>
                          prev.map((item, i) => (i === idx ? { ...item, footnote: e.target.value } : item)),
                        )
                      }
                      className="w-full px-3 py-1.5 text-xs bg-white border border-[#DCE7EF] rounded"
                    />
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={handleSaveStats}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0773B4] hover:bg-[#05649D] rounded-md cursor-pointer"
            >
              Save Verified Indicators
            </button>
          </div>
        )}

        {activeTab === 'articles' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handlePublishArticle}
              className="lg:col-span-5 bg-white border border-[#DCE7EF] rounded-xl p-6 space-y-4"
            >
              <h2 className="text-base font-semibold text-[#0773B4]">Publish News or Insight Article</h2>
              <input
                type="text"
                placeholder="Article Headline *"
                value={artTitle}
                onChange={(e) => setArtTitle(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#DCE7EF] rounded"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={artKind}
                  onChange={(e) => setArtKind(e.target.value as InsightArticle['kind'])}
                  className="px-3 py-2 text-xs border border-[#DCE7EF] rounded"
                >
                  <option>News &amp; Events</option>
                  <option>Thought Leadership</option>
                  <option>Cybersecurity Awareness</option>
                  <option>Training &amp; Academy</option>
                </select>
                <select
                  value={artStatus}
                  onChange={(e) => setArtStatus(e.target.value as WorkflowStatus)}
                  className="px-3 py-2 text-xs border border-[#DCE7EF] rounded"
                >
                  <option>Published</option>
                  <option>In Review</option>
                  <option>Draft</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Topic"
                  value={artTopic}
                  onChange={(e) => setArtTopic(e.target.value)}
                  className="px-3 py-2 text-xs border border-[#DCE7EF] rounded"
                />
                <select
                  value={artGov}
                  onChange={(e) => setArtGov(e.target.value as GovernanceCategory)}
                  className="px-3 py-2 text-xs border border-[#DCE7EF] rounded"
                >
                  <option value="A">Category A · Documented</option>
                  <option value="B">Category B · Confirmation</option>
                  <option value="C">Category C · Future 2027–2030</option>
                </select>
              </div>
              <textarea
                rows={2}
                placeholder="Executive summary *"
                value={artSummary}
                onChange={(e) => setArtSummary(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#DCE7EF] rounded"
              />
              <textarea
                rows={4}
                placeholder="Full article paragraphs (separate with newline)"
                value={artBody}
                onChange={(e) => setArtBody(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#DCE7EF] rounded"
              />
              <button
                type="submit"
                className="w-full py-2.5 text-sm font-semibold text-white bg-[#0773B4] hover:bg-[#05649D] rounded-md cursor-pointer"
              >
                Save Article
              </button>
            </form>

            <div className="lg:col-span-7 bg-white border border-[#DCE7EF] rounded-xl p-6 space-y-4">
              <h2 className="text-base font-semibold text-[#0773B4]">All Managed Articles ({snapshot.articles.length})</h2>
              <div className="space-y-3">
                {snapshot.articles.map((art) => (
                  <div
                    key={art.id}
                    className="p-4 bg-[#F4F9FC] border border-[#DCE7EF] rounded-lg flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="text-[11px] text-[#637586]">
                        {art.status} · {art.kind} · Category {art.governance} · {art.publishedDate}
                      </div>
                      <div className="text-sm font-semibold text-[#0773B4]">{art.title}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteArticle(art.id)}
                      className="text-xs font-medium text-red-700 hover:underline shrink-0 cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'milestones' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleAddMilestone}
              className="lg:col-span-5 bg-white border border-[#DCE7EF] rounded-xl p-6 space-y-4"
            >
              <h2 className="text-base font-semibold text-[#0773B4]">Add Verified Corporate Milestone</h2>
              <input
                type="text"
                placeholder="Year (e.g., 2026)"
                value={msYear}
                onChange={(e) => setMsYear(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#DCE7EF] rounded"
              />
              <input
                type="text"
                placeholder="Milestone Title *"
                value={msTitle}
                onChange={(e) => setMsTitle(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#DCE7EF] rounded"
              />
              <textarea
                rows={3}
                placeholder="Factual description *"
                value={msDesc}
                onChange={(e) => setMsDesc(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#DCE7EF] rounded"
              />
              <button
                type="submit"
                className="w-full py-2.5 text-sm font-semibold text-white bg-[#0773B4] hover:bg-[#05649D] rounded-md cursor-pointer"
              >
                Add Milestone
              </button>
            </form>

            <div className="lg:col-span-7 bg-white border border-[#DCE7EF] rounded-xl p-6 space-y-3">
              <h2 className="text-base font-semibold text-[#0773B4]">Timeline Entries</h2>
              {snapshot.milestones.map((ms) => (
                <div key={ms.id} className="p-4 bg-[#F4F9FC] border border-[#DCE7EF] rounded-lg space-y-1">
                  <div className="text-xs font-mono-tabular font-semibold text-[#0773B4]">
                    {ms.year} · Category {ms.governance}
                  </div>
                  <div className="text-sm font-semibold text-[#0773B4]">{ms.title}</div>
                  <p className="text-xs text-[#637586]">{ms.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'migration' && (
          <div className="bg-white border border-[#DCE7EF] rounded-xl p-6 space-y-4">
            <h2 className="text-lg font-semibold text-[#0773B4]">
              Legacy Content Migration &amp; 301 Redirect Inventory
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#DCE7EF] text-[#637586]">
                  <tr>
                    <th className="py-2.5 pr-4 font-semibold">Original URL</th>
                    <th className="py-2.5 pr-4 font-semibold">Destination</th>
                    <th className="py-2.5 pr-4 font-semibold">Redirect</th>
                    <th className="py-2.5 pr-4 font-semibold">Status</th>
                    <th className="py-2.5 font-semibold">Review</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE7EF]">
                  {snapshot.migrationInventory.map((item) => (
                    <tr key={item.originalUrl}>
                      <td className="py-2.5 pr-4 font-mono-tabular text-[#637586]">{item.originalUrl}</td>
                      <td className="py-2.5 pr-4 font-mono-tabular text-[#0773B4]">{item.newDestination}</td>
                      <td className="py-2.5 pr-4 font-mono-tabular">{item.redirectRule}</td>
                      <td className="py-2.5 pr-4">{item.migrationStatus}</td>
                      <td className="py-2.5">{item.reviewStatus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'audit' && (
          <div className="bg-white border border-[#DCE7EF] rounded-xl p-6 space-y-4">
            <h2 className="text-lg font-semibold text-[#0773B4]">CMS Security &amp; Change Audit Log</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#DCE7EF] text-[#637586]">
                  <tr>
                    <th className="py-2.5 pr-4 font-semibold">Actor Role</th>
                    <th className="py-2.5 pr-4 font-semibold">Action</th>
                    <th className="py-2.5 pr-4 font-semibold">Target</th>
                    <th className="py-2.5 font-semibold text-right">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE7EF]">
                  {snapshot.auditLog.map((aud) => (
                    <tr key={aud.id}>
                      <td className="py-2.5 pr-4 font-semibold text-[#0773B4]">{aud.actorRole}</td>
                      <td className="py-2.5 pr-4 text-[#243746]">{aud.action}</td>
                      <td className="py-2.5 pr-4 text-[#637586]">{aud.target}</td>
                      <td className="py-2.5 font-mono-tabular text-[#637586] text-right">
                        {aud.timestamp.slice(0, 19).replace('T', ' ')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
      </div>
    </div>
  );
};
