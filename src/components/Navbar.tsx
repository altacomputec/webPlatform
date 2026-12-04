import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import {
  MEGA_MENU_SECTIONS,
  type MegaMenuCardItem,
  type MegaMenuPromoPanel,
} from '../data/megaMenuData';
import { AltaLogo } from './AltaLogo';
import { DesktopMegaMenu, MobileMegaAccordion } from './MegaMenu';

export const Navbar: React.FC = () => {
  const { currentPath, navigate, openLeadModal, openAskAi } = useSite();
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>('about');

  const headerRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenuId(null);
      closeTimerRef.current = null;
    }, 160);
  }, [clearCloseTimer]);

  const handleOpenMenu = useCallback(
    (id: string) => {
      clearCloseTimer();
      setOpenMenuId(id);
    },
    [clearCloseTimer],
  );

  useEffect(() => {
    return () => clearCloseTimer();
  }, [clearCloseTimer]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (openMenuId) {
          const trigger = triggerRefs.current[openMenuId];
          setOpenMenuId(null);
          trigger?.focus();
        }
        if (mobileOpen) {
          setMobileOpen(false);
        }
      }
    };

    const onPointerDownOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDownOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDownOutside);
    };
  }, [openMenuId, mobileOpen]);

  const handleNav = useCallback(
    (path: string) => {
      clearCloseTimer();
      setOpenMenuId(null);
      setMobileOpen(false);

      if (path.includes('#')) {
        const [basePath, hash] = path.split('#');
        navigate(basePath || '/');
        window.setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 90);
        return;
      }

      navigate(path);
    },
    [clearCloseTimer, navigate],
  );

  const handleCardActivate = useCallback(
    (card: MegaMenuCardItem) => {
      clearCloseTimer();
      setOpenMenuId(null);
      setMobileOpen(false);

      if (card.action === 'ask-ai') {
        openAskAi(card.seedQuestion);
        return;
      }
      if (card.action === 'lead-modal') {
        openLeadModal(card.leadType ?? 'Enterprise Solution Request', card.leadInterest ?? card.title);
        return;
      }
      handleNav(card.path);
    },
    [clearCloseTimer, handleNav, openAskAi, openLeadModal],
  );

  const handlePromoActivate = useCallback(
    (promo: MegaMenuPromoPanel) => {
      clearCloseTimer();
      setOpenMenuId(null);
      setMobileOpen(false);

      if (promo.ctaAction === 'ask-ai') {
        openAskAi(promo.seedQuestion);
        return;
      }
      if (promo.ctaAction === 'lead-modal') {
        openLeadModal(promo.leadType ?? 'Enterprise Solution Request', promo.leadInterest ?? promo.headline);
        return;
      }
      if (promo.ctaPath) {
        handleNav(promo.ctaPath);
      }
    },
    [clearCloseTimer, handleNav, openAskAi, openLeadModal],
  );

  const activeSection = openMenuId
    ? MEGA_MENU_SECTIONS.find((s) => s.id === openMenuId) ?? null
    : null;

  const baseCurrentPath = currentPath.split('?')[0];

  const isSectionActive = (sectionId: string, landingPath: string): boolean => {
    if (sectionId === 'about') {
      return (
        baseCurrentPath === '/about' ||
        baseCurrentPath === '/brand-system' ||
        baseCurrentPath === '/partners' ||
        baseCurrentPath === '/contact'
      );
    }
    if (sectionId === 'solutions') {
      return (
        baseCurrentPath === '/solutions' ||
        (baseCurrentPath.startsWith('/solutions/') &&
          !baseCurrentPath.includes('consultancy-advisory') &&
          !baseCurrentPath.includes('technical-support-managed-services'))
      );
    }
    if (sectionId === 'ai') {
      return baseCurrentPath.startsWith('/ai-transformation');
    }
    if (sectionId === 'industries') {
      return baseCurrentPath === '/industries' || baseCurrentPath.startsWith('/industries/');
    }
    if (sectionId === 'services') {
      return (
        baseCurrentPath.includes('consultancy-advisory') ||
        baseCurrentPath.includes('technical-support-managed-services') ||
        baseCurrentPath === '/careers'
      );
    }
    if (sectionId === 'resources') {
      return (
        baseCurrentPath.startsWith('/projects') ||
        baseCurrentPath.startsWith('/gitex-2026')
      );
    }
    return baseCurrentPath === landingPath;
  };

  const isInsightsActive =
    baseCurrentPath === '/insights' || baseCurrentPath.startsWith('/insights/');

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#DCE7EF]"
      onMouseLeave={scheduleClose}
      onMouseEnter={clearCloseTimer}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-6">
        {/* Official ALTA Computec logo lockup */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="whitespace-nowrap shrink-0 focus-visible:rounded"
          aria-label="ALTA Computec PLC Home"
        >
          <AltaLogo variant="dark" compact />
        </a>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-3.5 xl:gap-5" aria-label="Main navigation">
          {MEGA_MENU_SECTIONS.map((section) => {
            const isOpen = openMenuId === section.id;
            const isActive = isSectionActive(section.id, section.landingPath);
            return (
              <div
                key={section.id}
                className="relative"
                onMouseEnter={() => handleOpenMenu(section.id)}
              >
                <button
                  ref={(el) => {
                    triggerRefs.current[section.id] = el;
                  }}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`mega-menu-panel-${section.id}`}
                  aria-haspopup="true"
                  onClick={() => setOpenMenuId((prev) => (prev === section.id ? null : section.id))}
                  onFocus={() => clearCloseTimer()}
                  className={`inline-flex items-center gap-1 py-2 text-[13px] xl:text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors duration-150 cursor-pointer ${
                    isOpen || isActive
                      ? 'text-[#0773B4] border-[#0773B4]'
                      : 'text-[#243746] border-transparent hover:text-[#0773B4] hover:border-[#91C85A]'
                  }`}
                >
                  <span>{section.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#0773B4]' : 'opacity-65'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            );
          })}

          <a
            href="/insights"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/insights');
            }}
            onMouseEnter={() => {
              clearCloseTimer();
              setOpenMenuId(null);
            }}
            className={`inline-flex items-center py-2 text-[13px] xl:text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors duration-150 ${
              isInsightsActive
                ? 'text-[#0773B4] border-[#0773B4]'
                : 'text-[#243746] border-transparent hover:text-[#0773B4] hover:border-[#91C85A]'
            }`}
          >
            Insights &amp; News
          </a>
        </nav>

        {/* Mobile Menu Trigger (only shown below lg) */}
        <div className="flex items-center lg:hidden shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center p-2.5 text-[#0773B4] rounded-md border border-[#DCE7EF] hover:bg-[#EAF5FB] cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Image-Based Mega Menu Panel */}
      {activeSection && (
        <DesktopMegaMenu
          section={activeSection}
          onCardActivate={handleCardActivate}
          onPromoActivate={handlePromoActivate}
          onNavigateLanding={handleNav}
          onMouseEnter={clearCloseTimer}
          onMouseLeave={scheduleClose}
        />
      )}

      {/* Mobile Expandable Accordion Navigation with Image Cards */}
      {mobileOpen && (
        <MobileMegaAccordion
          sections={MEGA_MENU_SECTIONS}
          expandedId={mobileExpandedId}
          onToggleSection={(id) => setMobileExpandedId((prev) => (prev === id ? null : id))}
          onCardActivate={handleCardActivate}
          onPromoActivate={handlePromoActivate}
          onNavigateLanding={handleNav}
        />
      )}
    </header>
  );
};
