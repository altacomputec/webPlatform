import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { ALTA_SEED_DATA } from '../data/altaSeed';
import type {
  AnalyticsEvent,
  CareerOpening,
  CompanyStat,
  IndustryItem,
  InsightArticle,
  LeadershipSlot,
  LeadType,
  MigrationInventoryItem,
  Milestone,
  PartnerItem,
  ProjectCaseStudy,
  SiteSettings,
  SolutionItem,
} from '../types/alta';

export interface PublicSiteData {
  settings: SiteSettings;
  stats: CompanyStat[];
  milestones: Milestone[];
  solutions: SolutionItem[];
  industries: IndustryItem[];
  partners: PartnerItem[];
  projects: ProjectCaseStudy[];
  articles: InsightArticle[];
  leadership: LeadershipSlot[];
  careers: CareerOpening[];
  migrationInventory: MigrationInventoryItem[];
}

interface LeadModalState {
  isOpen: boolean;
  defaultType: LeadType;
  defaultInterest: string;
}

interface SiteContextValue {
  currentPath: string;
  navigate: (path: string) => void;
  siteData: PublicSiteData;
  refreshSiteData: () => Promise<void>;
  trackEvent: (eventType: AnalyticsEvent['eventType'], label: string, pathOverride?: string) => void;
  leadModal: LeadModalState;
  openLeadModal: (defaultType?: LeadType, defaultInterest?: string) => void;
  closeLeadModal: () => void;
  askAiOpen: boolean;
  askAiSeedPrompt: string | null;
  openAskAi: (seedQuestion?: string) => void;
  closeAskAi: () => void;
  clearAskAiSeedPrompt: () => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

const INITIAL_PUBLIC_DATA: PublicSiteData = {
  settings: ALTA_SEED_DATA.settings,
  stats: ALTA_SEED_DATA.stats,
  milestones: ALTA_SEED_DATA.milestones,
  solutions: ALTA_SEED_DATA.solutions,
  industries: ALTA_SEED_DATA.industries,
  partners: ALTA_SEED_DATA.partners,
  projects: ALTA_SEED_DATA.projects,
  articles: ALTA_SEED_DATA.articles,
  leadership: ALTA_SEED_DATA.leadership,
  careers: ALTA_SEED_DATA.careers,
  migrationInventory: ALTA_SEED_DATA.migrationInventory,
};

function getPageTitle(path: string): string {
  if (path === '/') return 'ALTA Computec PLC — Enterprise Technology & AI Transformation';
  if (path.startsWith('/about')) return 'About ALTA Computec PLC — Legacy, Governance & Leadership';
  if (path.startsWith('/brand-system')) return 'Corporate Brand System & Design Guidelines — ALTA Computec PLC';
  if (path.startsWith('/solutions')) return 'Enterprise Solutions Catalogue — ALTA Computec PLC';
  if (path.startsWith('/industries')) return 'Industry Solutions — ALTA Computec PLC';
  if (path.startsWith('/ai-transformation')) return 'ALTA AI & Digital Transformation — Sovereign & Enterprise AI';
  if (path.startsWith('/partners')) return 'Technology Partners & Ecosystem — ALTA Computec PLC';
  if (path.startsWith('/projects')) return 'Projects & Case Studies — ALTA Computec PLC';
  if (path.startsWith('/insights')) return 'Insights, News & Thought Leadership — ALTA Computec PLC';
  if (path.startsWith('/gitex-2026')) return 'GITEX Dubai 2026 Partner Profile — ALTA Computec PLC';
  if (path.startsWith('/careers')) return 'Careers & Capability Development — ALTA Computec PLC';
  if (path.startsWith('/contact')) return 'Contact ALTA Computec PLC — Addis Ababa & GITEX Inquiries';
  if (path.startsWith('/admin')) return 'CMS & Executive Portal — ALTA Computec PLC';
  if (path.startsWith('/architecture')) return 'Platform Architecture & Governance — ALTA Computec PLC';
  if (path.startsWith('/privacy')) return 'Privacy Policy — ALTA Computec PLC';
  if (path.startsWith('/terms')) return 'Terms & Conditions — ALTA Computec PLC';
  return 'ALTA Computec PLC';
}

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return `${window.location.pathname || '/'}${window.location.search || ''}`;
  });
  const [siteData, setSiteData] = useState<PublicSiteData>(INITIAL_PUBLIC_DATA);
  const [leadModal, setLeadModal] = useState<LeadModalState>({
    isOpen: false,
    defaultType: 'General Inquiry',
    defaultInterest: '',
  });
  const [askAiOpen, setAskAiOpen] = useState(false);
  const [askAiSeedPrompt, setAskAiSeedPrompt] = useState<string | null>(null);

  const refreshSiteData = useCallback(async () => {
    try {
      const res = await fetch('/api/site-data');
      if (res.ok) {
        const json = (await res.json()) as PublicSiteData;
        setSiteData(json);
      }
    } catch {
      // Keep seed fallback if offline
    }
  }, []);

  useEffect(() => {
    void refreshSiteData();
  }, [refreshSiteData]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(`${window.location.pathname || '/'}${window.location.search || ''}`);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = getPageTitle(currentPath.split('?')[0]);
  }, [currentPath]);

  const trackEvent = useCallback(
    (eventType: AnalyticsEvent['eventType'], label: string, pathOverride?: string) => {
      void fetch('/api/analytics/event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventType,
          label,
          path: pathOverride ?? currentPath,
        }),
      }).catch(() => {});
    },
    [currentPath],
  );

  const navigate = useCallback(
    (targetPath: string) => {
      const normalized = targetPath.startsWith('/') ? targetPath : `/${targetPath}`;
      if (normalized !== currentPath) {
        window.history.pushState({}, '', normalized);
        setCurrentPath(normalized);
        trackEvent('page_view', getPageTitle(normalized), normalized);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentPath, trackEvent],
  );

  const openLeadModal = useCallback((defaultType: LeadType = 'General Inquiry', defaultInterest = '') => {
    setLeadModal({ isOpen: true, defaultType, defaultInterest });
  }, []);

  const closeLeadModal = useCallback(() => {
    setLeadModal((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const openAskAi = useCallback((seedQuestion?: string) => {
    if (seedQuestion) setAskAiSeedPrompt(seedQuestion);
    setAskAiOpen(true);
  }, []);

  const closeAskAi = useCallback(() => {
    setAskAiOpen(false);
  }, []);

  const clearAskAiSeedPrompt = useCallback(() => {
    setAskAiSeedPrompt(null);
  }, []);

  return (
    <SiteContext.Provider
      value={{
        currentPath,
        navigate,
        siteData,
        refreshSiteData,
        trackEvent,
        leadModal,
        openLeadModal,
        closeLeadModal,
        askAiOpen,
        askAiSeedPrompt,
        openAskAi,
        closeAskAi,
        clearAskAiSeedPrompt,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
};

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite must be used inside SiteProvider');
  }
  return ctx;
}
