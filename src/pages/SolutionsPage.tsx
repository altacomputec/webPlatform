import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { AltaBracketBox, AltaPageHero, GovernanceText } from '../components/VisualFrame';

interface SolutionsPageProps {
  slug?: string;
}

export const SolutionsPage: React.FC<SolutionsPageProps> = ({ slug }) => {
  const { siteData, navigate, openLeadModal } = useSite();
  const { solutions, industries } = siteData;

  const selectedSolution = slug ? solutions.find((s) => s.slug === slug) : undefined;

  if (slug && !selectedSolution) {
    return (
      <div className="bg-white">
        <AltaPageHero paddingClassName="py-14 lg:py-16" maxWidthClassName="max-w-4xl">
          <div className="space-y-4">
            <p className="text-xs font-semibold text-[#91C85A]">Solutions Catalogue · ALTA Computec PLC</p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white">Solution Not Found</h1>
            <p className="text-sm text-[#EAF5FB]">Select one of ALTA Computec’s core technology practices below.</p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => navigate('/solutions')}
                className="px-5 py-2.5 text-sm font-semibold text-[#0773B4] bg-white hover:bg-[#EAF5FB] rounded-md cursor-pointer"
              >
                Return to Solutions Catalogue
              </button>
            </div>
          </div>
        </AltaPageHero>
      </div>
    );
  }

  if (selectedSolution) {
    const relatedSols = solutions.filter((s) => selectedSolution.relatedSolutions.includes(s.slug));
    const relatedInds = industries.filter((i) => selectedSolution.relatedIndustries.includes(i.slug));

    return (
      <div className="bg-white">
        {/* Solution Hero */}
        <AltaPageHero paddingClassName="py-14 lg:py-16">
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => navigate('/solutions')}
              className="text-xs font-medium text-[#EAF5FB] hover:text-white cursor-pointer"
            >
              ← Solutions Catalogue
            </button>
            <div className="text-xs font-mono-tabular text-[#91C85A]">
              Solution {selectedSolution.order} · Category {selectedSolution.governance}
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white max-w-3xl">
              {selectedSolution.title}
            </h1>
            <p className="text-base sm:text-lg text-[#EAF5FB] max-w-3xl leading-relaxed">
              {selectedSolution.overview}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openLeadModal('Enterprise Solution Request', selectedSolution.title)}
                className="px-5 py-2.5 text-sm font-semibold text-[#0773B4] bg-white hover:bg-[#EAF5FB] rounded-md cursor-pointer"
              >
                Request Solution Consultation
              </button>
              <button
                type="button"
                onClick={() => navigate('/ai-transformation')}
                className="px-5 py-2.5 text-sm font-semibold text-white border border-white/35 hover:bg-white/10 rounded-md cursor-pointer"
              >
                Connect with ALTA AI
              </button>
            </div>
          </div>
        </AltaPageHero>

        {/* 12-Part Standardized Solution Structure */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Challenges & ALTA Approach */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AltaBracketBox variant="white" className="bg-[#F4F9FC] space-y-4">
              <div className="alta-header-spec font-bold border-b border-[#DCE7EF] pb-1.5">
                INSTITUTIONAL CHALLENGE SCOPE
              </div>
              <h2 className="text-xl font-semibold text-[#0773B4]">Business Challenges Addressed</h2>
              <ul className="space-y-3 alta-body-spec">
                {selectedSolution.challenges.map((ch) => (
                  <li key={ch} className="flex items-start gap-2.5 text-left">
                    <span className="text-[#0773B4] font-bold">·</span>
                    <span>{ch}</span>
                  </li>
                ))}
              </ul>
            </AltaBracketBox>

            <AltaBracketBox variant="white" className="space-y-4">
              <div className="alta-header-spec font-bold border-b border-[#DCE7EF] pb-1.5">
                DELIVERY &amp; ENGINEERING METHODOLOGY
              </div>
              <h2 className="text-xl font-semibold text-[#0773B4]">ALTA’s Engineering Approach</h2>
              <p className="alta-body-spec">{selectedSolution.approach}</p>
              <GovernanceText category={selectedSolution.governance} />
            </AltaBracketBox>
          </div>

          {/* Key Capabilities */}
          <div className="space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0773B4]">Key Capabilities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {selectedSolution.capabilities.map((cap) => (
                <div key={cap} className="p-4 bg-[#F4F9FC] border border-[#DCE7EF] rounded-lg flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0773B4] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-sm text-[#243746] font-medium">{cap}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Architecture Flow Illustration */}
          <div className="space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0773B4]">
              Reference Architecture Flow
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {selectedSolution.architectureSteps.map((step, i) => (
                <div key={step.stage} className="p-5 bg-[#064C78] text-white rounded-xl space-y-2">
                  <div className="font-mono-tabular text-xs text-[#91C85A]">Layer 0{i + 1}</div>
                  <div className="text-base font-semibold text-white">{step.stage}</div>
                  <p className="text-xs text-[#EAF5FB] leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Use Cases & Technology Ecosystem */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#0773B4]">Representative Use Cases</h2>
              <div className="space-y-4">
                {selectedSolution.useCases.map((uc) => (
                  <AltaBracketBox key={uc.title} variant="white" className="space-y-2">
                    <div className="alta-header-spec font-bold">{uc.sector}</div>
                    <h3 className="text-base font-semibold text-[#0773B4]">{uc.title}</h3>
                    <p className="alta-body-spec">{uc.description}</p>
                  </AltaBracketBox>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 bg-[#F4F9FC] border border-[#DCE7EF] rounded-xl space-y-4">
                <div className="alta-header-spec font-bold border-b border-[#DCE7EF] pb-1">
                  ECOSYSTEM PARTNERS
                </div>
                <h2 className="text-lg font-semibold text-[#0773B4]">Technology Ecosystem</h2>
                <div className="flex flex-wrap gap-2">
                  {selectedSolution.ecosystemVendors.map((v) => (
                    <span
                      key={v}
                      className="px-3 py-1.5 bg-white border border-[#DCE7EF] rounded text-xs font-semibold text-[#243746]"
                    >
                      {v}
                    </span>
                  ))}
                </div>
                <p className="alta-body-spec">
                  Vendor authorizations and certifications are confirmed per project scope.
                </p>
              </div>

              <AltaBracketBox variant="white" className="space-y-3">
                <div className="alta-header-spec font-bold border-b border-[#DCE7EF] pb-1">
                  INSTITUTIONAL VALUE
                </div>
                <h2 className="text-lg font-semibold text-[#0773B4]">Expected Business Outcomes</h2>
                <ul className="space-y-2 alta-body-spec">
                  {selectedSolution.expectedOutcomes.map((out) => (
                    <li key={out} className="flex items-start gap-2 text-left">
                      <Check className="w-4 h-4 text-[#0773B4] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </AltaBracketBox>
            </div>
          </div>

          {/* Implementation Methodology */}
          <div className="space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#0773B4]">5-Stage Implementation Methodology</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {selectedSolution.methodology.map((m, i) => (
                <div key={m.phase} className="p-5 bg-[#F4F9FC] border border-[#DCE7EF] rounded-xl space-y-2">
                  <div className="alta-header-spec font-bold">STAGE 0{i + 1}</div>
                  <div className="text-base font-semibold text-[#0773B4]">{m.phase}</div>
                  <p className="alta-body-spec">{m.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Related Industries & Solutions */}
          <div className="pt-6 border-t border-[#DCE7EF] grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-[#0773B4]">Related Industries</h3>
              <div className="flex flex-wrap gap-3">
                {relatedInds.map((ind) => (
                  <button
                    key={ind.slug}
                    type="button"
                    onClick={() => navigate(`/industries/${ind.slug}`)}
                    className="px-4 py-2 text-xs font-semibold text-[#0773B4] bg-[#F4F9FC] border border-[#DCE7EF] hover:bg-[#EAF5FB] rounded-md cursor-pointer"
                  >
                    {ind.title} →
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-[#0773B4]">Related Solutions</h3>
              <div className="flex flex-wrap gap-3">
                {relatedSols.map((rel) => (
                  <button
                    key={rel.slug}
                    type="button"
                    onClick={() => navigate(`/solutions/${rel.slug}`)}
                    className="px-4 py-2 text-xs font-semibold text-[#0773B4] bg-[#F4F9FC] border border-[#DCE7EF] hover:bg-[#EAF5FB] rounded-md cursor-pointer"
                  >
                    {rel.title} →
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Solutions Catalogue Landing Page
  return (
    <div className="bg-white">
      <AltaPageHero paddingClassName="py-14 lg:py-16">
        <div className="space-y-4">
          <p className="text-xs font-medium text-[#91C85A]">Solutions Catalogue · ALTA Computec PLC</p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white max-w-3xl">
            End-to-End Enterprise Technology Portfolio.
          </h1>
          <p className="text-base text-[#EAF5FB] max-w-3xl leading-relaxed">
            Eight core technology practices connecting resilient physical and digital foundations to governed data,
            banking innovation, and AI readiness.
          </p>
        </div>
      </AltaPageHero>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {solutions.map((sol) => (
            <AltaBracketBox
              key={sol.slug}
              variant="white"
              className="hover:border-[#0773B4] flex flex-col justify-between space-y-5 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 border-b border-[#DCE7EF] pb-2">
                  <GovernanceText category={sol.governance} />
                  <span className="alta-header-spec font-bold shrink-0">PRACTICE {sol.order}</span>
                </div>
                <h2 className="text-2xl font-semibold text-[#0773B4]">{sol.title}</h2>
                <p className="alta-body-spec">{sol.shortDescription}</p>
              </div>
              <div className="pt-4 border-t border-[#DCE7EF] flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => navigate(`/solutions/${sol.slug}`)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0773B4] hover:text-[#05649D] cursor-pointer"
                >
                  <span>View Architecture &amp; Scope</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => openLeadModal('Enterprise Solution Request', sol.title)}
                  className="text-xs font-semibold text-[#243746] hover:text-[#0773B4] cursor-pointer"
                >
                  Request Brief
                </button>
              </div>
            </AltaBracketBox>
          ))}
        </div>
      </section>
    </div>
  );
};
