import React, { useState } from 'react';
import { Check, Mail, MapPin, Phone } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { InquiryForm } from '../components/InquiryForm';
import { AltaBracketBox, AltaPageHero } from '../components/VisualFrame';
import type { LeadType } from '../types/alta';

export const CareersPage: React.FC = () => {
  const { siteData, openLeadModal } = useSite();

  return (
    <div className="bg-white">
      <AltaPageHero paddingClassName="py-14 lg:py-16">
        <div className="space-y-4">
          <p className="text-xs font-medium text-[#91C85A]">Careers &amp; Capability Development</p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white max-w-3xl">
            Build Ethiopia’s Enterprise &amp; Sovereign AI Capability.
          </h1>
          <p className="text-base text-[#EAF5FB] max-w-3xl leading-relaxed">
            Join over 130+ professionals delivering mission-critical infrastructure, banking systems, Oracle databases,
            and applied data engineering across Ethiopia.
          </p>
        </div>
      </AltaPageHero>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {siteData.careers.map((job) => (
            <AltaBracketBox key={job.id} variant="white" className="flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="alta-header-spec font-bold border-b border-[#DCE7EF] pb-1">
                  {job.department} · {job.status}
                </div>
                <h2 className="text-xl font-semibold text-[#0773B4]">{job.title}</h2>
                <div className="text-xs text-[#0773B4] font-semibold">
                  {job.location} · {job.employmentType}
                </div>
                <p className="alta-body-spec">{job.summary}</p>
                <ul className="space-y-1.5 text-xs text-[#243746] pt-1">
                  {job.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#0773B4] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => openLeadModal('Careers & Recruitment', job.title)}
                className="w-full py-2.5 text-sm font-semibold text-white bg-[#0773B4] hover:bg-[#05649D] rounded-md cursor-pointer"
              >
                Apply for This Role
              </button>
            </AltaBracketBox>
          ))}
        </div>
      </section>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const { siteData } = useSite();
  const { settings } = siteData;
  const [selectedLeadType, setSelectedLeadType] = useState<LeadType>('Enterprise Solution Request');

  const formPresets: LeadType[] = [
    'General Inquiry',
    'Enterprise Solution Request',
    'AI Readiness Assessment',
    'Banking Consultation',
    'Technology Partnership',
    'GITEX 2026 Meeting',
    'Technical Support',
    'Careers & Recruitment',
  ];

  return (
    <div className="bg-white">
      <AltaPageHero paddingClassName="py-14 lg:py-16">
        <div className="space-y-4">
          <p className="text-xs font-medium text-[#91C85A]">Contact &amp; Inquiries</p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white max-w-3xl">
            Connect with ALTA Computec PLC.
          </h1>
          <p className="text-base text-[#EAF5FB] max-w-2xl">
            Reach our Addis Ababa headquarters for enterprise infrastructure, banking technology, technical support,
            partnerships, or GITEX 2026 executive briefings.
          </p>
        </div>
      </AltaPageHero>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Headquarters Details */}
        <div className="lg:col-span-4 space-y-6">
          <AltaBracketBox variant="white" className="bg-[#F4F9FC] space-y-5">
            <div className="alta-header-spec font-bold border-b border-[#DCE7EF] pb-1">CORPORATE HEADQUARTERS</div>
            <h2 className="text-lg font-semibold text-[#0773B4]">Headquarters — Ethiopia</h2>

            <div className="flex items-start gap-3 text-sm text-[#243746]">
              <MapPin className="w-4 h-4 text-[#0773B4] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <div className="font-semibold text-[#0773B4]">{settings.companyName}</div>
                <div>{settings.hqAddress}</div>
                <div>{settings.poBox}</div>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm text-[#243746]">
              <Mail className="w-4 h-4 text-[#0773B4] shrink-0 mt-1" aria-hidden="true" />
              <a href={`mailto:${settings.email}`} className="hover:text-[#0773B4]">
                {settings.email}
              </a>
            </div>

            <div className="flex items-start gap-3 text-sm text-[#243746]">
              <Phone className="w-4 h-4 text-[#0773B4] shrink-0 mt-1" aria-hidden="true" />
              <div className="font-mono-tabular space-y-1">
                {settings.phones.map((ph) => (
                  <div key={ph}>{ph}</div>
                ))}
              </div>
            </div>
          </AltaBracketBox>

          <div className="p-6 border border-[#DCE7EF] rounded-xl space-y-3">
            <h3 className="text-sm font-semibold text-[#0773B4]">Select Inquiry Workflow</h3>
            <div className="space-y-1.5">
              {formPresets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setSelectedLeadType(preset)}
                  className={`w-full text-left px-3 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    selectedLeadType === preset
                      ? 'bg-[#0773B4] text-white'
                      : 'bg-[#F4F9FC] text-[#243746] hover:bg-[#EAF5FB] hover:text-[#0773B4]'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Form Container */}
        <div className="lg:col-span-8 p-7 bg-[#F4F9FC] border border-[#DCE7EF] rounded-xl space-y-5">
          <div>
            <div className="text-xs font-semibold text-[#0773B4]">Active Workflow: {selectedLeadType}</div>
            <h2 className="text-2xl font-semibold text-[#0773B4] mt-1">Submit Your Request</h2>
          </div>
          <InquiryForm key={selectedLeadType} defaultLeadType={selectedLeadType} />
        </div>
      </section>
    </div>
  );
};

export const LegalPage: React.FC<{ docType: 'privacy' | 'terms' }> = ({ docType }) => {
  return (
    <div className="bg-white">
      <AltaPageHero paddingClassName="py-12 lg:py-14" maxWidthClassName="max-w-4xl">
        <div className="space-y-3">
          <p className="text-xs font-medium text-[#91C85A]">Corporate Governance &amp; Legal Notices</p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white">
            {docType === 'privacy' ? 'Privacy Policy & Data Protection Governance' : 'Terms & Conditions of Use'}
          </h1>
          <p className="text-sm text-[#EAF5FB] max-w-2xl">
            Transparency, voluntary consent safeguards, and commercial governance standards across ALTA Computec PLC digital channels.
          </p>
        </div>
      </AltaPageHero>
      <div className="py-14 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <AltaBracketBox variant="white" className="bg-[#F4F9FC] alta-body-spec">
          Notice: Existing legal notices from altacomputec.com are undergoing formal legal counsel review for alignment
          with applicable Ethiopian and international data protection obligations. No unverified legal or regulatory
          compliance certifications are claimed.
        </AltaBracketBox>
        {docType === 'privacy' ? (
          <div className="space-y-4 alta-body-spec">
            <p>
              ALTA Computec PLC collects contact and inquiry information solely when voluntarily submitted through
              consultation, GITEX meeting, assessment, or recruitment forms with explicit user consent.
            </p>
            <p>
              Submitted business inquiries are stored with role-based access controls for review by authorized ALTA
              business development, advisory, or technical support teams. We do not sell personal data to third parties.
            </p>
            <p>
              For data access, correction, or deletion requests, contact{' '}
              <a href="mailto:info@altacomputec.com" className="text-[#0773B4] underline">
                info@altacomputec.com
              </a>
              .
            </p>
          </div>
        ) : (
          <div className="space-y-4 alta-body-spec">
            <p>
              Materials published on this website—including solution briefs, GITEX Dubai 2026 profiles, and ALTA AI
              strategic direction roadmaps—are provided for informational and partnership evaluation purposes.
            </p>
            <p>
              Historical corporate indicators reflect company-published figures subject to verification. Product
              availability, vendor authorization scope, hosting locations, and expected project outcomes are governed
              exclusively by signed commercial agreements.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export const ArchitecturePage: React.FC = () => {
  const { siteData, navigate } = useSite();

  return (
    <div className="bg-white">
      <AltaPageHero paddingClassName="py-14 lg:py-16">
        <div className="space-y-4">
          <p className="text-xs font-medium text-[#91C85A]">Platform Blueprint &amp; Migration Governance</p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white">
            Sitemap, Technical Architecture &amp; altacomputec.com Migration Inventory
          </h1>
          <p className="text-sm text-[#EAF5FB] max-w-3xl">
            Technical specification documenting the platform’s modular frontend, Express API layer, SEO/301 redirect
            routing, security controls, and content governance classification.
          </p>
        </div>
      </AltaPageHero>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <AltaBracketBox variant="white" className="bg-[#F4F9FC] space-y-2">
            <div className="alta-header-spec font-bold border-b border-[#DCE7EF] pb-1">LAYER 01 · CLIENT</div>
            <h2 className="text-base font-semibold text-[#0773B4]">Frontend &amp; Design System</h2>
            <p className="alta-body-spec">
              React 19 + TypeScript + Tailwind CSS v4 SPA with History API routing, semantic HTML, WCAG 2.2 AA contrast
              targets, tabular numerals, and responsive 1440px-to-mobile layouts.
            </p>
          </AltaBracketBox>
          <AltaBracketBox variant="white" className="bg-[#F4F9FC] space-y-2">
            <div className="alta-header-spec font-bold border-b border-[#DCE7EF] pb-1">LAYER 02 · PLATFORM</div>
            <h2 className="text-base font-semibold text-[#0773B4]">Backend, CRM &amp; CMS APIs</h2>
            <p className="alta-body-spec">
              Node.js + Express server (`server.ts`) providing atomic persistent storage, RBAC role enforcement, spam
              honeypot &amp; rate limiting, XML sitemap, and HTTP 301 legacy URL redirects.
            </p>
          </AltaBracketBox>
          <AltaBracketBox variant="white" className="bg-[#F4F9FC] space-y-2">
            <div className="alta-header-spec font-bold border-b border-[#DCE7EF] pb-1">LAYER 03 · KNOWLEDGE</div>
            <h2 className="text-base font-semibold text-[#0773B4]">Multilingual &amp; AI Extensibility</h2>
            <p className="alta-body-spec">
              Full Unicode architecture prepared for Amharic and regional language expansion, plus structured knowledge
              endpoints ready for verified Enterprise RAG integration.
            </p>
          </AltaBracketBox>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-semibold text-[#0773B4]">
              Content Migration Inventory (altacomputec.com)
            </h2>
            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="text-xs font-semibold text-[#0773B4] hover:underline cursor-pointer"
            >
              Open CMS Portal →
            </button>
          </div>

          <div className="overflow-x-auto border border-[#DCE7EF] rounded-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F4F9FC] border-b border-[#DCE7EF] text-[#637586]">
                <tr>
                  <th className="py-3 px-4 font-semibold">Original URL</th>
                  <th className="py-3 px-4 font-semibold">Original Title</th>
                  <th className="py-3 px-4 font-semibold">New Destination</th>
                  <th className="py-3 px-4 font-semibold">Redirect Rule</th>
                  <th className="py-3 px-4 font-semibold">Migration</th>
                  <th className="py-3 px-4 font-semibold">Review</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE7EF]">
                {siteData.migrationInventory.map((item) => (
                  <tr key={item.originalUrl} className="hover:bg-[#F4F9FC]">
                    <td className="py-3 px-4 font-mono-tabular text-[#637586]">{item.originalUrl}</td>
                    <td className="py-3 px-4 font-medium text-[#243746]">{item.originalTitle}</td>
                    <td className="py-3 px-4 font-mono-tabular text-[#0773B4]">{item.newDestination}</td>
                    <td className="py-3 px-4 font-mono-tabular text-[#637586]">{item.redirectRule}</td>
                    <td className="py-3 px-4">{item.migrationStatus}</td>
                    <td className="py-3 px-4">{item.reviewStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
