import React, { useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { AltaBracketBox, AltaPageHero, GovernanceText } from '../components/VisualFrame';

const CATEGORIES = [
  'All',
  'Infrastructure',
  'Cloud and Enterprise Software',
  'Networking',
  'Data and Analytics',
  'Cybersecurity',
  'Power and Data Center',
  'Financial Technology',
  'Workplace and Collaboration',
];

export const PartnersPage: React.FC = () => {
  const { siteData, openLeadModal, navigate } = useSite();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = siteData.partners.filter((p) => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      !searchTerm.trim() ||
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="bg-white">
      <AltaPageHero paddingClassName="py-14 lg:py-16">
        <div className="space-y-4">
          <p className="text-xs font-medium text-[#91C85A]">Technology Partners &amp; Vendor Ecosystem</p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white max-w-3xl">
            Global Technology Ecosystem Integrated for Ethiopian Delivery.
          </h1>
          <p className="text-base text-[#EAF5FB] max-w-3xl leading-relaxed">
            ALTA combines complementary technologies from global providers into integrated, supportable solutions with
            local engineering and lifecycle accountability.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => openLeadModal('Technology Partnership', 'Technology partnership')}
              className="px-5 py-2.5 text-sm font-semibold text-[#0773B4] bg-white hover:bg-[#EAF5FB] rounded-md cursor-pointer"
            >
              Explore Partnership Opportunities
            </button>
          </div>
        </div>
      </AltaPageHero>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Governance Disclaimer */}
        <div className="p-5 bg-[#F4F9FC] border border-[#DCE7EF] rounded-xl alta-body-spec">
          <strong>Vendor Ecosystem Governance Notice:</strong> Listed vendor names reflect ALTA Computec’s published
          ecosystem inventory across infrastructure, cloud, banking, security, and workplace technologies. Listing a
          manufacturer does not imply that every organization is currently an active authorized reseller across all
          product lines; authorization levels, certifications, and geographic rights are confirmed directly with ALTA and
          each vendor per engagement.
        </div>

        {/* Search & Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#F4F9FC] border border-[#DCE7EF] rounded-lg">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#0773B4] text-white'
                    : 'text-[#637586] hover:text-[#0773B4] hover:bg-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-64 shrink-0">
            <Search className="w-4 h-4 text-[#637586] absolute left-3 top-3" aria-hidden="true" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter vendors..."
              aria-label="Filter technology vendors"
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#DCE7EF] rounded-md"
            />
          </div>
        </div>

        {/* Partner Grid */}
        {filtered.length === 0 ? (
          <div className="p-10 text-center border border-[#DCE7EF] rounded-xl text-sm text-[#637586]">
            No vendors match your current filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((partner) => (
              <AltaBracketBox
                key={partner.id}
                variant="white"
                className="flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="alta-header-spec font-bold border-b border-[#DCE7EF] pb-1">
                    {partner.category}
                  </div>
                  <div className="flex items-start justify-between gap-2 pt-1">
                    <h2 className="text-lg font-bold text-[#0773B4]">{partner.name}</h2>
                    <a
                      href={partner.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#0773B4] hover:text-[#05649D]"
                      aria-label={`Visit ${partner.name} external website`}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                  <div className="text-xs font-semibold text-[#0773B4]">{partner.relationshipStatus}</div>
                  <p className="alta-body-spec">{partner.description}</p>
                </div>

                <div className="pt-4 border-t border-[#DCE7EF] space-y-2">
                  <GovernanceText category={partner.governance} />
                  <div className="flex flex-wrap gap-2 pt-1">
                    {partner.relatedSolutions.map((solSlug) => (
                      <button
                        key={solSlug}
                        type="button"
                        onClick={() => navigate(`/solutions/${solSlug}`)}
                        className="text-xs text-[#0773B4] hover:underline cursor-pointer"
                      >
                        {solSlug.replace(/-/g, ' ')}
                      </button>
                    ))}
                  </div>
                </div>
              </AltaBracketBox>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
