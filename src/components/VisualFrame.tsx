import React, { useState } from 'react';
import { Server } from 'lucide-react';
import type { GovernanceCategory } from '../types/alta';

interface VisualFrameProps {
  src: string;
  alt: string;
  titleFallback: string;
  className?: string;
}

export const VisualFrame: React.FC<VisualFrameProps> = ({ src, alt, titleFallback, className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`bg-gradient-to-br from-[#064C78] via-[#0773B4] to-[#05649D] flex flex-col items-center justify-center p-6 text-white ${className}`}
      >
        <Server className="w-8 h-8 text-[#91C85A] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-[#EAF5FB] text-center">{titleFallback}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export const GovernanceText: React.FC<{ category: GovernanceCategory; context?: string }> = ({
  category,
  context,
}) => {
  const label =
    category === 'A'
      ? 'Category A · Publicly Documented'
      : category === 'B'
        ? 'Category B · Confirmation Required'
        : 'Category C · Strategic Direction 2027–2030';

  return (
    <span className="text-xs font-medium text-[#637586]">
      {label}
      {context ? ` · ${context}` : ''}
    </span>
  );
};

/**
 * Signature corporate brochure corner-bracket frame motif (top-left and bottom-right L brackets)
 * updated to ALTA's corporate palette.
 */
interface AltaBracketBoxProps {
  children: React.ReactNode;
  variant?: 'white' | 'blue' | 'green' | 'navy';
  className?: string;
}

export const AltaBracketBox: React.FC<AltaBracketBoxProps> = ({
  children,
  variant = 'white',
  className = '',
}) => {
  const surfaceClasses =
    variant === 'blue'
      ? 'bg-[#0773B4] text-white'
      : variant === 'green'
        ? 'bg-[#91C85A] text-[#064C78]'
        : variant === 'navy'
          ? 'bg-[#064C78] text-white'
          : 'bg-white text-[#243746] border border-[#DCE7EF]';

  const bracketColor =
    variant === 'white'
      ? 'border-[#0773B4]'
      : variant === 'green'
        ? 'border-[#064C78]'
        : 'border-white';

  return (
    <div className={`relative p-6 sm:p-7 rounded-xl transition-colors duration-150 ${surfaceClasses} ${className}`}>
      <span
        className={`pointer-events-none absolute top-3 left-3 w-7 h-7 border-t-[3px] border-l-[3px] ${bracketColor}`}
        aria-hidden="true"
      />
      <span
        className={`pointer-events-none absolute bottom-3 right-3 w-7 h-7 border-b-[3px] border-r-[3px] ${bracketColor}`}
        aria-hidden="true"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
};

/**
 * Geometric chevron motif inspired directly by the crossbar-free 'Λ' lettering
 * and green square accent dot in the official ALTA Computec logo.
 */
export const AltaGeometricMotif: React.FC<{ className?: string; tone?: 'light' | 'brand' }> = ({
  className = '',
  tone = 'brand',
}) => (
  <svg
    viewBox="0 0 240 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M24 140L78 24L132 140"
      stroke={tone === 'light' ? '#FFFFFF' : '#0773B4'}
      strokeWidth="2.5"
      strokeOpacity={tone === 'light' ? '0.28' : '0.45'}
    />
    <path
      d="M78 140L132 24L186 140"
      stroke={tone === 'light' ? '#EAF5FB' : '#0773B4'}
      strokeWidth="1.5"
      strokeOpacity={tone === 'light' ? '0.18' : '0.25'}
    />
    <path d="M126 140L174 36L222 140" stroke="#91C85A" strokeWidth="2" strokeOpacity="0.65" />
    <rect x="128" y="64" width="10" height="10" fill="#91C85A" />
  </svg>
);

interface AltaPageHeroProps {
  children: React.ReactNode;
  paddingClassName?: string;
  maxWidthClassName?: string;
  className?: string;
}

/**
 * Unified corporate page heading backdrop matching the landing page's
 * layered corporate blue gradient, grid overlay, dot-matrix corner,
 * faceted architectural wireframes, geometric chevron motif, and green anchor bars.
 */
export const AltaPageHero: React.FC<AltaPageHeroProps> = ({
  children,
  paddingClassName = 'py-14 lg:py-16',
  maxWidthClassName = 'max-w-7xl',
  className = '',
}) => (
  <section className={`relative alta-hero-surface text-white overflow-hidden ${className}`}>
    <div className="pointer-events-none absolute inset-0 alta-dark-grid opacity-70" aria-hidden="true" />
    <div
      className="pointer-events-none absolute bottom-0 right-0 w-96 h-64 alta-dot-matrix opacity-55"
      aria-hidden="true"
    />
    <div
      className="pointer-events-none hidden md:block absolute -top-16 -left-16 w-72 h-72 rounded-2xl border border-white/15 rotate-12"
      aria-hidden="true"
    />
    <div
      className="pointer-events-none hidden md:block absolute top-10 right-6 w-56 h-56 rounded-2xl border border-white/15"
      aria-hidden="true"
    />

    <div className="h-1 w-full flex relative z-10" aria-hidden="true">
      <div className="w-2/3 bg-[#05649D]" />
      <div className="w-1/3 bg-[#91C85A]" />
    </div>

    <AltaGeometricMotif
      tone="light"
      className="hidden lg:block absolute left-6 bottom-6 w-72 h-44 opacity-30 pointer-events-none"
    />

    <div className={`relative z-10 ${maxWidthClassName} mx-auto px-4 sm:px-6 lg:px-8 ${paddingClassName}`}>
      {children}
    </div>

    <div className="h-1.5 w-full bg-[#91C85A] relative z-10" aria-hidden="true" />
  </section>
);

