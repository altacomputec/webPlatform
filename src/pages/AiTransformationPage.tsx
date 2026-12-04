import React, { useState } from 'react';
import { Check, CheckCircle2, ShieldAlert } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { AltaBracketBox, AltaPageHero, VisualFrame } from '../components/VisualFrame';

const SPRINT_PHASES = [
  {
    phase: 'Phase 01',
    title: 'Discovery & Executive Alignment',
    duration: 'Weeks 1–2',
    detail: 'Define institutional priorities, regulatory constraints, operational bottlenecks, and measurable AI value targets.',
  },
  {
    phase: 'Phase 02',
    title: 'Data Landscape & Quality Assessment',
    duration: 'Weeks 3–4',
    detail: 'Audit core banking, ERP, and document repositories for completeness, lineage, duplication, and schema readiness.',
  },
  {
    phase: 'Phase 03',
    title: 'Governance & Target Architecture',
    duration: 'Weeks 5–7',
    detail: 'Establish data catalogs, role-based access controls, residency boundaries, and Oracle vs. Sovereign AI workload placement.',
  },
  {
    phase: 'Phase 04',
    title: 'AI Opportunity Prioritization',
    duration: 'Weeks 8–10',
    detail: 'Rank high-impact, low-risk pilots (RAG assistants, KYC document intelligence, fraud alerting) by feasibility.',
  },
  {
    phase: 'Phase 05',
    title: 'Costed Roadmap & Business Case',
    duration: 'Weeks 11–12',
    detail: 'Deliver an investment-staged implementation plan, compute sizing, Academy training plan, and pilot charter.',
  },
];

const ASSESSMENT_DIMENSIONS = [
  { key: 'strategy', label: 'Business Strategy Alignment', prompt: 'Executive leadership has clear, measurable operational priorities for AI.' },
  { key: 'leadership', label: 'Leadership Readiness & Sponsorship', prompt: 'Dedicated decision-makers sponsor cross-departmental data and AI governance.' },
  { key: 'dataMaturity', label: 'Data Maturity & Quality', prompt: 'Core transactional and document data is structured, accessible, and reconciled.' },
  { key: 'infrastructure', label: 'Infrastructure Readiness', prompt: 'Compute, storage, backup, and data center power/cooling support workload growth.' },
  { key: 'architecture', label: 'Technology Architecture & Integration', prompt: 'Core systems (Oracle, ERP, banking platforms) expose reliable integration pathways.' },
  { key: 'workforce', label: 'Workforce Capabilities', prompt: 'Internal technical and domain staff have foundational data/Python literacy.' },
  { key: 'governance', label: 'AI & Data Governance', prompt: 'Clear data ownership, classification, and auditability policies exist.' },
  { key: 'security', label: 'Security & Access Control', prompt: 'Network segmentation, identity controls, and privacy safeguards are enforced.' },
  { key: 'useCase', label: 'Use-Case Maturity', prompt: 'Specific workflows (KYC, search, reporting, customer care) are scoped for pilot testing.' },
  { key: 'implementation', label: 'Implementation & Change Readiness', prompt: 'Budget governance and operational teams are ready for staged 90-day execution.' },
];

export const AiTransformationPage: React.FC = () => {
  const { openLeadModal, trackEvent } = useSite();
  const [activeSprintIdx, setActiveSprintIdx] = useState(0);

  const [scores, setScores] = useState<Record<string, number>>(() =>
    Object.fromEntries(ASSESSMENT_DIMENSIONS.map((d) => [d.key, 3])),
  );
  const [assessOrg, setAssessOrg] = useState('');
  const [assessName, setAssessName] = useState('');
  const [assessEmail, setAssessEmail] = useState('');
  const [assessIndustry, setAssessIndustry] = useState('Banking & Financial Services');
  const [assessConsent, setAssessConsent] = useState(false);
  const [assessSubmittedCode, setAssessSubmittedCode] = useState<string | null>(null);
  const [assessError, setAssessError] = useState<string | null>(null);
  const [submittingAssess, setSubmittingAssess] = useState(false);

  const totalScore = Object.values(scores).reduce((acc, v) => acc + v, 0);
  const avgScore = totalScore / ASSESSMENT_DIMENSIONS.length;
  const readinessStage =
    avgScore < 2.4
      ? 'Foundation Stage — Prioritize Core Infrastructure & Data Hygiene'
      : avgScore < 3.7
        ? 'Readiness Stage — Ideal Candidate for 90-Day Data Readiness Sprint'
        : 'Pilot-Ready Stage — Ready for Governed RAG, Oracle AI or Sovereign Pilot';

  const lowestDimensions = [...ASSESSMENT_DIMENSIONS]
    .sort((a, b) => scores[a.key] - scores[b.key])
    .slice(0, 3);

  const handleAssessmentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAssessError(null);
    if (!assessName.trim() || !assessOrg.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(assessEmail)) {
      setAssessError('Please enter your full name, organization, and a valid business email.');
      return;
    }
    if (!assessConsent) {
      setAssessError('Please accept the privacy consent notice to log your assessment.');
      return;
    }
    setSubmittingAssess(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadType: 'AI Readiness Assessment',
          fullName: assessName,
          organization: assessOrg,
          email: assessEmail,
          industry: assessIndustry,
          interestArea: 'Data platforms & 90-Day Sprint',
          assessmentScore: Number(avgScore.toFixed(2)),
          assessmentTier: readinessStage,
          assessmentDimensions: scores,
          message: `Self-assessment average ${avgScore.toFixed(2)}/5.0. Priority focus areas: ${lowestDimensions
            .map((d) => d.label)
            .join(', ')}.`,
          consentAccepted: true,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setAssessError(json.error || 'Unable to save assessment.');
      } else {
        setAssessSubmittedCode(json.lead.referenceCode);
        trackEvent('assessment_completed', readinessStage, '/ai-transformation');
      }
    } catch {
      setAssessError('Network error while submitting assessment.');
    } finally {
      setSubmittingAssess(false);
    }
  };

  return (
    <div className="bg-white">
      {/* Hero */}
      <AltaPageHero paddingClassName="py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-medium text-[#91C85A]">
              ALTA AI · Strategic Direction 2027–2030 · Phased Introduction
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white leading-tight">
              Intelligence Built on Trusted Foundations.
            </h1>
            <p className="text-base sm:text-lg text-[#EAF5FB] leading-relaxed max-w-2xl">
              ALTA AI is a dedicated capability unit extending ALTA Computec’s infrastructure, banking, and Oracle
              integration heritage into sovereign, governed, and practical enterprise AI—built to run on your own data,
              in your own country, with local skills to operate it.
            </p>
            <p className="text-xs text-[#EAF5FB]/85">
              Governance disclosure: ALTA AI is a phased capability unit; specific service availability, vendor
              authorizations, and hosting architectures are confirmed per engagement.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="#readiness-assessment"
                className="px-5 py-3 text-sm font-semibold text-[#064C78] bg-[#91C85A] hover:bg-[#a1d26e] rounded-md transition-colors"
              >
                Start AI Readiness Assessment
              </a>
              <button
                type="button"
                onClick={() => openLeadModal('AI Readiness Assessment', 'Data platforms & 90-Day Sprint')}
                className="px-5 py-3 text-sm font-semibold text-white border border-white/35 hover:bg-white/10 rounded-md cursor-pointer"
              >
                Discuss a Pilot Opportunity
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-white/25 aspect-video shadow-lg">
              <VisualFrame
                src="/src/assets/images/sovereign_ai_compute_1796190801443.jpg"
                alt="Enterprise GPU compute and sovereign AI infrastructure"
                titleFallback="Sovereign AI Compute & Data Readiness"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </AltaPageHero>

      {/* Four Wings + One Data Foundation */}
      <section id="wings" className="scroll-mt-24 py-16 border-b border-[#DCE7EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-2">
            <div className="alta-header-spec font-bold border-b-2 border-[#91C85A] pb-1">
              PORTFOLIO ARCHITECTURE · CATEGORY C (PHASED)
            </div>
            <h2 className="font-display text-3xl font-semibold text-[#0773B4]">
              ALTA AI: Four Wings, One Data Foundation
            </h2>
            <p className="alta-body-spec">
              Every engagement connects underlying infrastructure and data readiness with targeted institutional AI
              outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                wing: 'Wing 01 · ALTA AI Banking & Financial Services',
                desc: 'For banks and financial institutions running Oracle, applying governed AI on data they already hold.',
                bullets: [
                  'Fraud and anomaly alerting (strictly decision-support under human review)',
                  'KYC and trade-finance document processing intelligence',
                  'Customer analytics, churn insight, and banking intelligence',
                ],
              },
              {
                wing: 'Wing 02 · Dell Sovereign AI Infrastructure',
                desc: 'Server upgrades and Dell AI Factory-aligned architectures building customer-controlled compute.',
                bullets: [
                  'GPU-ready compute, high-throughput storage, and secure networking',
                  'Private language models and retrieval assistants hosted in-country',
                  'Subject to validated architecture, demand, and regulatory requirements',
                ],
              },
              {
                wing: 'Wing 03 · Models, Enterprise RAG & Agentic Systems',
                desc: 'Custom retrieval, document intelligence, and workflow automation for existing and new enterprise clients.',
                bullets: [
                  'Enterprise RAG and internal policy/knowledge assistants',
                  'Multi-step AI agents and human-approved workflow automation',
                  'Predictive analytics, enterprise search, and voice/NLP interfaces',
                ],
              },
              {
                wing: 'Wing 04 · ALTA AI Operate & Academy',
                desc: 'Capability built locally, not rented—combining managed AI operations with role-based certification.',
                bullets: [
                  'Model monitoring, drift review, governance, and maintenance',
                  'Advanced modules across banking, healthcare, education, and social domains',
                  'Local-language accelerators and executive/technical training pathways',
                ],
              },
            ].map((item, idx) => (
              <AltaBracketBox key={item.wing} variant="white" className="bg-[#F4F9FC] space-y-4">
                <div className="alta-header-spec font-bold border-b border-[#DCE7EF] pb-1">WING 0{idx + 1}</div>
                <h3 className="text-lg font-semibold text-[#0773B4]">{item.wing}</h3>
                <p className="alta-body-spec">{item.desc}</p>
                <ul className="space-y-2 alta-body-spec">
                  {item.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-left">
                      <Check className="w-4 h-4 text-[#0773B4] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </AltaBracketBox>
            ))}
          </div>
        </div>
      </section>

      {/* 90-Day Data Readiness Sprint */}
      <section id="data-sprint" className="py-16 bg-[#F4F9FC] border-b border-[#DCE7EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <div className="alta-header-spec font-bold border-b-2 border-[#91C85A] pb-1">
              PROPOSED PORTFOLIO OFFERING · DATA BEFORE MODELS
            </div>
            <h2 className="font-display text-3xl font-semibold text-[#0773B4]">The 90-Day Data Readiness Sprint</h2>
            <p className="alta-body-spec">
              Before building models or procuring GPU clusters, institutions complete a structured assessment of data
              maturity, quality, governance, and commercial ROI. (Commercial scope confirmed per engagement.)
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-2">
              {SPRINT_PHASES.map((sp, i) => (
                <button
                  key={sp.phase}
                  type="button"
                  onClick={() => setActiveSprintIdx(i)}
                  className={`w-full text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                    activeSprintIdx === i
                      ? 'bg-[#0773B4] text-white border-[#0773B4]'
                      : 'bg-white text-[#243746] border-[#DCE7EF] hover:border-[#0773B4]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className={activeSprintIdx === i ? 'text-[#91C85A] font-semibold' : 'text-[#0773B4] font-semibold'}>
                      {sp.phase}
                    </span>
                    <span className="font-mono-tabular opacity-80">{sp.duration}</span>
                  </div>
                  <div className={`text-sm font-semibold mt-1 ${activeSprintIdx === i ? 'text-white' : 'text-[#0773B4]'}`}>
                    {sp.title}
                  </div>
                </button>
              ))}
            </div>

            <AltaBracketBox variant="white" className="lg:col-span-7 space-y-4">
              <div className="alta-header-spec font-bold border-b border-[#DCE7EF] pb-1">
                {SPRINT_PHASES[activeSprintIdx].phase} · {SPRINT_PHASES[activeSprintIdx].duration}
              </div>
              <h3 className="text-2xl font-semibold text-[#0773B4]">{SPRINT_PHASES[activeSprintIdx].title}</h3>
              <p className="alta-body-spec">{SPRINT_PHASES[activeSprintIdx].detail}</p>
              <div className="pt-4 border-t border-[#DCE7EF]">
                <button
                  type="button"
                  onClick={() => openLeadModal('AI Readiness Assessment', 'Data platforms & 90-Day Sprint')}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0773B4] hover:bg-[#05649D] rounded-md cursor-pointer"
                >
                  Scope a 90-Day Readiness Sprint
                </button>
              </div>
            </AltaBracketBox>
          </div>
        </div>
      </section>

      {/* Oracle AI & Dell Sovereign Workload Placement */}
      <section id="workload-placement" className="py-16 border-b border-[#DCE7EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <div className="alta-header-spec font-bold border-b-2 border-[#91C85A] pb-1">
              PRACTICAL WORKLOAD PLACEMENT PRINCIPLE
            </div>
            <h2 className="font-display text-3xl font-semibold text-[#0773B4]">
              Oracle AI Ecosystem &amp; Sovereign Compute Architecture
            </h2>
            <p className="alta-body-spec">
              ALTA applies pragmatic workload placement rather than forcing one vendor onto every problem—matching
              capabilities where data and regulatory controls reside.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AltaBracketBox variant="white" className="bg-[#F4F9FC] space-y-4">
              <div className="alta-header-spec font-bold border-b border-[#DCE7EF] pb-1">ORACLE WORKLOADS</div>
              <h3 className="text-xl font-semibold text-[#0773B4]">Oracle AI Capabilities (Where Workloads Reside)</h3>
              <p className="alta-body-spec">
                Where enterprise applications and data already run on Oracle—such as ALTA’s banking clients—we evaluate
                commercially and technically validated Oracle ecosystem capabilities:
              </p>
              <ul className="space-y-2 alta-body-spec">
                {[
                  'Oracle AI Database 26ai & vector-enabled enterprise data modernization',
                  'Oracle AI Data Platform, OCI, and Oracle Generative AI (where available)',
                  'Oracle Fusion AI capabilities, Oracle Agent Studio & Private Agent Factory concepts',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-left">
                    <Check className="w-4 h-4 text-[#0773B4] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#637586] font-medium">
                Note: ALTA does not claim Oracle sovereign cloud facilities exist locally in Ethiopia without confirmed
                evidence.
              </p>
            </AltaBracketBox>

            <AltaBracketBox variant="navy" className="space-y-4">
              <div className="alta-header-spec-light font-bold border-b border-white/20 pb-1">
                SOVEREIGN IN-COUNTRY COMPUTE
              </div>
              <h3 className="text-xl font-semibold text-white">
                Dell &amp; NVIDIA-Enabled Sovereign AI (Multi-Source &amp; On-Premises)
              </h3>
              <p className="alta-body-spec-light">
                For multi-source enterprise RAG, private language models, and strict in-country hosting requirements,
                ALTA evaluates customer-controlled infrastructure:
              </p>
              <ul className="space-y-2 alta-body-spec-light">
                {[
                  'Dell AI Factory-aligned server upgrades, storage & secure interconnects',
                  'NVIDIA-enabled GPU compute where commercially and technically scoped',
                  'On-premises & hybrid private AI with full auditability and access control',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-left">
                    <Check className="w-4 h-4 text-[#91C85A] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#EAF5FB]/85">
                Note: Specific Dell and NVIDIA certifications, hardware lead times, and regulatory compliance are
                validated per engagement.
              </p>
            </AltaBracketBox>
          </div>
        </div>
      </section>

      {/* Responsible AI */}
      <section id="responsible-ai" className="py-16 bg-[#F4F9FC] border-b border-[#DCE7EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <div className="alta-header-spec font-bold border-b-2 border-[#91C85A] pb-1">
              PRINCIPLES THAT GUIDE ALTA AI
            </div>
            <h2 className="font-display text-3xl font-semibold text-[#0773B4]">Responsible AI by Default</h2>
            <p className="alta-body-spec">
              AI solutions operate as decision-support under explicit institutional governance, never as unaccountable
              black boxes.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              'Data Privacy & Residency',
              'Layered Security Controls',
              'Human-in-the-Loop Oversight',
              'Bias & Fairness Evaluation',
              'Decision Explainability',
              'Pre-Deployment Validation',
              'Data Lineage & Governance',
              'Clear Institutional Accountability',
              'Operational Risk Management',
              'Ethiopian Regulatory Awareness',
            ].map((pillar, idx) => (
              <div key={pillar} className="p-4 bg-white border border-[#DCE7EF] rounded-xl space-y-1.5">
                <div className="alta-header-spec font-bold">{idx + 1 > 9 ? idx + 1 : `0${idx + 1}`}</div>
                <div className="text-sm font-semibold text-[#0773B4]">{pillar}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 10-Dimension AI Readiness Assessment */}
      <section id="readiness-assessment" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <div className="alta-header-spec font-bold border-b-2 border-[#91C85A] pb-1">
              INTERACTIVE ADVISORY ENTRY POINT
            </div>
            <h2 className="font-display text-3xl font-semibold text-[#0773B4]">
              Enterprise AI Readiness Self-Assessment
            </h2>
            <p className="alta-body-spec">
              Rate your organization across ten foundational dimensions (1 = Initial / Ad-hoc, 5 = Governed &amp;
              Production-Ready) to generate a preliminary readiness summary and initiate an advisory conversation with
              ALTA. Note: This tool is an advisory entry point, not a substitute for a formal technical audit.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              {ASSESSMENT_DIMENSIONS.map((dim) => (
                <div key={dim.key} className="p-4 bg-[#F4F9FC] border border-[#DCE7EF] rounded-xl space-y-2">
                  <div className="flex items-center justify-between gap-4">
                    <label htmlFor={`dim-${dim.key}`} className="text-sm font-semibold text-[#0773B4]">
                      {dim.label}
                    </label>
                    <span className="font-mono-tabular text-sm font-semibold text-[#0773B4]">
                      {scores[dim.key]} / 5
                    </span>
                  </div>
                  <p className="text-xs text-[#637586]">{dim.prompt}</p>
                  <input
                    id={`dim-${dim.key}`}
                    type="range"
                    min={1}
                    max={5}
                    step={1}
                    value={scores[dim.key]}
                    onChange={(e) => setScores((prev) => ({ ...prev, [dim.key]: Number(e.target.value) }))}
                    className="w-full accent-[#0773B4] cursor-pointer"
                  />
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
              <div className="p-6 bg-[#064C78] text-white rounded-xl space-y-4">
                <div className="text-xs font-medium text-[#91C85A]">Preliminary Maturity Profile</div>
                <div className="flex items-baseline gap-3">
                  <span className="font-mono-tabular text-4xl font-semibold text-white">{avgScore.toFixed(1)}</span>
                  <span className="text-sm text-[#EAF5FB]">/ 5.0 Composite Average</span>
                </div>
                <div className="text-sm font-semibold text-[#91C85A]">{readinessStage}</div>

                <div className="pt-3 border-t border-white/20 space-y-2">
                  <div className="text-xs font-semibold text-[#EAF5FB]">Priority Remediation Focus Areas:</div>
                  <ul className="space-y-1.5 text-xs text-white">
                    {lowestDimensions.map((d) => (
                      <li key={d.key} className="flex items-center justify-between">
                        <span>{d.label}</span>
                        <span className="font-mono-tabular text-[#91C85A]">{scores[d.key]}/5</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-6 bg-[#F4F9FC] border border-[#DCE7EF] rounded-xl space-y-4">
                <h3 className="text-base font-semibold text-[#0773B4]">Send Assessment to ALTA Advisory Team</h3>

                {assessSubmittedCode ? (
                  <div className="space-y-2 text-sm text-[#243746]">
                    <div className="flex items-center gap-2 font-semibold text-[#0773B4]">
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                      <span>Assessment Logged · {assessSubmittedCode}</span>
                    </div>
                    <p className="text-xs text-[#637586]">
                      ALTA’s advisory practice has received your 10-dimension profile and will follow up to schedule a
                      discovery briefing.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleAssessmentSubmit} className="space-y-3" noValidate>
                    {assessError && (
                      <div className="p-2.5 bg-red-50 border border-red-200 rounded text-xs text-red-700 flex items-center gap-2">
                        <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{assessError}</span>
                      </div>
                    )}
                    <input
                      type="text"
                      placeholder="Full Name *"
                      value={assessName}
                      onChange={(e) => setAssessName(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE7EF] rounded-md"
                    />
                    <input
                      type="text"
                      placeholder="Organization *"
                      value={assessOrg}
                      onChange={(e) => setAssessOrg(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE7EF] rounded-md"
                    />
                    <input
                      type="email"
                      placeholder="Business Email *"
                      value={assessEmail}
                      onChange={(e) => setAssessEmail(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE7EF] rounded-md"
                    />
                    <select
                      value={assessIndustry}
                      onChange={(e) => setAssessIndustry(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DCE7EF] rounded-md"
                    >
                      <option>Banking &amp; Financial Services</option>
                      <option>Government &amp; Public Sector</option>
                      <option>Healthcare &amp; Life Sciences</option>
                      <option>Education &amp; Research</option>
                      <option>Telecommunications &amp; Utilities</option>
                      <option>NGOs &amp; Development Partners</option>
                      <option>SMEs &amp; General Enterprise</option>
                    </select>
                    <label className="flex items-start gap-2 text-xs text-[#637586] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={assessConsent}
                        onChange={(e) => setAssessConsent(e.target.checked)}
                        className="mt-0.5 accent-[#0773B4]"
                      />
                      <span>I consent to ALTA Computec reviewing these assessment results for advisory follow-up.</span>
                    </label>
                    <button
                      type="submit"
                      disabled={submittingAssess}
                      className="w-full py-2.5 text-sm font-semibold text-white bg-[#0773B4] hover:bg-[#05649D] rounded-md cursor-pointer"
                    >
                      {submittingAssess ? 'Saving Assessment...' : 'Request Advisory Briefing'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
