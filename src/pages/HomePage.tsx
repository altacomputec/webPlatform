import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import {
  AltaBracketBox,
  AltaPageHero,
  GovernanceText,
  VisualFrame,
} from '../components/VisualFrame';

const HERO_LADDER = [
  {
    step: '05',
    title: 'Academy',
    subtitle: 'Role-based AI & Python capability building',
    color: 'bg-[#91C85A] text-[#064C78]',
    width: 'w-[58%]',
    path: '/ai-transformation',
  },
  {
    step: '04',
    title: 'AI solutions & agents',
    subtitle: 'Enterprise RAG, document intelligence & agentic workflows',
    color: 'bg-[#0773B4] text-white border border-white/20',
    width: 'w-[69%]',
    path: '/ai-transformation',
  },
  {
    step: '03',
    title: 'Enterprise platforms',
    subtitle: 'Core banking, Oracle Database, BI & applications',
    color: 'bg-[#06639C] text-white border border-white/20',
    width: 'w-[80%]',
    path: '/solutions/enterprise-software',
  },
  {
    step: '02',
    title: 'Data & governance',
    subtitle: '90-Day Data Readiness Sprint, quality & access control',
    color: 'bg-[#05588A] text-white border border-white/20',
    width: 'w-[90%]',
    path: '/ai-transformation#data-sprint',
  },
  {
    step: '01',
    title: 'Infrastructure',
    subtitle: 'Servers, storage, data centers, networking & security',
    color: 'bg-[#064C78] text-white border border-white/25',
    width: 'w-full',
    path: '/solutions/enterprise-infrastructure',
  },
];

const TEN_CAPABILITIES = [
  {
    order: '01',
    title: 'Advisory & Technology Consulting',
    detail: 'Technology assessments, solution architecture, and multi-year transformation roadmaps.',
    path: '/solutions/consultancy-advisory',
  },
  {
    order: '02',
    title: 'AI Infrastructure & Data Centers',
    detail: 'GPU-ready compute, Dell AI Factory-aligned hardware, UPS, cooling, and DR facilities.',
    path: '/solutions/data-center-solutions',
  },
  {
    order: '03',
    title: 'Enterprise Infrastructure & Networking',
    detail: 'Servers, SAN/NAS and object storage, HCI, virtualization, and campus/WAN connectivity.',
    path: '/solutions/enterprise-infrastructure',
  },
  {
    order: '04',
    title: 'Cloud & Cybersecurity',
    detail: 'Next-generation firewalls, SD-WAN, endpoint defense, hybrid resilience, and awareness.',
    path: '/solutions/networking-cybersecurity',
  },
  {
    order: '05',
    title: 'Enterprise Software & Platforms',
    detail: 'Oracle Database stewardship, core banking, digital channels, payments, and integration.',
    path: '/solutions/enterprise-software',
  },
  {
    order: '06',
    title: 'Data Engineering & Analytics',
    detail: 'Data warehousing, ETL pipelines, Qlik/SAS BI, and the proposed 90-Day Data Readiness Sprint.',
    path: '/ai-transformation',
  },
  {
    order: '07',
    title: 'AI Solutions & Intelligent Automation',
    detail: 'Enterprise RAG, knowledge assistants, document intelligence, fraud analytics, and agents.',
    path: '/ai-transformation',
  },
  {
    order: '08',
    title: 'Digital Transformation',
    detail: 'Workflow modernization across banking, public institutions, healthcare, and enterprises.',
    path: '/industries',
  },
  {
    order: '09',
    title: 'Managed Services & Technical Support',
    detail: 'Installation, migration, SLA onsite/remote support, preventive maintenance, and warranties.',
    path: '/solutions/technical-support-managed-services',
  },
  {
    order: '10',
    title: 'Training & Capacity Building',
    detail: 'Applied Python banking training and role-based ALTA AI Academy certification pathways.',
    path: '/ai-transformation',
  },
];

const AI_WINGS = [
  {
    name: 'ALTA AI Data',
    subtitle: '90-Day Data Readiness Sprint & Governance',
    summary:
      'Assess data maturity, improve quality, build governed catalogs and pipelines, and deliver a costed roadmap before models are built.',
    governance: 'C' as const,
  },
  {
    name: 'ALTA AI Banking',
    subtitle: 'Oracle AI & Financial Decision Intelligence',
    summary:
      'Fraud and anomaly alerting, KYC and trade-finance document processing, and customer analytics anchored on trusted banking data.',
    governance: 'C' as const,
  },
  {
    name: 'ALTA AI Sovereign',
    subtitle: 'Customer-Controlled Compute & Private AI',
    summary:
      'Dell AI Factory-aligned infrastructure, private language models, and in-country retrieval assistants subject to validated requirements.',
    governance: 'C' as const,
  },
  {
    name: 'ALTA AI Operate & Academy',
    subtitle: 'Managed AI Operations & Local Skills',
    summary:
      'Model monitoring, responsible AI oversight, local-language accelerators, and role-based technical certification pathways.',
    governance: 'C' as const,
  },
];

export const HomePage: React.FC = () => {
  const { navigate, siteData, openLeadModal, openAskAi } = useSite();
  const [activeCapabilityIdx, setActiveCapabilityIdx] = useState(0);
  const [partnerCategoryFilter, setPartnerCategoryFilter] = useState<string>('All');

  const activeCapability = TEN_CAPABILITIES[activeCapabilityIdx];

  const partnerCategories = [
    'All',
    'Infrastructure',
    'Cloud and Enterprise Software',
    'Networking',
    'Cybersecurity',
    'Data and Analytics',
    'Financial Technology',
    'Power and Data Center',
    'Workplace and Collaboration',
  ];

  const filteredPartners =
    partnerCategoryFilter === 'All'
      ? siteData.partners.slice(0, 16)
      : siteData.partners.filter((p) => p.category === partnerCategoryFilter);

  return (
    <div>
      {/* 1. HERO EXPERIENCE — Official Corporate Blue Architecture + 2x2 Glass Mosaic + ALTA Stack */}
      <AltaPageHero paddingClassName="py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Editorial Proposition */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold tracking-wide text-[#91C85A]">
                ALTA Computec PLC · The ICT Solution Center · GITEX Dubai 2026
              </p>

              <h1
                className="font-display font-bold tracking-tight text-white leading-[1.06]"
                style={{ fontSize: 'clamp(2.25rem, 4.1vw, 3.65rem)' }}
              >
                From Technology Foundations to{' '}
                <span className="text-[#91C85A]">Intelligent Transformation.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#EAF5FB] leading-relaxed max-w-xl">
                Connecting trusted enterprise infrastructure, banking technology, governed data platforms, and sovereign
                AI to help Ethiopian institutions build smarter, resilient futures.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => navigate('/solutions')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0A84CA] hover:bg-[#05649D] border border-white/25 rounded-lg shadow-sm transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Our Solutions</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => openAskAi()}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#064C78] bg-[#91C85A] hover:bg-[#a1d26e] rounded-lg shadow-sm transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  <span>Ask ALTA AI</span>
                </button>
                <button
                  type="button"
                  onClick={() => openLeadModal('Technology Partnership', 'Technology partnership')}
                  className="px-4 py-3 text-sm font-semibold text-white border border-white/30 hover:bg-white/10 rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  Partner with ALTA
                </button>
              </div>

              <div className="flex items-center gap-4 pt-1">
                <p className="text-xs font-semibold text-[#91C85A] shrink-0">
                  A legacy of trust. A bold future in AI.
                </p>
                <span className="h-px flex-1 bg-white/20 max-w-[160px]" aria-hidden="true" />
              </div>
            </div>

            {/* Hero Right: 2x2 Glass-Framed Mosaic + Signature 5-Layer ALTA Stack */}
            <div className="lg:col-span-6 space-y-4">
              <div className="grid grid-cols-2 gap-3.5">
                {/* Top-Left Card */}
                <div className="relative rounded-xl overflow-hidden border border-white/25 aspect-[4/3] bg-[#064C78] shadow-lg">
                  <VisualFrame
                    src="/src/assets/images/hero_enterprise_datacenter_1796190801495.jpg"
                    alt="Enterprise AI data center and sovereign compute corridor"
                    titleFallback="Enterprise Infrastructure"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#064C78]/90 via-[#064C78]/20 to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3 text-[11px] font-semibold text-white">
                    Data Center &amp; Compute
                  </div>
                </div>

                {/* Top-Right Card */}
                <div className="relative rounded-xl overflow-hidden border border-white/25 aspect-[4/3] bg-[#064C78] shadow-lg">
                  <VisualFrame
                    src="/src/assets/images/banking_fintech_operations_1796190801560.jpg"
                    alt="Enterprise financial technology operations team"
                    titleFallback="Banking & Oracle Systems"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#064C78]/90 via-[#064C78]/20 to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3 text-[11px] font-semibold text-white">
                    Enterprise and Banking Technology
                  </div>
                </div>

                {/* Bottom-Left Card */}
                <div className="relative rounded-xl overflow-hidden border border-white/25 aspect-[4/3] bg-[#064C78] shadow-lg">
                  <VisualFrame
                    src="/src/assets/images/sovereign_ai_compute_1796190801443.jpg"
                    alt="High-density GPU compute for sovereign enterprise AI"
                    titleFallback="Sovereign AI Compute"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#064C78]/90 via-[#064C78]/20 to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3 text-[11px] font-semibold text-[#91C85A]">
                    Sovereign &amp; Private AI
                  </div>
                </div>

                {/* Bottom-Right Card: Interactive 5-Layer ALTA Stack */}
                <div className="p-3.5 bg-[#064C78]/75 backdrop-blur-sm border border-white/25 rounded-xl flex flex-col justify-between shadow-lg">
                  <div className="text-[11px] font-semibold text-[#91C85A] mb-1.5">The ALTA Stack</div>
                  <div className="space-y-1.5">
                    {HERO_LADDER.map((tier) => (
                      <button
                        key={tier.step}
                        type="button"
                        onClick={() => navigate(tier.path)}
                        className={`${tier.width} ${tier.color} px-2.5 py-1 rounded text-left transition-transform duration-150 hover:translate-x-1 flex items-center justify-between gap-2 cursor-pointer`}
                      >
                        <span className="text-[11px] font-semibold truncate">{tier.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
        </div>
      </AltaPageHero>

      {/* 2. COMPANY CREDIBILITY KPI STRIP */}
      <section className="bg-white border-b border-[#DCE7EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {siteData.stats.map((stat, idx) => (
              <div key={stat.id} className="space-y-2">
                <div className="font-mono-tabular text-3xl sm:text-4xl font-bold text-[#0773B4] tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm font-bold text-[#243746]">{stat.label}</div>
                <div className="h-1 w-full bg-[#DCE7EF] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${idx % 2 === 0 ? 'bg-[#0773B4]' : 'bg-[#91C85A]'}`}
                    style={{ width: `${92 - idx * 8}%` }}
                  />
                </div>
                <p className="alta-body-spec pt-0.5 text-[#637586]">{stat.footnote}</p>
              </div>
            ))}
          </div>
          <p className="alta-body-spec mt-6 text-[#637586]">
            Credibility disclosure: Figures reflect historical company-published indicators on altacomputec.com and
            GITEX profile v2.0 materials, subject to formal corporate verification.
          </p>
        </div>
      </section>

      {/* 3. FEATURED SMART SOLUTIONS SPOTLIGHT (Corner-Bracket Brochure Rhythm) */}
      <section className="py-16 bg-[#F4F9FC] border-b border-[#DCE7EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-2">
              <div className="alta-header-spec font-bold border-b-2 border-[#91C85A] pb-1.5">
                SMART SOLUTIONS FOR EVERY ENTERPRISE
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0773B4]">
                Next-Level ICT, Banking &amp; Sovereign AI Services.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="alta-body-spec">
                Tailored enterprise technology integrating resilient infrastructure, mission-critical financial systems,
                and governed AI pathways backed by 30+ years of Ethiopian delivery.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left Card */}
            <AltaBracketBox variant="white" className="flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="alta-header-spec font-bold">01 · FOUNDATION</div>
                <h3 className="text-xl font-bold text-[#0773B4]">Enterprise Infrastructure &amp; Data Centers</h3>
                <p className="alta-body-spec">
                  High-availability servers, SAN/NAS storage, hyperconverged systems, power/UPS, cooling, and DR
                  modernization with Dell Technologies, HPE, Lenovo, and Vertiv.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/solutions/enterprise-infrastructure')}
                className="w-fit inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0773B4] hover:bg-[#05649D] rounded-md transition-colors cursor-pointer"
              >
                <span>Learn More</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </AltaBracketBox>

            {/* Center Spotlight Card */}
            <AltaBracketBox variant="blue" className="flex flex-col justify-between space-y-6 shadow-md">
              <div className="space-y-3">
                <div className="alta-header-spec-light font-bold">02 · CORE SPECIALIZATION</div>
                <h3 className="text-xl font-bold text-white">Banking Tech, Oracle DB &amp; Cybersecurity</h3>
                <p className="alta-body-spec-light">
                  Prime Oracle Database partner serving 10+ commercial banks across core platforms, ATM operations,
                  payments switching, AML, and layered network security.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/solutions/banking-financial-technology')}
                className="w-fit inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0773B4] bg-white hover:bg-[#EAF5FB] rounded-md transition-colors cursor-pointer"
              >
                <span>Explore Banking Tech</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </AltaBracketBox>

            {/* Right Card */}
            <AltaBracketBox variant="white" className="flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="alta-header-spec font-bold">03 · HORIZON 2027–2030</div>
                <h3 className="text-xl font-bold text-[#0773B4]">ALTA AI &amp; 90-Day Data Readiness</h3>
                <p className="alta-body-spec">
                  Customer-controlled Dell AI Factory compute, Oracle financial AI, Enterprise RAG assistants, and local
                  ALTA AI Academy certification built on governed data.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/ai-transformation')}
                className="w-fit inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0773B4] hover:bg-[#05649D] rounded-md transition-colors cursor-pointer"
              >
                <span>Explore ALTA AI</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </AltaBracketBox>
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE PROFILE SPREAD — ONE-PAGER v2.0 & CORPORATE BROCHURE SPLIT */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0773B4] leading-tight">
                  A legacy of trust. <span className="text-[#064C78]">A bold future in AI.</span>
                </h2>
              </div>
              <div className="alta-header-spec font-bold">
                CORPORATE PROFILE · ETHIOPIA &amp; GITEX DUBAI 2026
              </div>
            </div>
            <div className="relative flex items-center">
              <div className="h-1 w-full bg-[#91C85A]" />
              <div
                className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#91C85A] text-[#064C78] items-center justify-center shadow-sm border-2 border-white"
                aria-hidden="true"
              >
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* LEFT PANEL: THE LEGACY · SINCE 1994 */}
            <AltaBracketBox variant="white" className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="pb-3 border-b border-[#DCE7EF] flex items-center justify-between gap-4">
                  <h3 className="text-2xl font-bold text-[#0773B4]">Trusted where it matters most.</h3>
                  <span className="alta-header-spec font-bold shrink-0">THE LEGACY · SINCE 1994</span>
                </div>

                <p className="alta-body-spec">
                  An established Ethiopian enterprise technology company helping institutions select, integrate,
                  secure, and operate mission-critical systems across banking, public sector, and core enterprise ICT.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  {[
                    { num: '1994', label: 'Established' },
                    { num: '1,350', label: 'Projects delivered' },
                    { num: '470+', label: 'Clients served' },
                    { num: '130+', label: 'Professionals' },
                  ].map((item) => (
                    <div key={item.label} className="p-3 bg-[#F4F9FC] border border-[#DCE7EF] rounded-md">
                      <div className="font-mono-tabular text-lg font-bold text-[#0773B4]">{item.num}</div>
                      <div className="text-[11px] font-semibold text-[#243746] mt-0.5">{item.label}</div>
                    </div>
                  ))}
                </div>

                <ul className="space-y-2 pt-2 text-[#243746] text-sm">
                  {[
                    'Enterprise servers, storage & Tier-ready data centers',
                    'Banking, ATM, payments & Oracle Database (10+ commercial banks)',
                    'SLA-backed after-sales engineering & applied Python training',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#0773B4] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#DCE7EF] flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="text-sm font-semibold text-[#0773B4] hover:text-[#05649D] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Explore corporate profile</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href="/assets/aistudio/ALTA_Computec_Digital_Profile_OnePager_v_2.0_18d1da7b.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-[#243746] hover:text-[#0773B4] underline"
                >
                  Profile One-Pager v2.0 (PDF)
                </a>
              </div>
            </AltaBracketBox>

            {/* RIGHT PANEL: THE FUTURE · ALTA AI */}
            <AltaBracketBox variant="blue" className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="pb-3 border-b border-white/25 flex items-center justify-between gap-4">
                  <h3 className="text-2xl font-bold text-white">Intelligence, built on that trust.</h3>
                  <span className="alta-header-spec-light font-bold shrink-0">THE FUTURE · ALTA AI</span>
                </div>

                <p className="alta-body-spec-light">
                  Extending three decades of trusted infrastructure and Oracle Database stewardship into practical,
                  customer-controlled enterprise AI and governed digital transformation.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {[
                    {
                      code: '01',
                      title: 'ALTA AI Banking',
                      detail: 'Fraud alerting, KYC automation & Oracle financial analytics.',
                    },
                    {
                      code: '02',
                      title: 'Dell Sovereign AI',
                      detail: 'Customer-controlled GPU compute & private in-country models.',
                    },
                    {
                      code: '03',
                      title: 'Enterprise RAG & Agents',
                      detail: 'Source-grounded knowledge retrieval & workflow automation.',
                    },
                    {
                      code: '04',
                      title: 'Operate & AI Academy',
                      detail: 'Managed oversight & local capability built, not rented.',
                    },
                  ].map((wing) => (
                    <div key={wing.code} className="p-3 bg-[#064C78]/75 border border-white/20 rounded-md">
                      <div className="font-mono-tabular text-xs font-bold text-[#91C85A]">{wing.code}</div>
                      <div className="text-sm font-bold text-white mt-0.5">{wing.title}</div>
                      <p className="text-xs text-[#EAF5FB] mt-1 leading-snug">{wing.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-[#91C85A] text-[#064C78] font-medium text-xs leading-relaxed rounded-md">
                  <strong>Foundation:</strong> a 90-day Data Readiness Sprint aligning data quality, governance, and
                  architecture before any model is built.
                </div>
              </div>

              <div className="pt-4 border-t border-white/25 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/ai-transformation')}
                  className="text-sm font-semibold text-white hover:text-[#91C85A] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Discover ALTA AI strategy</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="text-xs font-medium text-[#EAF5FB]">Horizon 2027–2030</span>
              </div>
            </AltaBracketBox>
          </div>
        </div>
      </section>

      {/* 5. END-TO-END SOLUTIONS PORTFOLIO */}
      <section className="py-20 bg-[#F4F9FC] border-y border-[#DCE7EF] alta-grid-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold text-[#0773B4]">End-to-End Portfolio · 10 Connected Capabilities</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0773B4]">
                Everything Organizations Need to Build, Connect and Transform.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/solutions')}
              className="px-5 py-2.5 text-sm font-semibold text-[#0773B4] bg-white border border-[#0773B4] hover:bg-[#EAF5FB] rounded-md transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              View Full Solutions Catalogue
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {TEN_CAPABILITIES.map((cap, idx) => {
                const selected = idx === activeCapabilityIdx;
                return (
                  <button
                    key={cap.order}
                    type="button"
                    onClick={() => setActiveCapabilityIdx(idx)}
                    className={`p-4 text-left rounded-lg border transition-colors duration-150 cursor-pointer ${
                      selected
                        ? 'bg-[#0773B4] text-white border-[#0773B4] shadow-sm'
                        : 'bg-white text-[#243746] border-[#DCE7EF] hover:border-[#0773B4]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className={`font-mono-tabular text-xs font-semibold ${
                          selected ? 'text-[#91C85A]' : 'text-[#0773B4]'
                        }`}
                      >
                        {cap.order}
                      </span>
                    </div>
                    <div className={`text-sm font-semibold mt-1 ${selected ? 'text-white' : 'text-[#0773B4]'}`}>
                      {cap.title}
                    </div>
                  </button>
                );
              })}
            </div>

            <AltaBracketBox variant="white" className="lg:col-span-5 space-y-5">
              <div className="pb-4 border-b border-[#DCE7EF]">
                <div className="alta-header-spec font-bold">
                  CAPABILITY {activeCapability.order} OF 10
                </div>
                <h3 className="text-2xl font-bold text-[#0773B4] mt-1">{activeCapability.title}</h3>
              </div>
              <p className="alta-body-spec">{activeCapability.detail}</p>
              <div className="pt-2 space-y-2 text-xs text-[#637586] font-medium">
                <p>Lifecycle stages: Discover · Assess · Design · Deliver · Operate</p>
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate(activeCapability.path)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0773B4] hover:bg-[#05649D] rounded-md transition-colors cursor-pointer"
                >
                  <span>Explore Capability Details</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => openLeadModal('Enterprise Solution Request', activeCapability.title)}
                  className="px-4 py-2.5 text-sm font-semibold text-[#0773B4] bg-white border border-[#0773B4] hover:bg-[#EAF5FB] rounded-md transition-colors cursor-pointer"
                >
                  Request Consultation
                </button>
              </div>
            </AltaBracketBox>
          </div>
        </div>
      </section>

      {/* 6. INDUSTRY SOLUTIONS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="alta-header-spec font-bold border-b-2 border-[#91C85A] pb-1">
                WHERE WE SERVE · SECTOR FOCUS
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0773B4]">
                Domain-Grounded Solutions Across Priority Ethiopian Sectors.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/industries')}
              className="text-sm font-semibold text-[#0773B4] hover:text-[#05649D] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <span>All industry playbooks</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {siteData.industries.map((ind, i) => (
              <button
                key={ind.slug}
                type="button"
                onClick={() => navigate(`/industries/${ind.slug}`)}
                className="relative text-left p-6 bg-white border border-[#DCE7EF] hover:border-[#0773B4] rounded-xl transition-colors flex flex-col justify-between gap-4 cursor-pointer"
              >
                <span className="pointer-events-none absolute top-2.5 left-2.5 w-4 h-4 border-t-2 border-l-2 border-[#0773B4]" />
                <span className="pointer-events-none absolute bottom-2.5 right-2.5 w-4 h-4 border-b-2 border-r-2 border-[#91C85A]" />
                <div className="space-y-2.5 pt-1">
                  <div className="alta-header-spec font-bold">SECTOR 0{i + 1}</div>
                  <h3 className="text-base font-bold text-[#0773B4]">{ind.title}</h3>
                  <p className="alta-body-spec">{ind.summary}</p>
                </div>
                <span className="text-xs font-semibold text-[#0773B4] inline-flex items-center gap-1">
                  <span>View sector architecture</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ALTA AI & DIGITAL TRANSFORMATION FLAGSHIP */}
      <section className="relative overflow-hidden py-20 alta-hero-surface text-white">
        <div className="pointer-events-none absolute inset-0 alta-dark-grid opacity-70" aria-hidden="true" />
        <div className="pointer-events-none absolute bottom-0 right-0 w-96 h-64 alta-dot-matrix opacity-50" aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold text-[#91C85A]">
                ALTA AI · Strategic Direction 2027–2030 · Phased Availability
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                The Next Era of Enterprise Intelligence Starts Here.
              </h2>
              <p className="text-base text-[#EAF5FB] leading-relaxed">
                Built for institutions that need AI to run on their own data, in their own country, with local skills
                to operate it. Underneath all four ALTA AI wings sits a disciplined 90-Day Data Readiness Sprint—data
                before models.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/ai-transformation')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#064C78] bg-[#91C85A] hover:bg-[#a1d26e] rounded-md transition-colors cursor-pointer"
                >
                  <span>Explore ALTA AI Portfolio</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigate('/ai-transformation');
                    setTimeout(() => {
                      document.getElementById('readiness-assessment')?.scrollIntoView({ behavior: 'smooth' });
                    }, 120);
                  }}
                  className="px-5 py-3 text-sm font-semibold text-white border border-white/35 hover:bg-white/10 rounded-md transition-colors cursor-pointer"
                >
                  Take AI Readiness Assessment
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-white/25 aspect-video shadow-lg">
                <VisualFrame
                  src="/src/assets/images/sovereign_ai_compute_1796190801443.jpg"
                  alt="High-density GPU server rack and sovereign AI compute hardware"
                  titleFallback="Dell AI Factory-Aligned Sovereign Compute"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="p-5 bg-[#064C78]/85 border border-white/20 rounded-xl">
            <div className="text-xs font-semibold text-[#EAF5FB] mb-3">The Enterprise Intelligence Continuum</div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                '01. AI Infrastructure',
                '02. Data Readiness',
                '03. Enterprise Platforms',
                '04. AI Solutions',
                '05. Digital Transformation',
                '06. Managed AI Operations',
              ].map((step) => (
                <div
                  key={step}
                  className="px-3 py-2.5 bg-[#0773B4]/50 border border-white/20 rounded text-xs font-semibold text-white"
                >
                  {step}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {AI_WINGS.map((wing) => (
              <div key={wing.name} className="p-6 bg-[#064C78]/85 border border-white/20 rounded-xl space-y-3">
                <div className="text-xs font-medium text-[#91C85A]">{wing.subtitle}</div>
                <h3 className="text-lg font-bold text-white">{wing.name}</h3>
                <p className="text-xs text-[#EAF5FB] leading-relaxed">{wing.summary}</p>
                <div className="pt-1 text-[11px] text-[#EAF5FB]/80">
                  Category {wing.governance} · Availability confirmed per engagement
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TECHNOLOGY ECOSYSTEM */}
      <section className="py-20 bg-white border-b border-[#DCE7EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="alta-header-spec font-bold border-b-2 border-[#91C85A] pb-1">
                GLOBAL TECHNOLOGY ECOSYSTEM
              </div>
              <h2 className="font-display text-3xl font-bold text-[#0773B4]">
                Complementary Global Technologies Integrated with Local Delivery.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/partners')}
              className="text-sm font-semibold text-[#0773B4] hover:text-[#05649D] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <span>Full partner inventory</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#F4F9FC] border border-[#DCE7EF] rounded-lg">
            {partnerCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setPartnerCategoryFilter(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  partnerCategoryFilter === cat
                    ? 'bg-[#0773B4] text-white'
                    : 'text-[#243746] hover:text-[#0773B4] hover:bg-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredPartners.map((partner) => (
              <div
                key={partner.id}
                className="relative p-5 bg-white border border-[#DCE7EF] rounded-lg flex flex-col justify-between gap-2"
              >
                <span className="pointer-events-none absolute top-2 left-2 w-3.5 h-3.5 border-t-2 border-l-2 border-[#0773B4]" />
                <span className="pointer-events-none absolute bottom-2 right-2 w-3.5 h-3.5 border-b-2 border-r-2 border-[#0773B4]" />
                <div className="pt-1">
                  <div className="alta-header-spec font-bold">{partner.category}</div>
                  <div className="text-sm font-bold text-[#0773B4] mt-1">{partner.name}</div>
                </div>
                <div className="text-xs text-[#637586]">{partner.relationshipStatus}</div>
              </div>
            ))}
          </div>

          <p className="alta-body-spec text-[#637586]">
            Ecosystem notice: Named technology providers reflect ALTA’s published vendor ecosystem. Specific
            authorization levels, certifications, and geographic rights are confirmed directly with ALTA and each
            manufacturer per engagement.
          </p>
        </div>
      </section>

      {/* 9. FEATURED PROJECTS & INSIGHTS */}
      <section className="py-20 bg-[#F4F9FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="alta-header-spec font-bold border-b-2 border-[#91C85A] pb-1">
                  VERIFIED DELIVERY &amp; ARCHITECTURE
                </div>
                <h2 className="font-display text-3xl font-bold text-[#0773B4] mt-2">
                  Featured Engagements &amp; Reference Blueprints
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('/projects')}
                className="text-sm font-semibold text-[#0773B4] hover:text-[#05649D] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <span>Explore all projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {siteData.projects.slice(0, 3).map((proj) => (
                <AltaBracketBox key={proj.id} variant="white" className="flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="alta-header-spec font-bold">
                      {proj.industry} · {proj.projectType}
                    </div>
                    <h3 className="text-lg font-bold text-[#0773B4] leading-snug">{proj.title}</h3>
                    <p className="alta-body-spec">{proj.outcome}</p>
                  </div>
                  <div className="pt-4 border-t border-[#DCE7EF] flex items-center justify-between gap-3">
                    <GovernanceText category={proj.governance} />
                    <button
                      type="button"
                      onClick={() => navigate(`/projects/${proj.slug}`)}
                      className="text-xs font-semibold text-[#0773B4] hover:text-[#05649D] cursor-pointer whitespace-nowrap"
                    >
                      Read Case Study →
                    </button>
                  </div>
                </AltaBracketBox>
              ))}
            </div>
          </div>

          <div className="space-y-8 pt-4 border-t border-[#DCE7EF]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="alta-header-spec font-bold border-b-2 border-[#91C85A] pb-1">
                  INSIGHTS &amp; ANNOUNCEMENTS
                </div>
                <h2 className="font-display text-3xl font-bold text-[#0773B4] mt-2">
                  News, Perspectives &amp; Capacity Building
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('/insights')}
                className="text-sm font-semibold text-[#0773B4] hover:text-[#05649D] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <span>All news &amp; insights</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {siteData.articles.slice(0, 4).map((art) => (
                <AltaBracketBox key={art.id} variant="white" className="flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="alta-header-spec font-bold">
                      {art.kind} · {art.publishedDate} · {art.readTime}
                    </div>
                    <h3 className="text-lg font-bold text-[#0773B4] leading-snug">{art.title}</h3>
                    <p className="alta-body-spec">{art.summary}</p>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <GovernanceText category={art.governance} />
                    <button
                      type="button"
                      onClick={() => navigate(`/insights/${art.slug}`)}
                      className="text-xs font-semibold text-[#0773B4] hover:text-[#05649D] cursor-pointer"
                    >
                      Read Article →
                    </button>
                  </div>
                </AltaBracketBox>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. PARTNERSHIP & CONVERSION CTA */}
      <section className="py-20 bg-[#064C78] text-white border-t-4 border-[#91C85A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold text-[#91C85A]">Collaborate with ALTA Computec</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                Let’s Build What’s Next, Together.
              </h2>
              <p className="text-base text-[#EAF5FB] leading-relaxed max-w-2xl">
                Connect with our executive and technical teams on technology alliances, sovereign AI and data platform
                collaboration, banking pilots, or regional delivery partnerships.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              <button
                type="button"
                onClick={() => openLeadModal('Technology Partnership', 'Technology partnership')}
                className="px-5 py-3 text-sm font-semibold text-[#064C78] bg-[#91C85A] hover:bg-[#a1d26e] rounded-md transition-colors cursor-pointer"
              >
                Become a Partner
              </button>
              <button
                type="button"
                onClick={() => openLeadModal('Enterprise Solution Request', 'Enterprise infrastructure & data centers')}
                className="px-5 py-3 text-sm font-semibold text-white bg-[#0773B4] hover:bg-[#05649D] rounded-md transition-colors cursor-pointer"
              >
                Request a Consultation
              </button>
              <button
                type="button"
                onClick={() => openLeadModal('AI Readiness Assessment', 'Data platforms & 90-Day Sprint')}
                className="px-5 py-3 text-sm font-semibold text-white border border-white/35 hover:bg-white/10 rounded-md transition-colors cursor-pointer"
              >
                Discuss an AI Opportunity
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
