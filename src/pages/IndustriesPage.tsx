import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { AltaBracketBox, AltaPageHero, GovernanceText } from '../components/VisualFrame';

interface IndustriesPageProps {
  slug?: string;
}

export const IndustriesPage: React.FC<IndustriesPageProps> = ({ slug }) => {
  const { siteData, navigate, openLeadModal } = useSite();
  const { industries } = siteData;

  const selected = slug ? industries.find((i) => i.slug === slug) : undefined;

  if (slug && !selected) {
    return (
      <div className="bg-white">
        <AltaPageHero paddingClassName="py-14 lg:py-16" maxWidthClassName="max-w-4xl">
          <div className="space-y-4">
            <p className="text-xs font-medium text-[#91C85A]">Industries Served · Priority Markets</p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white">Industry Sector Not Found</h1>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => navigate('/industries')}
                className="px-5 py-2.5 text-sm font-semibold text-[#0773B4] bg-white hover:bg-[#EAF5FB] rounded-md cursor-pointer"
              >
                View All Industries
              </button>
            </div>
          </div>
        </AltaPageHero>
      </div>
    );
  }

  if (selected) {
    return (
      <div className="bg-white">
        <AltaPageHero paddingClassName="py-14 lg:py-16">
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => navigate('/industries')}
              className="text-xs font-medium text-[#EAF5FB] hover:text-white cursor-pointer"
            >
              ← All Industries
            </button>
            <div className="text-xs font-medium text-[#91C85A]">Sector Playbook · Ethiopia &amp; Regional Markets</div>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white max-w-3xl">{selected.title}</h1>
            <p className="text-base sm:text-lg text-[#EAF5FB] max-w-3xl leading-relaxed">{selected.summary}</p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() =>
                  openLeadModal(
                    selected.slug === 'banking-financial-services' ? 'Banking Consultation' : 'Enterprise Solution Request',
                    selected.title,
                  )
                }
                className="px-5 py-2.5 text-sm font-semibold text-[#0773B4] bg-white hover:bg-[#EAF5FB] rounded-md cursor-pointer"
              >
                Schedule Sector Consultation
              </button>
            </div>
          </div>
        </AltaPageHero>

        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AltaBracketBox variant="white" className="bg-[#F4F9FC] space-y-4">
              <div className="alta-header-spec font-bold border-b border-[#DCE7EF] pb-1">SECTOR CHALLENGE PROFILE</div>
              <h2 className="text-xl font-semibold text-[#0773B4]">Sector Challenges</h2>
              <ul className="space-y-3 alta-body-spec">
                {selected.challenges.map((ch) => (
                  <li key={ch} className="flex items-start gap-2.5 text-left">
                    <span className="text-[#0773B4] font-bold">·</span>
                    <span>{ch}</span>
                  </li>
                ))}
              </ul>
            </AltaBracketBox>

            <AltaBracketBox variant="white" className="space-y-4">
              <div className="alta-header-spec font-bold border-b border-[#DCE7EF] pb-1">ALTA SOLUTION PORTFOLIO</div>
              <h2 className="text-xl font-semibold text-[#0773B4]">Recommended ALTA Capabilities</h2>
              <ul className="space-y-3 alta-body-spec">
                {selected.solutions.map((sol) => (
                  <li key={sol} className="flex items-start gap-2.5 text-left">
                    <Check className="w-4 h-4 text-[#0773B4] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{sol}</span>
                  </li>
                ))}
              </ul>
            </AltaBracketBox>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#0773B4]">Priority Operational Use Cases</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {selected.useCases.map((uc, idx) => (
                <AltaBracketBox key={uc} variant="white" className="bg-[#F4F9FC] space-y-2">
                  <div className="alta-header-spec font-bold">USE CASE 0{idx + 1}</div>
                  <p className="alta-body-spec pt-1">{uc}</p>
                </AltaBracketBox>
              ))}
            </div>
          </div>

          <AltaBracketBox variant="navy" className="space-y-2">
            <div className="alta-header-spec-light font-bold">GOVERNANCE &amp; ARCHITECTURE PRINCIPLE</div>
            <p className="alta-body-spec-light pt-1">{selected.architectureNote}</p>
            {selected.governanceNotice && (
              <p className="text-xs text-[#EAF5FB]/90 pt-1">{selected.governanceNotice}</p>
            )}
            <div className="pt-2">
              <GovernanceText category={selected.governance} />
            </div>
          </AltaBracketBox>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <AltaPageHero paddingClassName="py-14 lg:py-16">
        <div className="space-y-4">
          <p className="text-xs font-medium text-[#91C85A]">Industries Served · Priority Markets</p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white max-w-3xl">
            Where Proven Foundations Meet Sector Transformation.
          </h1>
          <p className="text-base text-[#EAF5FB] max-w-3xl leading-relaxed">
            Tailored infrastructure, data platforms, banking technology, and responsible AI roadmaps across Ethiopia’s
            key institutions.
          </p>
        </div>
      </AltaPageHero>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind, idx) => (
            <AltaBracketBox
              key={ind.slug}
              variant="white"
              className="hover:border-[#0773B4] flex flex-col justify-between space-y-5 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 border-b border-[#DCE7EF] pb-1.5">
                  <GovernanceText category={ind.governance} />
                  <span className="alta-header-spec font-bold shrink-0">SECTOR 0{idx + 1}</span>
                </div>
                <h2 className="text-xl font-semibold text-[#0773B4]">{ind.title}</h2>
                <p className="alta-body-spec">{ind.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => navigate(`/industries/${ind.slug}`)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0773B4] hover:text-[#05649D] cursor-pointer"
              >
                <span>Explore Sector Playbook</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </AltaBracketBox>
          ))}
        </div>
      </section>
    </div>
  );
};
