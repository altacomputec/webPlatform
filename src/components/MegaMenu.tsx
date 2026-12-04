import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import type {
  MegaMenuCardItem,
  MegaMenuPromoPanel,
  MegaMenuSection,
} from '../data/megaMenuData';

interface MegaMenuCardProps {
  card: MegaMenuCardItem;
  onActivate: (card: MegaMenuCardItem) => void;
  compact?: boolean;
}

export const MegaMenuCard: React.FC<MegaMenuCardProps> = ({
  card,
  onActivate,
  compact = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onActivate(card)}
      className={`group text-left w-full rounded-xl bg-white border border-[#DCE7EF] hover:border-[#0773B4] focus-visible:border-[#0773B4] transition-all duration-200 overflow-hidden flex flex-col cursor-pointer shadow-[0_1px_2px_rgba(6,76,120,0.04)] hover:shadow-[0_10px_24px_rgba(7,115,180,0.12)] ${
        compact ? 'min-h-[44px]' : ''
      }`}
    >
      <div className="relative w-full aspect-[16/10] bg-[#064C78] overflow-hidden">
        {!imgFailed ? (
          <img
            src={card.image}
            alt={card.alt}
            width={640}
            height={384}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#064C78] via-[#0773B4] to-[#05649D] flex items-end p-3">
            <span className="text-xs font-semibold text-white">{card.title}</span>
          </div>
        )}
        <div
          className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#0773B4] to-[#91C85A] origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-300 ease-out"
          aria-hidden="true"
        />
      </div>

      <div className={compact ? 'p-3 space-y-1 flex-1' : 'p-3.5 space-y-1 flex-1'}>
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[13.5px] font-semibold text-[#0773B4] group-hover:text-[#05649D] transition-colors leading-snug">
            {card.title}
          </h3>
          <ArrowRight
            className="w-3.5 h-3.5 text-[#0773B4] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0"
            aria-hidden="true"
          />
        </div>
        <p className="text-[12px] text-[#637586] leading-relaxed line-clamp-2">{card.description}</p>
      </div>
    </button>
  );
};

interface FeaturedPromoCardProps {
  promo: MegaMenuPromoPanel;
  onActivate: (promo: MegaMenuPromoPanel) => void;
}

const FeaturedPromoCard: React.FC<FeaturedPromoCardProps> = ({ promo, onActivate }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="h-full rounded-xl bg-[#064C78] text-white border border-[#0773B4]/40 overflow-hidden flex flex-col justify-between">
      <div className="space-y-3">
        <div className="relative w-full aspect-[16/10] bg-[#0773B4] overflow-hidden">
          {!imgFailed ? (
            <img
              src={promo.image}
              alt={promo.alt}
              width={640}
              height={384}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#064C78] to-[#0773B4]" />
          )}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#064C78] via-[#064C78]/30 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-2.5 left-4 right-4 text-[11px] font-semibold text-[#91C85A]">
            {promo.eyebrow}
          </div>
        </div>

        <div className="px-4 space-y-1.5">
          <h3 className="font-display text-lg font-semibold text-white leading-snug">{promo.headline}</h3>
          <p className="text-xs text-[#EAF5FB]/90 leading-relaxed">{promo.description}</p>
        </div>
      </div>

      <div className="p-4 pt-3">
        <button
          type="button"
          onClick={() => onActivate(promo)}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#064C78] bg-[#91C85A] hover:bg-[#82b94c] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
        >
          <span>{promo.ctaLabel}</span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

interface DesktopMegaMenuProps {
  section: MegaMenuSection;
  onCardActivate: (card: MegaMenuCardItem) => void;
  onPromoActivate: (promo: MegaMenuPromoPanel) => void;
  onNavigateLanding: (path: string) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export const DesktopMegaMenu: React.FC<DesktopMegaMenuProps> = ({
  section,
  onCardActivate,
  onPromoActivate,
  onNavigateLanding,
  onMouseEnter,
  onMouseLeave,
}) => {
  const isDense = section.cards.length > 6;

  return (
    <div
      id={`mega-menu-panel-${section.id}`}
      role="region"
      aria-label={`${section.label} menu`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="hidden lg:block absolute left-0 right-0 top-[72px] bg-white border-b border-[#DCE7EF] shadow-[0_24px_48px_rgba(6,76,120,0.14)] alta-mega-menu-enter z-50 max-h-[calc(100vh-80px)] overflow-y-auto"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#DCE7EF]">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-base font-bold text-[#0773B4]">{section.label}</span>
            <span className="text-xs text-[#637586]">{section.sectionSummary}</span>
          </div>
          <button
            type="button"
            onClick={() => onNavigateLanding(section.landingPath)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0773B4] hover:text-[#05649D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Explore {section.label}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-12 gap-6 items-stretch">
          <div
            className={`col-span-9 grid gap-4 ${
              isDense ? 'grid-cols-3 xl:grid-cols-4' : 'grid-cols-3'
            }`}
          >
            {section.cards.map((card) => (
              <MegaMenuCard key={card.id} card={card} onActivate={onCardActivate} />
            ))}
          </div>

          <div className="col-span-3">
            <FeaturedPromoCard promo={section.promo} onActivate={onPromoActivate} />
          </div>
        </div>
      </div>
    </div>
  );
};

interface MobileMegaAccordionProps {
  sections: MegaMenuSection[];
  expandedId: string | null;
  onToggleSection: (id: string) => void;
  onCardActivate: (card: MegaMenuCardItem) => void;
  onPromoActivate: (promo: MegaMenuPromoPanel) => void;
  onNavigateLanding: (path: string) => void;
}

export const MobileMegaAccordion: React.FC<MobileMegaAccordionProps> = ({
  sections,
  expandedId,
  onToggleSection,
  onCardActivate,
  onPromoActivate,
  onNavigateLanding,
}) => {
  return (
    <div className="lg:hidden border-t border-[#DCE7EF] bg-[#F4F9FC] max-h-[calc(100vh-72px)] overflow-y-auto">
      <div className="px-4 py-3 divide-y divide-[#DCE7EF]">
        {sections.map((section) => {
          const isExpanded = expandedId === section.id;
          return (
            <div key={section.id} className="py-1">
              <button
                type="button"
                aria-expanded={isExpanded}
                aria-controls={`mobile-accordion-${section.id}`}
                onClick={() => onToggleSection(section.id)}
                className="w-full min-h-[48px] px-2 py-3 flex items-center justify-between text-left text-sm font-semibold text-[#0773B4] hover:text-[#05649D] transition-colors cursor-pointer"
              >
                <span>{section.label}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#0773B4] transition-transform duration-200 ${
                    isExpanded ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isExpanded && (
                <div id={`mobile-accordion-${section.id}`} className="pb-4 pt-1 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {section.cards.map((card) => (
                      <MegaMenuCard
                        key={card.id}
                        card={card}
                        onActivate={onCardActivate}
                        compact
                      />
                    ))}
                  </div>
                  <FeaturedPromoCard promo={section.promo} onActivate={onPromoActivate} />
                </div>
              )}
            </div>
          );
        })}

        <div className="py-1">
          <a
            href="/insights"
            onClick={(e) => {
              e.preventDefault();
              onNavigateLanding('/insights');
            }}
            className="w-full min-h-[48px] px-2 py-3 flex items-center justify-between text-left text-sm font-semibold text-[#0773B4] hover:text-[#05649D] transition-colors"
          >
            <span>Insights &amp; News</span>
            <ArrowRight className="w-4 h-4 text-[#0773B4]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};
