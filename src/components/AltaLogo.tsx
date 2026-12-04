import React from 'react';

interface AltaLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

/**
 * Authoritative ALTA Computec PLC logo lockup using the tightly framed official mark
 * (/assets/aistudio/alta_logo_dd4f4603.png). Never distorts proportions or recolors
 * the original brand mark; on dark enterprise navy surfaces, renders inside an
 * approved crisp white brand plate matching the official corporate profile.
 */
export const AltaLogo: React.FC<AltaLogoProps> = ({ variant = 'dark', compact = false, className = '' }) => {
  if (compact) {
    return (
      <img
        src="/assets/aistudio/alta_logo_dd4f4603.png"
        alt="ALTA Computec — The ICT solution center"
        className={`h-11 sm:h-12 w-auto object-contain shrink-0 select-none ${className}`}
      />
    );
  }

  if (variant === 'light') {
    return (
      <div className={`inline-block bg-white px-4 py-2.5 rounded-md border border-[#DCE7EF] shadow-xs ${className}`}>
        <img
          src="/assets/aistudio/alta_logo_dd4f4603.png"
          alt="ALTA Computec — The ICT solution center"
          className="h-14 sm:h-16 w-auto object-contain select-none"
        />
      </div>
    );
  }

  return (
    <img
      src="/assets/aistudio/alta_logo_dd4f4603.png"
      alt="ALTA Computec — The ICT solution center"
      className={`h-14 sm:h-16 w-auto object-contain select-none ${className}`}
    />
  );
};
