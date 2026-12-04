import React, { useState } from 'react';
import { ArrowRight, Check, Search } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { AltaBracketBox, AltaPageHero, GovernanceText } from '../components/VisualFrame';

interface ProjectsInsightsPageProps {
  mode: 'projects' | 'insights';
  slug?: string;
}

export const ProjectsInsightsPage: React.FC<ProjectsInsightsPageProps> = ({ mode, slug }) => {
  const { siteData, navigate, openLeadModal, openAskAi, currentPath } = useSite();
  const [searchQuery, setSearchQuery] = useState('');
  const [industryFilter, setIndustryFilter] = useState('All');
  const [kindFilter, setKindFilter] = useState(() => {
    const query = currentPath.split('?')[1] || '';
    return new URLSearchParams(query).get('kind') || 'All';
  });

  React.useEffect(() => {
    const query = currentPath.split('?')[1] || '';
    const nextKind = new URLSearchParams(query).get('kind');
    setKindFilter(nextKind || 'All');
  }, [currentPath]);

  if (mode === 'projects') {
    const selectedProject = slug ? siteData.projects.find((p) => p.slug === slug) : undefined;

    if (selectedProject) {
      return (
        <div className="bg-white">
          <AltaPageHero paddingClassName="py-14 lg:py-16" maxWidthClassName="max-w-5xl">
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => navigate('/projects')}
                className="text-xs font-medium text-[#EAF5FB] hover:text-white cursor-pointer"
              >
                ← Back to Projects &amp; Case Studies
              </button>
              <div className="text-xs text-[#91C85A]">
                {selectedProject.industry} · {selectedProject.solutionCategory} · {selectedProject.year}
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white leading-tight">
                {selectedProject.title}
              </h1>
              <div className="[&_span]:text-[#EAF5FB]">
                <GovernanceText category={selectedProject.governance} context={selectedProject.projectType} />
              </div>
            </div>
          </AltaPageHero>

          <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <AltaBracketBox variant="white" className="bg-[#F4F9FC] space-y-2">
              <div className="alta-header-spec font-bold">CUSTOMER &amp; DISCLOSURE CONTEXT</div>
              <p className="alta-body-spec font-medium">{selectedProject.clientDisclosure}</p>
            </AltaBracketBox>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <AltaBracketBox variant="white" className="space-y-3">
                <div className="alta-header-spec font-bold border-b border-[#DCE7EF] pb-1">CHALLENGE DEFINITION</div>
                <h2 className="text-xl font-semibold text-[#0773B4]">Business Challenge</h2>
                <p className="alta-body-spec">{selectedProject.challenge}</p>
              </AltaBracketBox>
              <AltaBracketBox variant="white" className="space-y-3">
                <div className="alta-header-spec font-bold border-b border-[#DCE7EF] pb-1">ALTA DELIVERY SCOPE</div>
                <h2 className="text-xl font-semibold text-[#0773B4]">ALTA’s Role &amp; Contribution</h2>
                <p className="alta-body-spec">{selectedProject.altaRole}</p>
              </AltaBracketBox>
            </div>

            <AltaBracketBox variant="white" className="space-y-3">
              <div className="alta-header-spec font-bold border-b border-[#DCE7EF] pb-1">SYSTEM ARCHITECTURE</div>
              <h2 className="text-xl font-semibold text-[#0773B4]">Solution Architecture</h2>
              <p className="alta-body-spec">{selectedProject.architectureSummary}</p>
              <div className="pt-2 flex flex-wrap gap-2">
                {selectedProject.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 bg-[#F4F9FC] border border-[#DCE7EF] rounded text-xs font-medium text-[#243746]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </AltaBracketBox>

            <div className="space-y-4">
              <h2 className="font-display text-xl font-semibold text-[#0773B4]">Implementation Process</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedProject.processSteps.map((step, idx) => (
                  <div key={step} className="p-4 bg-[#F4F9FC] border border-[#DCE7EF] rounded-xl flex items-start gap-3">
                    <span className="font-mono-tabular text-xs font-semibold text-[#0773B4]">0{idx + 1}</span>
                    <span className="alta-body-spec text-left">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <AltaBracketBox variant="navy" className="space-y-2">
                <div className="alta-header-spec-light font-bold">MEASURABLE RESULT</div>
                <h2 className="text-lg font-semibold text-[#91C85A]">Verified Outcome</h2>
                <p className="alta-body-spec-light">{selectedProject.outcome}</p>
              </AltaBracketBox>
              <AltaBracketBox variant="white" className="bg-[#F4F9FC] space-y-2">
                <div className="alta-header-spec font-bold">ARCHITECTURAL TAKEAWAY</div>
                <h2 className="text-lg font-semibold text-[#0773B4]">Key Architectural Lesson</h2>
                <p className="alta-body-spec">{selectedProject.lessonsLearned}</p>
              </AltaBracketBox>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => openLeadModal('Enterprise Solution Request', selectedProject.solutionCategory)}
                className="px-6 py-3 text-sm font-semibold text-white bg-[#0773B4] hover:bg-[#05649D] rounded-md cursor-pointer"
              >
                Discuss a Similar Engagement
              </button>
            </div>
          </section>
        </div>
      );
    }

    const industriesList = ['All', ...Array.from(new Set(siteData.projects.map((p) => p.industry)))];
    const filteredProjects = siteData.projects.filter((p) => {
      const matchInd = industryFilter === 'All' || p.industry === industryFilter;
      const matchQ =
        !searchQuery.trim() ||
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.technologies.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchInd && matchQ;
    });

    return (
      <div className="bg-white">
        <AltaPageHero paddingClassName="py-14 lg:py-16">
          <div className="space-y-4">
            <p className="text-xs font-medium text-[#91C85A]">Projects &amp; Case Studies</p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white max-w-3xl">
              Verified Implementations, Training &amp; Reference Architectures.
            </h1>
            <p className="text-base text-[#EAF5FB] max-w-3xl">
              Documented engagements grounded strictly in published ALTA records and structured blueprints—without
              fabricated client quotes or unverified claims.
            </p>
          </div>
        </AltaPageHero>

        <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#F4F9FC] border border-[#DCE7EF] rounded-lg">
              {industriesList.map((ind) => (
                <button
                  key={ind}
                  type="button"
                  onClick={() => setIndustryFilter(ind)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                    industryFilter === ind
                      ? 'bg-[#0773B4] text-white'
                      : 'text-[#637586] hover:text-[#0773B4] hover:bg-white'
                  }`}
                >
                  {ind}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-64">
              <Search className="w-4 h-4 text-[#637586] absolute left-3 top-3" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search technologies or projects..."
                className="w-full pl-9 pr-3 py-2 text-sm border border-[#DCE7EF] rounded-md"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {filteredProjects.map((proj) => (
              <AltaBracketBox key={proj.id} variant="white" className="flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="alta-header-spec font-bold border-b border-[#DCE7EF] pb-1">
                    {proj.industry} · {proj.projectType} · {proj.year}
                  </div>
                  <h2 className="text-xl font-semibold text-[#0773B4]">{proj.title}</h2>
                  <p className="alta-body-spec">{proj.challenge}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-[#F4F9FC] border border-[#DCE7EF] rounded text-xs text-[#243746]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-[#DCE7EF] flex items-center justify-between">
                  <GovernanceText category={proj.governance} />
                  <button
                    type="button"
                    onClick={() => navigate(`/projects/${proj.slug}`)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0773B4] hover:text-[#05649D] cursor-pointer"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </AltaBracketBox>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // INSIGHTS & NEWS MODE
  const selectedArticle = slug ? siteData.articles.find((a) => a.slug === slug) : undefined;

  if (selectedArticle) {
    const otherArticles = siteData.articles.filter((a) => a.id !== selectedArticle.id).slice(0, 3);
    return (
      <div className="bg-white">
        <AltaPageHero paddingClassName="py-14 lg:py-16">
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => navigate('/insights')}
              className="text-xs font-medium text-[#EAF5FB] hover:text-white cursor-pointer"
            >
              ← Home / Insights &amp; News
            </button>
            <div className="text-xs font-medium text-[#91C85A]">
              {selectedArticle.kind} · {selectedArticle.topic} · {selectedArticle.publishedDate} ·{' '}
              {selectedArticle.readTime}
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight max-w-4xl">
              {selectedArticle.title}
            </h1>
            <div className="text-xs text-[#EAF5FB]">By {selectedArticle.author}</div>
          </div>
        </AltaPageHero>

        <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <article className="lg:col-span-8 space-y-6">
              <div className="alta-header-spec font-bold border-b-2 border-[#91C85A] pb-1.5">
                EXECUTIVE SUMMARY · {selectedArticle.kind.toUpperCase()}
              </div>
              <p className="alta-body-spec font-bold">{selectedArticle.summary}</p>
              <div className="h-px bg-[#DCE7EF]" />
              <div className="space-y-6">
                {selectedArticle.body.map((para, i) => (
                  <div key={i} id={`section-${i + 1}`} className="space-y-2 scroll-mt-24">
                    <h2 className="alta-header-spec font-bold border-b border-[#DCE7EF] pb-1 text-[#0773B4]">
                      0{i + 1}. KEY PERSPECTIVE
                    </h2>
                    <p className="alta-body-spec">{para}</p>
                  </div>
                ))}
              </div>
              <div className="pt-6 border-t border-[#DCE7EF] flex flex-wrap items-center justify-between gap-4">
                <GovernanceText category={selectedArticle.governance} />
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openAskAi(`Summarize ALTA Computec's perspective on "${selectedArticle.title}"`)}
                    className="px-4 py-2.5 text-sm font-semibold text-[#064C78] bg-[#91C85A] hover:bg-[#a1d26e] rounded-lg cursor-pointer"
                  >
                    Ask AI About This Article
                  </button>
                  <button
                    type="button"
                    onClick={() => openLeadModal('General Inquiry', selectedArticle.topic)}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0773B4] hover:bg-[#05649D] rounded-lg cursor-pointer"
                  >
                    Speak with the Practice Team
                  </button>
                </div>
              </div>
            </article>

            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              <div className="p-5 bg-[#F4F9FC] border border-[#DCE7EF] rounded-xl space-y-3">
                <div className="text-sm font-bold text-[#0773B4]">Search Insights</div>
                <div className="relative">
                  <Search className="w-4 h-4 text-[#637586] absolute left-3 top-2.5" aria-hidden="true" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter related articles..."
                    className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-[#DCE7EF] rounded-lg"
                  />
                </div>
              </div>

              <div className="p-5 bg-white border border-[#DCE7EF] rounded-xl space-y-3">
                <div className="text-sm font-bold text-[#0773B4]">Contents</div>
                <ul className="space-y-2 text-xs">
                  {selectedArticle.body.map((_, idx) => (
                    <li key={idx}>
                      <a
                        href={`#section-${idx + 1}`}
                        className="text-[#0773B4] hover:text-[#05649D] font-medium block py-0.5"
                      >
                        {idx + 1}. Section Overview &amp; Analysis
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 bg-[#F4F9FC] border border-[#DCE7EF] rounded-xl space-y-3">
                <div className="text-sm font-bold text-[#0773B4]">Recent Insights</div>
                <div className="space-y-3">
                  {otherArticles
                    .filter((a) => !searchQuery.trim() || a.title.toLowerCase().includes(searchQuery.toLowerCase()))
                    .map((art) => (
                      <button
                        key={art.id}
                        type="button"
                        onClick={() => navigate(`/insights/${art.slug}`)}
                        className="block w-full text-left p-3 bg-white border border-[#DCE7EF] hover:border-[#0773B4] rounded-lg transition-colors cursor-pointer"
                      >
                        <div className="text-[11px] text-[#0773B4] font-medium">{art.kind}</div>
                        <div className="text-xs font-bold text-[#0773B4] mt-0.5 line-clamp-2">{art.title}</div>
                      </button>
                    ))}
                </div>
              </div>
            </aside>
          </div>
        </section>
      </div>
    );
  }

  const kinds = ['All', 'News & Events', 'Thought Leadership', 'Cybersecurity Awareness', 'Training & Academy'];
  const filteredArticles = siteData.articles.filter((a) => kindFilter === 'All' || a.kind === kindFilter);

  return (
    <div className="bg-white">
      <AltaPageHero paddingClassName="py-14 lg:py-16">
        <div className="space-y-4">
          <p className="text-xs font-medium text-[#91C85A]">Insights, News &amp; Knowledge</p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white max-w-3xl">
            Company Updates, Enterprise AI Perspectives &amp; Cyber Resilience.
          </h1>
          <p className="text-base text-[#EAF5FB] max-w-3xl">
            Articles, GITEX announcements, and cybersecurity advisories managed through ALTA’s publishing workflow.
          </p>
        </div>
      </AltaPageHero>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#F4F9FC] border border-[#DCE7EF] rounded-lg w-fit">
          {kinds.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKindFilter(k)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                kindFilter === k ? 'bg-[#0773B4] text-white' : 'text-[#637586] hover:text-[#0773B4] hover:bg-white'
              }`}
            >
              {k}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredArticles.map((art) => (
            <AltaBracketBox key={art.id} variant="white" className="flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <div className="alta-header-spec font-bold border-b border-[#DCE7EF] pb-1">
                  {art.kind} · {art.publishedDate} · {art.readTime}
                </div>
                <h2 className="text-xl font-semibold text-[#0773B4] leading-snug">{art.title}</h2>
                <p className="alta-body-spec">{art.summary}</p>
              </div>
              <div className="pt-4 border-t border-[#DCE7EF] flex items-center justify-between">
                <GovernanceText category={art.governance} />
                <button
                  type="button"
                  onClick={() => navigate(`/insights/${art.slug}`)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0773B4] hover:text-[#05649D] cursor-pointer"
                >
                  <span>Read Full Article</span>
                  <Check className="w-3.5 h-3.5 opacity-0" aria-hidden="true" />
                </button>
              </div>
            </AltaBracketBox>
          ))}
        </div>
      </section>
    </div>
  );
};
