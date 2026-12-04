import React from 'react';
import { ArrowRight, Download, ShieldCheck } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { AltaBracketBox, AltaPageHero, GovernanceText, VisualFrame } from '../components/VisualFrame';

export const AboutPage: React.FC = () => {
  const { siteData, navigate, openLeadModal, trackEvent } = useSite();
  const { settings, milestones, leadership } = siteData;

  return (
    <div className="bg-white">
      {/* Header */}
      <AltaPageHero paddingClassName="py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold text-[#91C85A]">Corporate Profile · About ALTA Computec PLC</p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
              A Legacy Built on Trust, Extending Into Enterprise Intelligence.
            </h1>
            <p className="text-base text-[#EAF5FB] leading-relaxed max-w-3xl">
              ALTA Computec PLC is an Ethiopian technology company and systems integrator helping institutions select,
              integrate, secure, and operate mission-critical systems that serve citizens, enterprises, and banks.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative rounded-xl overflow-hidden border border-white/25 aspect-[16/10] shadow-lg">
              <VisualFrame
                src="/assets/menu/infra-corridor.webp"
                alt="Enterprise data center infrastructure corridor integrated by ALTA Computec"
                titleFallback="Enterprise Systems Integration"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </AltaPageHero>

      {/* Brochure-Style "Who We Are" & Corner-Bracketed Four Pillars */}
      <section className="py-16 border-b border-[#DCE7EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="alta-header-spec font-bold border-b border-[#DCE7EF] pb-2">
                WHO WE ARE · ESTABLISHED 1994
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0773B4]">
                Business-Led Integration Across Every Technology Layer
              </h2>
              <p className="alta-body-spec">
                We begin with an institution’s operational priorities, regulatory obligations, and desired outcomes rather
                than an isolated product catalogue. From enterprise data center compute and Prime Oracle Database
                stewardship serving over ten Ethiopian commercial banks to applied Python and data science training,
                ALTA connects global technology ecosystems with dependable Ethiopian lifecycle delivery.
              </p>
              <GovernanceText category="A" context="GITEX Dubai 2026 Official Profile" />
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  kicker: '01 · GLOBAL ECOSYSTEM',
                  title: 'Local Presence, Global Ecosystem',
                  desc: 'Ethiopian delivery supported by strategic alliances across infrastructure, cloud software, networking, cybersecurity, and financial technology.',
                },
                {
                  kicker: '02 · LIFECYCLE DELIVERY',
                  title: 'Design Through Managed Support',
                  desc: 'Architecture design, production deployment, knowledge transfer, preventive maintenance, and SLA-governed managed operations in one relationship.',
                },
                {
                  kicker: '03 · FULL STACK',
                  title: 'Integration Across Layers',
                  desc: 'Compute, storage, enterprise networks, governed data, mission-critical applications, security, and local engineering talent operating as one whole.',
                },
                {
                  kicker: '04 · ENABLEMENT',
                  title: 'Capability, Not Dependency',
                  desc: 'Structured training and ALTA AI Academy pathways ensure institutional engineering teams can operate, govern, and evolve what they adopt.',
                },
              ].map((pillar) => (
                <AltaBracketBox key={pillar.title} variant="white">
                  <div className="space-y-2">
                    <div className="alta-header-spec font-bold">{pillar.kicker}</div>
                    <h3 className="alta-header-spec font-bold text-[#0773B4]">{pillar.title}</h3>
                    <p className="alta-body-spec">{pillar.desc}</p>
                  </div>
                </AltaBracketBox>
              ))}
            </div>
          </div>

          {/* Historical Indicators */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 pt-4">
            {siteData.stats.map((stat, idx) => (
              <div
                key={stat.id}
                className="p-5 bg-[#F4F9FC] border border-[#DCE7EF] rounded-xl space-y-2"
              >
                <div className="alta-header-spec font-bold">{stat.label.toUpperCase()}</div>
                <div className="font-mono-tabular text-3xl font-bold text-[#0773B4]">{stat.value}</div>
                <div className={`h-1 w-full rounded-full ${idx % 2 === 0 ? 'bg-[#0773B4]' : 'bg-[#91C85A]'}`} />
                <div className="alta-body-spec">{stat.footnote}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Timeline */}
      <section className="py-16 bg-[#F4F9FC] border-b border-[#DCE7EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DCE7EF] pb-4">
            <h2 className="font-display text-3xl font-bold text-[#0773B4]">Corporate Milestones</h2>
            <span className="alta-header-spec font-bold">HISTORY &amp; STRATEGIC TRAJECTORY</span>
          </div>

          <div className="space-y-4">
            {milestones.map((ms) => (
              <div
                key={ms.id}
                className="bg-white border border-[#DCE7EF] rounded-xl p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
              >
                <div className="md:col-span-3 space-y-1">
                  <div className="font-mono-tabular text-2xl font-bold text-[#0773B4]">{ms.year}</div>
                  <div className="alta-header-spec font-bold text-left md:text-right">{ms.category}</div>
                </div>
                <div className="md:col-span-9 space-y-2">
                  <h3 className="alta-header-spec font-bold text-[#0773B4]">{ms.title}</h3>
                  <p className="alta-body-spec">{ms.description}</p>
                  <GovernanceText category={ms.governance} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proposed Vision, Mission & Values */}
      <section className="py-16 border-b border-[#DCE7EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DCE7EF] pb-4">
            <h2 className="font-display text-3xl font-bold text-[#0773B4]">
              Vision, Mission &amp; Core Values
            </h2>
            <span className="text-xs text-[#637586] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#0773B4]" aria-hidden="true" />
              <span>Proposed strategic language pending formal company approval</span>
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AltaBracketBox variant="blue">
              <div className="space-y-3">
                <div className="alta-header-spec-light font-bold">PROPOSED VISION</div>
                <p className="alta-body-spec-light font-semibold">{settings.visionProposed}</p>
              </div>
            </AltaBracketBox>
            <AltaBracketBox variant="green">
              <div className="space-y-3">
                <div className="alta-header-spec font-bold text-[#064C78]">PROPOSED MISSION</div>
                <p className="alta-body-spec font-semibold text-[#064C78]">{settings.missionProposed}</p>
              </div>
            </AltaBracketBox>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {settings.valuesProposed.map((val, i) => (
              <div key={val} className="p-4 bg-white border border-[#DCE7EF] rounded-xl space-y-1">
                <div className="font-mono-tabular text-xs font-bold text-[#0773B4]">0{i + 1}</div>
                <div className="alta-header-spec font-bold">{val}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & CMS Slots */}
      <section className="py-16 bg-[#F4F9FC] border-b border-[#DCE7EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DCE7EF] pb-4">
            <div className="space-y-1">
              <h2 className="font-display text-3xl font-bold text-[#0773B4]">Executive Leadership Profiles</h2>
              <p className="alta-body-spec">
                Structured CMS profile slots prepared for verified executive names, formal titles, biographies, and corporate governance oversight.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="text-xs font-semibold text-[#0773B4] hover:text-[#05649D] cursor-pointer whitespace-nowrap shrink-0"
            >
              Manage Profiles in CMS →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {leadership.map((exec) => (
              <AltaBracketBox key={exec.id} variant="white">
                <div className="space-y-2.5">
                  <div className="alta-header-spec font-bold">{exec.roleTitle}</div>
                  <div className="text-xs font-semibold text-[#0773B4] text-right">{exec.name}</div>
                  <p className="alta-body-spec">
                    <strong>Scope:</strong> {exec.responsibility}. {exec.biography}
                  </p>
                </div>
              </AltaBracketBox>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Profile Downloads */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DCE7EF] pb-4">
            <h2 className="font-display text-3xl font-bold text-[#0773B4]">Download Corporate Profiles</h2>
            <span className="alta-header-spec font-bold">OFFICIAL DOCUMENTATION</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="/assets/aistudio/ALTA_Computec_Digital_Profile_OnePager_v_2.0_18d1da7b.pdf"
              download
              onClick={() => trackEvent('pdf_download', 'GITEX OnePager v2.0 PDF', '/about')}
              className="p-6 bg-[#F4F9FC] border border-[#DCE7EF] hover:border-[#0773B4] rounded-xl flex items-start justify-between gap-4 transition-colors"
            >
              <div className="space-y-2 flex-1">
                <div className="alta-header-spec font-bold">
                  ALTA Computec Digital Profile One-Pager (v2.0)
                </div>
                <p className="alta-body-spec">
                  Updated GITEX Dubai 2026 executive profile covering heritage since 1994, 1,350 delivered projects, ALTA AI wings, and partner credentials.
                </p>
              </div>
              <Download className="w-5 h-5 text-[#0773B4] shrink-0" aria-hidden="true" />
            </a>

            <a
              href="/assets/aistudio/ALTA_Computec_Digital_Profile_Full_v_1.0_3e382f5b.pdf"
              download
              onClick={() => trackEvent('pdf_download', 'Full Digital Profile PDF', '/about')}
              className="p-6 bg-[#F4F9FC] border border-[#DCE7EF] hover:border-[#0773B4] rounded-xl flex items-start justify-between gap-4 transition-colors"
            >
              <div className="space-y-2 flex-1">
                <div className="alta-header-spec font-bold">
                  ALTA Computec Full Digital Profile (v1.0)
                </div>
                <p className="alta-body-spec">
                  Complete eight-page portfolio across banking systems, ALTA AI four wings, global vendor ecosystem, and five-stage engagement methodology.
                </p>
              </div>
              <Download className="w-5 h-5 text-[#0773B4] shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => openLeadModal('General Inquiry', 'Enterprise infrastructure & data centers')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0773B4] hover:bg-[#05649D] rounded-md transition-colors cursor-pointer"
            >
              <span>Request Sector-Specific Solution Brief</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
