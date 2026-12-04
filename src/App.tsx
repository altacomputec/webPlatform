import React from 'react';
import { AskAiWidget } from './components/AskAiWidget';
import { Footer } from './components/Footer';
import { LeadModal } from './components/LeadModal';
import { Navbar } from './components/Navbar';
import { PartnersMarquee } from './components/PartnersMarquee';
import { SiteProvider, useSite } from './context/SiteContext';
import { AboutPage } from './pages/AboutPage';
import { AdminCmsPage } from './pages/AdminCmsPage';
import { AiTransformationPage } from './pages/AiTransformationPage';
import { BrandSystemPage } from './pages/BrandSystemPage';
import { ArchitecturePage, CareersPage, ContactPage, LegalPage } from './pages/CareersContactPages';
import { GitexPage } from './pages/GitexPage';
import { HomePage } from './pages/HomePage';
import { IndustriesPage } from './pages/IndustriesPage';
import { PartnersPage } from './pages/PartnersPage';
import { ProjectsInsightsPage } from './pages/ProjectsInsightsPage';
import { SolutionsPage } from './pages/SolutionsPage';

const RouteViewport: React.FC = () => {
  const { currentPath } = useSite();
  const [pathWithoutQuery] = currentPath.split('?');
  const path = pathWithoutQuery.replace(/\/+$/, '') || '/';

  if (path === '/') return <HomePage />;
  if (path === '/about') return <AboutPage />;
  if (path === '/brand-system') return <BrandSystemPage />;
  if (path === '/solutions') return <SolutionsPage />;
  if (path.startsWith('/solutions/')) return <SolutionsPage slug={path.replace('/solutions/', '')} />;
  if (path === '/industries') return <IndustriesPage />;
  if (path.startsWith('/industries/')) return <IndustriesPage slug={path.replace('/industries/', '')} />;
  if (path === '/ai-transformation') return <AiTransformationPage />;
  if (path === '/partners') return <PartnersPage />;
  if (path === '/projects') return <ProjectsInsightsPage mode="projects" />;
  if (path.startsWith('/projects/')) return <ProjectsInsightsPage mode="projects" slug={path.replace('/projects/', '')} />;
  if (path === '/insights') return <ProjectsInsightsPage mode="insights" />;
  if (path.startsWith('/insights/')) return <ProjectsInsightsPage mode="insights" slug={path.replace('/insights/', '')} />;
  if (path === '/gitex-2026') return <GitexPage />;
  if (path === '/careers') return <CareersPage />;
  if (path === '/contact') return <ContactPage />;
  if (path === '/admin') return <AdminCmsPage />;
  if (path === '/architecture') return <ArchitecturePage />;
  if (path === '/privacy') return <LegalPage docType="privacy" />;
  if (path === '/terms') return <LegalPage docType="terms" />;

  return <HomePage />;
};

export default function App() {
  return (
    <SiteProvider>
      <div className="min-h-screen flex flex-col bg-white text-[#243746]">
        <Navbar />
        <main className="flex-1">
          <RouteViewport />
        </main>
        <PartnersMarquee />
        <Footer />
        <LeadModal />
        <AskAiWidget />
      </div>
    </SiteProvider>
  );
}
