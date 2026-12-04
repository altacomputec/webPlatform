import React from 'react';
import { ArrowRight, Calendar, Download, QrCode } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { InquiryForm } from '../components/InquiryForm';
import { AltaBracketBox, AltaPageHero, VisualFrame } from '../components/VisualFrame';

export const GitexPage: React.FC = () => {
  const { siteData, navigate, trackEvent } = useSite();
  const { settings } = siteData;

  const gitexUrl =
    typeof window !== 'undefined' ? `${window.location.origin}/gitex-2026` : 'https://altacomputec.com/gitex-2026';

  return (
    <div className="bg-white">
      {/* Executive GITEX Hero matching One-Pager v2.0 visual signature */}
      <AltaPageHero paddingClassName="py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold text-[#91C85A]">GITEX DUBAI 2026 · PARTNER PROFILE (v2.0)</p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
              A legacy of trust.{' '}
              <span className="text-[#91C85A]">A bold future in AI.</span>
            </h1>
            <p className="text-base text-[#EAF5FB] leading-relaxed max-w-2xl">{settings.gitexSubheadline}</p>
            <p className="text-xs text-[#EAF5FB]/85">{settings.gitexLocationNote}</p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="#gitex-meeting-form"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#064C78] bg-[#91C85A] hover:bg-[#a1d26e] rounded-md transition-colors"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Request Executive Meeting</span>
              </a>
              <a
                href="/assets/aistudio/ALTA_Computec_Digital_Profile_OnePager_v_2.0_18d1da7b.pdf"
                download
                onClick={() => trackEvent('pdf_download', 'GITEX OnePager v2.0 PDF', '/gitex-2026')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0A84CA] hover:bg-[#05649D] border border-white/25 rounded-md transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download One-Pager v2.0 (PDF)</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-white/25 aspect-video relative shadow-lg">
              <VisualFrame
                src="/src/assets/images/gitex_executive_summit_1796190801618.jpg"
                alt="Executive technology briefing lounge at GITEX Dubai 2026"
                titleFallback="GITEX Dubai 2026 Executive Briefing"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </AltaPageHero>

      {/* Strategic Briefing + Downloads + QR Destination */}
      <section className="py-16 bg-white border-b border-[#DCE7EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div className="border-b border-[#DCE7EF] pb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0773B4]">
                What ALTA Computec Brings to GITEX 2026 Partnerships
              </h2>
              <span className="alta-header-spec font-bold shrink-0">THE LEGACY · THE FUTURE</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  kicker: '01 · GO-TO-MARKET',
                  title: 'Technology Alliances & Joint Go-To-Market',
                  desc: 'Local Ethiopian systems integration, OEM warranty coordination, and institutional enterprise account reach across 470+ clients and 1,350 delivered projects for global technology providers.',
                },
                {
                  kicker: '02 · SOVEREIGN AI',
                  title: 'Sovereign AI & Data Platform Collaboration',
                  desc: 'Dell AI Factory-aligned compute, 90-Day Data Readiness Sprints, data governance catalogs, and private in-country retrieval architectures engineered to protect institutional sovereignty.',
                },
                {
                  kicker: '03 · BANKING PILOTS',
                  title: 'Banking & Enterprise AI Pilots',
                  desc: 'Building atop Prime Oracle Database foundations serving 10+ commercial banks into fraud and anomaly alerting, KYC automation, trade-finance document processing, and cash forecasting.',
                },
                {
                  kicker: '04 · CAPABILITY BUILDING',
                  title: 'Regional Delivery & ALTA AI Academy',
                  desc: 'Joint solution development, applied Python and data engineering training, and role-based AI certification pathways that leave Ethiopian institutions self-sufficient.',
                },
              ].map((card) => (
                <AltaBracketBox key={card.title} variant="white" className="h-full">
                  <div className="space-y-2.5">
                    <div className="alta-header-spec font-bold">{card.kicker}</div>
                    <h3 className="alta-header-spec font-bold text-[#0773B4]">{card.title}</h3>
                    <p className="alta-body-spec">{card.desc}</p>
                  </div>
                </AltaBracketBox>
              ))}
            </div>
          </div>

          {/* Digital Dossiers & QR Destination Card */}
          <div className="lg:col-span-4 space-y-5">
            <div id="downloads" className="scroll-mt-24 p-6 bg-[#F4F9FC] border border-[#DCE7EF] rounded-xl space-y-4">
              <div className="alta-header-spec font-bold border-b border-[#DCE7EF] pb-2">
                OFFICIAL GITEX 2026 PROFILES
              </div>
              <a
                href="/assets/aistudio/ALTA_Computec_Digital_Profile_OnePager_v_2.0_18d1da7b.pdf"
                download
                onClick={() => trackEvent('pdf_download', 'GITEX OnePager v2.0 PDF', '/gitex-2026')}
                className="block p-4 bg-white border border-[#DCE7EF] hover:border-[#0773B4] rounded-md transition-colors"
              >
                <div className="alta-header-spec font-bold">Digital Profile One-Pager (PDF · v2.0)</div>
                <div className="alta-body-spec mt-1">
                  Updated GITEX Dubai 2026 partner summary featuring 1,350 delivered projects and the four-wing ALTA AI roadmap.
                </div>
              </a>
              <a
                href="/assets/aistudio/ALTA_Computec_Digital_Profile_Full_v_1.0_3e382f5b.pdf"
                download
                onClick={() => trackEvent('pdf_download', 'Full Digital Profile PDF', '/gitex-2026')}
                className="block p-4 bg-white border border-[#DCE7EF] hover:border-[#0773B4] rounded-md transition-colors"
              >
                <div className="alta-header-spec font-bold">Full Partner &amp; Customer Profile (PDF · v1.0)</div>
                <div className="alta-body-spec mt-1">
                  Complete 8-page corporate dossier covering banking depth, seven portfolio pillars, and vendor ecosystem.
                </div>
              </a>
            </div>

            <div className="p-6 bg-[#064C78] text-white rounded-xl border-t-4 border-[#91C85A] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <QrCode className="w-4 h-4 text-[#91C85A]" aria-hidden="true" />
                <span className="alta-header-spec-light font-bold">QR CODE DESTINATION</span>
              </div>
              <p className="alta-body-spec-light text-[#EAF5FB]">
                Canonical partner landing destination for GITEX print brochures, exhibition walls, badges, and digital handshakes:
              </p>
              <div className="p-2.5 bg-[#0773B4]/40 border border-white/25 rounded font-mono-tabular text-[11px] text-white break-all">
                {gitexUrl}
              </div>
              <button
                type="button"
                onClick={() => navigate('/partners')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#91C85A] hover:underline cursor-pointer"
              >
                <span>Explore ALTA Vendor Ecosystem</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Executive Meeting Request Form */}
      <section id="gitex-meeting-form" className="py-16 bg-[#F4F9FC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-2">
            <div className="alta-header-spec font-bold">DIRECT EXECUTIVE SCHEDULING</div>
            <h2 className="font-display text-3xl font-bold text-[#0773B4]">
              Request a GITEX 2026 Briefing or Partnership Meeting
            </h2>
            <p className="alta-body-spec">
              Submitted requests are logged directly to ALTA Computec’s executive CRM with a confirmation reference code for direct follow-up.
            </p>
          </div>
          <div className="p-7 bg-white border border-[#DCE7EF] rounded-xl">
            <InquiryForm defaultLeadType="GITEX 2026 Meeting" defaultInterest="Technology partnership" />
          </div>
        </div>
      </section>
    </div>
  );
};
