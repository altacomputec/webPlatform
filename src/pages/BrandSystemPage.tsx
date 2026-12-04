import React, { useState } from 'react';
import { Check, Copy, Download, Eye, Layers, Palette, ShieldCheck, Type } from 'lucide-react';
import { AltaLogo } from '../components/AltaLogo';
import { AltaGeometricMotif, AltaPageHero } from '../components/VisualFrame';

interface ColorToken {
  name: string;
  role: string;
  hex: string;
  rgb: string;
  cmyk: string;
  textOnSwatch: string;
  wcagNote: string;
}

const BRAND_COLORS: ColorToken[] = [
  {
    name: 'Primary Blue',
    role: 'Official corporate blue extracted from the ALTA logo—primary headings, buttons, links & brand anchors',
    hex: '#0773B4',
    rgb: '7, 115, 180',
    cmyk: '96, 36, 0, 29',
    textOnSwatch: '#FFFFFF',
    wcagNote: 'White text on #0773B4 achieves 4.98:1 (WCAG 2.2 AA pass)',
  },
  {
    name: 'Primary Blue Hover',
    role: 'Interactive hover state for primary actions, tabs, and focused corporate CTAs',
    hex: '#05649D',
    rgb: '5, 100, 157',
    cmyk: '97, 36, 0, 38',
    textOnSwatch: '#FFFFFF',
    wcagNote: 'White text on #05649D achieves 6.23:1 (WCAG 2.2 AA pass)',
  },
  {
    name: 'Deep Blue',
    role: 'Footer, dark hero gradient anchors, executive panels & AI maturity dashboards',
    hex: '#064C78',
    rgb: '6, 76, 120',
    cmyk: '95, 37, 0, 53',
    textOnSwatch: '#FFFFFF',
    wcagNote: 'White text on #064C78 achieves 9.04:1 (WCAG AAA pass)',
  },
  {
    name: 'Corporate Green',
    role: 'Complementary accent for AI initiatives, progress bars, highlights & selective CTAs',
    hex: '#91C85A',
    rgb: '145, 200, 90',
    cmyk: '28, 0, 55, 22',
    textOnSwatch: '#064C78',
    wcagNote: 'Deep Blue (#064C78) text on #91C85A achieves 4.78:1 (WCAG 2.2 AA pass)',
  },
  {
    name: 'Light Blue',
    role: 'Soft hover backgrounds, tinted badges, and dark-surface body contrast',
    hex: '#EAF5FB',
    rgb: '234, 245, 251',
    cmyk: '7, 2, 0, 2',
    textOnSwatch: '#0773B4',
    wcagNote: 'Primary Blue (#0773B4) text on #EAF5FB achieves 4.55:1 (WCAG AA pass)',
  },
  {
    name: 'Pale Blue',
    role: 'Clean alternating page bands, form containers, and card inset backgrounds',
    hex: '#F4F9FC',
    rgb: '244, 249, 252',
    cmyk: '3, 1, 0, 1',
    textOnSwatch: '#243746',
    wcagNote: 'Primary Text (#243746) on #F4F9FC achieves 11.42:1 (WCAG AAA pass)',
  },
  {
    name: 'Border Blue-Grey',
    role: 'Hairline structural card borders, table rules, and subtle section dividers',
    hex: '#DCE7EF',
    rgb: '220, 231, 239',
    cmyk: '8, 3, 0, 6',
    textOnSwatch: '#243746',
    wcagNote: 'Primary Text (#243746) on #DCE7EF achieves 9.75:1 (WCAG AAA pass)',
  },
  {
    name: 'Primary Text',
    role: 'High-readability dark slate body typography across all enterprise pages',
    hex: '#243746',
    rgb: '36, 55, 70',
    cmyk: '49, 21, 0, 73',
    textOnSwatch: '#FFFFFF',
    wcagNote: 'Primary Text (#243746) on White achieves 12.01:1 (WCAG AAA pass)',
  },
  {
    name: 'Secondary Text',
    role: 'Supporting captions, footnotes, metadata, and helper copy',
    hex: '#637586',
    rgb: '99, 117, 134',
    cmyk: '26, 13, 0, 47',
    textOnSwatch: '#FFFFFF',
    wcagNote: 'Secondary Text (#637586) on White achieves 4.65:1 (WCAG AA pass)',
  },
];

type CollateralTab =
  | 'business-card'
  | 'email-signature'
  | 'presentation'
  | 'brochure'
  | 'gitex-display'
  | 'social-media'
  | 'letterhead-cert';

export const BrandSystemPage: React.FC = () => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [logoTestWidth, setLogoTestWidth] = useState<number>(160);
  const [logoBgMode, setLogoBgMode] = useState<'white' | 'pale-blue' | 'primary-blue' | 'deep-blue'>('white');
  const [collateralTab, setCollateralTab] = useState<CollateralTab>('business-card');

  const [personName, setPersonName] = useState('Abebe Kebede');
  const [personTitle, setPersonTitle] = useState('Enterprise Solutions Architect');
  const [personEmail, setPersonEmail] = useState('a.kebede@altacomputec.com');
  const [personPhone, setPersonPhone] = useState('+251 115 531874');
  const [copiedSig, setCopiedSig] = useState(false);

  const copyText = (text: string, key: string) => {
    void navigator.clipboard?.writeText(text);
    setCopiedHex(key);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  const downloadSvgFile = (filename: string, svgContent: string) => {
    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadMotifSvg = () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="400" viewBox="0 0 800 400" fill="none">
  <rect width="800" height="400" fill="#064C78"/>
  <path d="M60 350L190 70L320 350" stroke="#0773B4" stroke-width="4" stroke-opacity="0.75"/>
  <path d="M190 350L320 70L450 350" stroke="#EAF5FB" stroke-width="2.5" stroke-opacity="0.35"/>
  <path d="M310 350L440 70L570 350" stroke="#91C85A" stroke-width="3" stroke-opacity="0.75"/>
  <rect x="315" y="160" width="18" height="18" fill="#91C85A"/>
  <path d="M510 350L620 110L730 350" stroke="#EAF5FB" stroke-width="2" stroke-opacity="0.28"/>
</svg>`;
    downloadSvgFile('ALTA_Computec_Geometric_Motif.svg', svg);
  };

  const handleDownloadBusinessCardSvg = () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1050" height="600" viewBox="0 0 1050 600">
  <rect width="1050" height="600" fill="#064C78"/>
  <rect x="0" y="0" width="700" height="8" fill="#0773B4"/>
  <rect x="700" y="0" width="350" height="8" fill="#91C85A"/>
  <path d="M720 600L870 220L1020 600" stroke="#EAF5FB" stroke-opacity="0.25" stroke-width="4" fill="none"/>
  <rect x="862" y="340" width="16" height="16" fill="#91C85A"/>
  <text x="72" y="130" fill="#FFFFFF" font-family="Arial, Helvetica, sans-serif" font-size="38" font-weight="700">${personName}</text>
  <text x="72" y="172" fill="#91C85A" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="600">${personTitle}</text>
  <text x="72" y="212" fill="#EAF5FB" font-family="Arial, Helvetica, sans-serif" font-size="18">ALTA Computec PLC · The ICT solution center</text>
  <text x="72" y="420" fill="#FFFFFF" font-family="IBM Plex Mono, monospace" font-size="20">${personEmail}</text>
  <text x="72" y="456" fill="#FFFFFF" font-family="IBM Plex Mono, monospace" font-size="20">${personPhone}</text>
  <text x="72" y="504" fill="#EAF5FB" font-family="Arial, Helvetica, sans-serif" font-size="18">ALTA Building, Chad Street, Mexico Square · Addis Ababa, Ethiopia</text>
  <text x="72" y="538" fill="#91C85A" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="700">altacomputec.com</text>
</svg>`;
    downloadSvgFile('ALTA_Business_Card_Back.svg', svg);
  };

  const handleCopyEmailSignature = () => {
    const htmlSig = `<table cellpadding="0" cellspacing="0" style="font-family: Arial, sans-serif; color: #243746; border-left: 3px solid #0773B4; padding-left: 14px;">
  <tr>
    <td style="font-size: 15px; font-weight: 700; color: #0773B4;">${personName}</td>
  </tr>
  <tr>
    <td style="font-size: 12px; font-weight: 600; color: #05649D; padding-bottom: 6px;">${personTitle} · ALTA Computec PLC</td>
  </tr>
  <tr>
    <td style="font-size: 11px; color: #243746;">ALTA Building, Chad Street, Mexico Square · P.O. Box 12301, Addis Ababa, Ethiopia</td>
  </tr>
  <tr>
    <td style="font-size: 11px; color: #243746; padding-top: 4px;">${personPhone} · <a href="mailto:${personEmail}" style="color: #0773B4;">${personEmail}</a> · <a href="https://altacomputec.com" style="color: #0773B4;">altacomputec.com</a></td>
  </tr>
  <tr>
    <td style="font-size: 10px; color: #637586; padding-top: 6px;">The ICT solution center · Trusted Technology. Intelligent Transformation.</td>
  </tr>
</table>`;
    void navigator.clipboard?.writeText(htmlSig);
    setCopiedSig(true);
    setTimeout(() => setCopiedSig(false), 2500);
  };

  return (
    <div className="bg-white">
      {/* Hero */}
      <AltaPageHero paddingClassName="py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-5">
            <p className="text-xs font-semibold text-[#91C85A]">
              Corporate Brand Evolution &amp; Digital Design System
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
              Preserve the Legacy. Elevate the Identity. Build the Future.
            </h1>
            <p className="text-base sm:text-lg text-[#EAF5FB] leading-relaxed max-w-3xl">
              Authoritative brand guidelines, logo preservation standards, HEX/RGB/CMYK color specifications,
              typographic rules, and editable corporate collateral engineered from the official ALTA Computec PLC mark.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="p-6 bg-white rounded-xl border border-[#DCE7EF] space-y-2 shadow-lg">
              <img
                src="/assets/aistudio/alta_logo_dd4f4603.png"
                alt="Official ALTA Computec PLC Logo"
                className="w-56 h-auto object-contain mx-auto"
              />
              <div className="text-[11px] text-center text-[#243746] pt-2 border-t border-[#DCE7EF]">
                Authoritative Source Mark · Preserved Original Colors
              </div>
            </div>
          </div>
        </div>
      </AltaPageHero>

      {/* 01. Logo Analysis, Size Harness & Placement QC */}
      <section className="py-16 border-b border-[#DCE7EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0773B4]">
                <Eye className="w-4 h-4" aria-hidden="true" />
                <span>01. Logo Analysis &amp; Preservation Rules</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0773B4]">
                Anatomy of the Authoritative Mark
              </h2>
              <ul className="space-y-3 text-sm text-[#243746] leading-relaxed">
                <li>
                  <strong>Geometric ALTA Wordmark (#0773B4):</strong> Distinct crossbar-free chevron{' '}
                  <span className="font-mono-tabular">Λ</span> letters paired with sharp right-angle{' '}
                  <span className="font-mono-tabular">L</span> and <span className="font-mono-tabular">T</span> forms.
                </li>
                <li>
                  <strong>Corporate Green Anchor Dot (#91C85A):</strong> Precision square dot nestled inside the
                  L-T negative space—serving as the seed for ALTA’s data-point and network graphic motif.
                </li>
                <li>
                  <strong>Wide-Tracked COMPUTEC (#91C85A):</strong> Preserves the corporate engineering heritage;
                  never stripped or replaced by an unrelated standalone “ALTA AI” mark.
                </li>
                <li>
                  <strong>Tagline Lockup (#0773B4):</strong> “The ICT solution center” anchors institutional trust
                  alongside contemporary positioning “Trusted Technology. Intelligent Transformation.”
                </li>
              </ul>
              <div className="p-4 bg-[#F4F9FC] border border-[#DCE7EF] rounded-lg text-xs text-[#243746]">
                Production notice: Request an original vector master (SVG/EPS/AI) from corporate records prior to
                large-format offset or exhibition printing.
              </div>
            </div>

            {/* Interactive Logo Scaling & Background QC Tester */}
            <div className="lg:col-span-7 p-6 bg-[#F4F9FC] border border-[#DCE7EF] rounded-xl space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="text-base font-bold text-[#0773B4]">Interactive Scale &amp; Contrast Harness</h3>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'white', label: 'White' },
                    { id: 'pale-blue', label: 'Pale Blue' },
                    { id: 'primary-blue', label: 'Primary Blue' },
                    { id: 'deep-blue', label: 'Deep Blue' },
                  ].map((bg) => (
                    <button
                      key={bg.id}
                      type="button"
                      onClick={() => setLogoBgMode(bg.id as typeof logoBgMode)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                        logoBgMode === bg.id
                          ? 'bg-[#0773B4] text-white'
                          : 'bg-white text-[#243746] border border-[#DCE7EF]'
                      }`}
                    >
                      {bg.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4">
                <label htmlFor="logo-size-range" className="text-xs font-semibold text-[#243746] whitespace-nowrap">
                  Test Width: <span className="font-mono-tabular">{logoTestWidth}px</span>
                </label>
                <input
                  id="logo-size-range"
                  type="range"
                  min={80}
                  max={280}
                  step={10}
                  value={logoTestWidth}
                  onChange={(e) => setLogoTestWidth(Number(e.target.value))}
                  className="w-full accent-[#0773B4] cursor-pointer"
                />
              </div>

              <div
                className={`h-52 rounded-lg border border-[#DCE7EF] flex items-center justify-center p-8 transition-colors ${
                  logoBgMode === 'white'
                    ? 'bg-white'
                    : logoBgMode === 'pale-blue'
                      ? 'bg-[#F4F9FC]'
                      : logoBgMode === 'primary-blue'
                        ? 'bg-[#0773B4]'
                        : 'bg-[#064C78]'
                }`}
              >
                {logoBgMode === 'primary-blue' || logoBgMode === 'deep-blue' ? (
                  <div className="bg-white px-5 py-3 rounded-md border border-[#DCE7EF] shadow-sm">
                    <img
                      src="/assets/aistudio/alta_logo_dd4f4603.png"
                      alt="ALTA Logo dark-background placement test"
                      style={{ width: `${logoTestWidth}px` }}
                      className="h-auto object-contain"
                    />
                  </div>
                ) : (
                  <img
                    src="/assets/aistudio/alta_logo_dd4f4603.png"
                    alt="ALTA Logo light-background placement test"
                    style={{ width: `${logoTestWidth}px` }}
                    className="h-auto object-contain"
                  />
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 bg-white border border-[#DCE7EF] rounded-md space-y-1.5">
                  <div className="font-semibold text-[#0773B4]">Approved Usage</div>
                  <p className="text-[#637586]">
                    Maintain minimum clear space equal to the height of the green square accent around all four sides.
                    Use the white brand plate on dark Blue (#0773B4 / #064C78) surfaces.
                  </p>
                </div>
                <div className="p-4 bg-white border border-[#DCE7EF] rounded-md space-y-1.5">
                  <div className="font-semibold text-red-700">Strict Prohibitions</div>
                  <p className="text-[#637586]">
                    Never stretch, rotate, recolor COMPUTEC, drop the tagline in formal print, or tile the mark as a
                    low-opacity background pattern.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02. Official Color System (HEX, RGB, CMYK & WCAG) */}
      <section className="py-16 bg-[#F4F9FC] border-b border-[#DCE7EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0773B4]">
              <Palette className="w-4 h-4" aria-hidden="true" />
              <span>02. Official Corporate Color System</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-[#0773B4]">
              HEX, RGB, CMYK &amp; WCAG 2.2 AA Verification
            </h2>
            <p className="text-sm text-[#243746]">
              Primary Blue (#0773B4) extracted directly from the ALTA Computec logo anchors corporate headings,
              navigation, and CTAs; Deep Blue (#064C78) grounds dark bands and footers; Corporate Green (#91C85A)
              complements selectively.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BRAND_COLORS.map((c) => (
              <div key={c.hex} className="bg-white border border-[#DCE7EF] rounded-xl overflow-hidden">
                <div
                  className="h-28 p-5 flex items-end justify-between"
                  style={{ backgroundColor: c.hex, color: c.textOnSwatch }}
                >
                  <span className="text-lg font-bold">{c.name}</span>
                  <button
                    type="button"
                    onClick={() => copyText(c.hex, c.hex)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-mono-tabular bg-black/15 hover:bg-black/25 cursor-pointer"
                  >
                    {copiedHex === c.hex ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{c.hex}</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="p-5 space-y-2.5 text-xs">
                  <p className="text-[#243746] font-medium leading-relaxed">{c.role}</p>
                  <div className="pt-2 border-t border-[#DCE7EF] space-y-1 font-mono-tabular text-[#637586]">
                    <div>HEX: {c.hex}</div>
                    <div>RGB: {c.rgb}</div>
                    <div>CMYK: {c.cmyk}</div>
                  </div>
                  <div className="pt-1 text-[11px] text-[#0773B4] font-medium">{c.wcagNote}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03. Brand Architecture, Typography & Geometric Motif */}
      <section className="py-16 border-b border-[#DCE7EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0773B4]">
              <Type className="w-4 h-4" aria-hidden="true" />
              <span>03. Brand Architecture &amp; Typography</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-[#0773B4]">
              Master Brand &amp; ALTA AI Cohesive Hierarchy
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-[#F4F9FC] border border-[#DCE7EF] rounded-xl space-y-2">
                <div className="text-xs font-semibold text-[#0773B4]">Master Brand</div>
                <h3 className="text-lg font-bold text-[#0773B4]">ALTA COMPUTEC PLC</h3>
                <p className="text-xs text-[#243746] leading-relaxed">
                  Established ICT, banking technology, enterprise infrastructure, Oracle Database, and SLA managed
                  services since 1994.
                </p>
              </div>
              <div className="p-5 bg-[#064C78] text-white rounded-xl space-y-2">
                <div className="text-xs font-semibold text-[#91C85A]">Specialized Capability</div>
                <h3 className="text-lg font-bold text-white">ALTA AI</h3>
                <p className="text-xs text-[#EAF5FB] leading-relaxed">
                  Shares ALTA’s typography, Primary Blue foundation, and Corporate Green accents—never appearing as an
                  unrelated consumer chatbot startup.
                </p>
              </div>
            </div>

            <div className="p-6 bg-white border border-[#DCE7EF] rounded-xl space-y-5">
              <div className="alta-header-spec font-bold border-b border-[#DCE7EF] pb-2">
                OFFICIAL EDITORIAL &amp; DOCUMENT TEXT SPECIFICATION
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-4 bg-[#F4F9FC] border border-[#DCE7EF] rounded space-y-2">
                  <div className="text-xs font-bold text-[#0773B4]">1. Header Specification</div>
                  <div className="text-xs text-[#243746] space-y-0.5 font-mono-tabular">
                    <div>Font: Arial</div>
                    <div>Size: 10 pt · Line spacing: 13.5 pt</div>
                    <div>Align: Right · Color: Primary Blue (#0773B4)</div>
                  </div>
                  <div className="pt-2 border-t border-[#DCE7EF]">
                    <div className="alta-header-spec font-bold">
                      THE LEGACY · SINCE 1994 — ENTERPRISE SOLUTIONS
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-[#F4F9FC] border border-[#DCE7EF] rounded space-y-2">
                  <div className="text-xs font-bold text-[#0773B4]">2. Body Text Specification</div>
                  <div className="text-xs text-[#243746] space-y-0.5 font-mono-tabular">
                    <div>Font: Arial</div>
                    <div>Size: 10 pt · Line spacing: 13.5 pt</div>
                    <div>Align: Fully justify · Color: Primary Text (#243746)</div>
                  </div>
                  <div className="pt-2 border-t border-[#DCE7EF]">
                    <p className="alta-body-spec">
                      ALTA Computec PLC delivers enterprise systems integration, banking infrastructure, and sovereign AI readiness across Ethiopia with disciplined engineering.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-[#DCE7EF] flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-[#637586]">Tabular KPI Numerals · IBM Plex Mono</div>
                <div className="font-mono-tabular text-sm font-bold text-[#0773B4]">
                  1994 · 1,350 Projects · 470+ Clients · 130+ Professionals
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0773B4]">
              <Layers className="w-4 h-4" aria-hidden="true" />
              <span>04. Graphic Motif System</span>
            </div>
            <div className="p-6 bg-[#064C78] text-white rounded-xl space-y-5">
              <h3 className="text-lg font-bold text-white">The ALTA Chevron &amp; Node Motif</h3>
              <p className="text-xs text-[#EAF5FB] leading-relaxed">
                Derived directly from the crossbar-free <span className="font-mono-tabular">Λ</span> in ALTA and the
                green square L-T anchor dot, this geometric motif unifies slides, brochures, exhibition walls, and web
                headers.
              </p>
              <div className="p-4 bg-[#0773B4]/35 border border-white/25 rounded-lg">
                <AltaGeometricMotif tone="light" className="w-full h-36" />
              </div>
              <button
                type="button"
                onClick={handleDownloadMotifSvg}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#064C78] bg-[#91C85A] hover:bg-[#a1d26e] rounded-md cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Source Motif (SVG)</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 05. Editable Brand Application & Collateral Studio */}
      <section className="py-16 bg-[#F4F9FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0773B4]">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>05. Brand Application &amp; Editable Corporate Collateral</span>
              </div>
              <h2 className="font-display text-3xl font-bold text-[#0773B4]">
                Live Quality Control &amp; Template Gallery
              </h2>
              <p className="text-sm text-[#243746]">
                Inspect and customize ALTA Computec’s corporate collateral across digital, print, and GITEX Dubai 2026
                touchpoints.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1.5 bg-white border border-[#DCE7EF] rounded-lg">
            {[
              { id: 'business-card', label: 'Business Cards' },
              { id: 'email-signature', label: 'Email Signature' },
              { id: 'presentation', label: 'Presentation Deck' },
              { id: 'brochure', label: 'Profile & AI Brochure' },
              { id: 'gitex-display', label: 'GITEX Exhibition Display' },
              { id: 'social-media', label: 'Social Media Templates' },
              { id: 'letterhead-cert', label: 'Letterhead & Certificate' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setCollateralTab(t.id as CollateralTab)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  collateralTab === t.id ? 'bg-[#0773B4] text-white' : 'text-[#243746] hover:bg-[#F4F9FC]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {collateralTab === 'business-card' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 bg-white border border-[#DCE7EF] rounded-xl p-6 space-y-4">
                <h3 className="text-base font-bold text-[#0773B4]">Customize Card Details</h3>
                <div className="space-y-3">
                  <input
                    type="text"
                    value={personName}
                    onChange={(e) => setPersonName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full px-3 py-2 text-sm border border-[#DCE7EF] rounded"
                  />
                  <input
                    type="text"
                    value={personTitle}
                    onChange={(e) => setPersonTitle(e.target.value)}
                    placeholder="Role Title"
                    className="w-full px-3 py-2 text-sm border border-[#DCE7EF] rounded"
                  />
                  <input
                    type="email"
                    value={personEmail}
                    onChange={(e) => setPersonEmail(e.target.value)}
                    placeholder="Email"
                    className="w-full px-3 py-2 text-sm border border-[#DCE7EF] rounded"
                  />
                  <input
                    type="text"
                    value={personPhone}
                    onChange={(e) => setPersonPhone(e.target.value)}
                    placeholder="Telephone"
                    className="w-full px-3 py-2 text-sm border border-[#DCE7EF] rounded"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleDownloadBusinessCardSvg}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-white bg-[#0773B4] hover:bg-[#05649D] rounded-md cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Export Print-Ready SVG</span>
                </button>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="aspect-[1.75/1] bg-white border border-[#DCE7EF] rounded-xl p-7 flex flex-col justify-between shadow-sm">
                  <div className="h-1 w-24 bg-[#0773B4]" />
                  <div className="flex justify-center">
                    <img
                      src="/assets/aistudio/alta_logo_dd4f4603.png"
                      alt="ALTA Logo Front"
                      className="h-20 w-auto object-contain"
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[#243746]">
                    <span>altacomputec.com</span>
                    <span className="text-[#0773B4] font-semibold">Addis Ababa, Ethiopia</span>
                  </div>
                </div>

                <div className="aspect-[1.75/1] bg-[#064C78] text-white rounded-xl p-7 flex flex-col justify-between relative overflow-hidden shadow-sm">
                  <div className="absolute top-0 left-0 right-0 h-1 flex">
                    <div className="w-2/3 bg-[#0773B4]" />
                    <div className="w-1/3 bg-[#91C85A]" />
                  </div>
                  <AltaGeometricMotif tone="light" className="absolute -right-8 -bottom-6 w-44 h-32 opacity-60" />
                  <div>
                    <div className="text-lg font-bold text-white">{personName}</div>
                    <div className="text-xs font-semibold text-[#91C85A] mt-0.5">{personTitle}</div>
                    <div className="text-[11px] text-[#EAF5FB] mt-1">ALTA Computec PLC</div>
                  </div>
                  <div className="text-[11px] font-mono-tabular space-y-0.5 text-[#EAF5FB] relative z-10">
                    <div>{personEmail}</div>
                    <div>{personPhone}</div>
                    <div className="font-sans text-[10px] text-[#EAF5FB]/80 pt-1">
                      ALTA Building, Chad Street, Mexico Square · Addis Ababa
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {collateralTab === 'email-signature' && (
            <div className="bg-white border border-[#DCE7EF] rounded-xl p-7 space-y-6 max-w-3xl">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-base font-bold text-[#0773B4]">Corporate HTML Email Signature</h3>
                <button
                  type="button"
                  onClick={handleCopyEmailSignature}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0773B4] hover:bg-[#05649D] rounded-md cursor-pointer"
                >
                  {copiedSig ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedSig ? 'Copied HTML Signature' : 'Copy HTML Signature'}</span>
                </button>
              </div>
              <div className="p-6 bg-[#F4F9FC] border border-[#DCE7EF] rounded-lg">
                <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                  <AltaLogo variant="dark" />
                  <div className="space-y-1">
                    <div className="text-base font-bold text-[#0773B4]">{personName}</div>
                    <div className="text-xs font-semibold text-[#05649D]">
                      {personTitle} · ALTA Computec PLC
                    </div>
                    <div className="text-xs text-[#243746]">
                      ALTA Building, Chad Street, Mexico Square · P.O. Box 12301, Addis Ababa, Ethiopia
                    </div>
                    <div className="text-xs font-mono-tabular text-[#243746]">
                      {personPhone} · {personEmail} · altacomputec.com
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {collateralTab === 'presentation' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="aspect-video alta-hero-surface text-white rounded-xl p-8 flex flex-col justify-between relative overflow-hidden border border-white/25">
                <AltaGeometricMotif tone="light" className="absolute right-0 bottom-0 w-64 h-44 opacity-60" />
                <div className="flex items-center justify-between">
                  <AltaLogo variant="light" />
                  <span className="text-xs text-[#91C85A] font-semibold">GITEX Dubai 2026</span>
                </div>
                <div className="space-y-2 max-w-md relative z-10">
                  <h3 className="font-display text-2xl font-bold text-white">
                    From Technology Foundations to Intelligent Transformation.
                  </h3>
                  <p className="text-xs text-[#EAF5FB]">
                    Enterprise ICT, Banking Technology &amp; Sovereign AI Capability Briefing
                  </p>
                </div>
                <div className="text-[11px] text-[#EAF5FB]/80">ALTA Computec PLC · Slide Master 01</div>
              </div>

              <div className="aspect-video bg-white rounded-xl p-8 flex flex-col justify-between border border-[#DCE7EF]">
                <div className="flex items-center justify-between pb-3 border-b border-[#DCE7EF]">
                  <span className="text-xs font-bold text-[#0773B4]">ALTA AI · Four Wings, One Data Foundation</span>
                  <img src="/assets/aistudio/alta_logo_dd4f4603.png" alt="ALTA" className="h-6 w-auto" />
                </div>
                <div className="grid grid-cols-2 gap-3 my-auto">
                  {['Oracle AI for Finance', 'Dell Sovereign AI', 'Enterprise RAG & Agents', 'ALTA AI Academy'].map(
                    (w, i) => (
                      <div key={w} className="p-3 bg-[#F4F9FC] border border-[#DCE7EF] rounded">
                        <div className="font-mono-tabular text-[11px] text-[#0773B4]">0{i + 1}</div>
                        <div className="text-xs font-bold text-[#0773B4] mt-0.5">{w}</div>
                      </div>
                    ),
                  )}
                </div>
                <div className="p-2.5 bg-[#064C78] text-white rounded text-[11px] text-center">
                  Underneath all four: 90-Day Data Readiness Sprint &amp; Governance
                </div>
              </div>
            </div>
          )}

          {collateralTab === 'brochure' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-[#DCE7EF] rounded-xl p-8 flex flex-col justify-between min-h-[380px]">
                <div className="flex items-start justify-between border-b-4 border-[#91C85A] pb-4">
                  <AltaLogo variant="dark" compact />
                  <div className="alta-header-spec font-bold">
                    CORPORATE PROFILE 2026
                    <br />
                    THE ICT SOLUTION CENTER
                  </div>
                </div>
                <div className="relative my-6 p-6 bg-[#0773B4] text-white rounded-lg">
                  <span className="pointer-events-none absolute top-2.5 left-2.5 w-6 h-6 border-t-[3px] border-l-[3px] border-white" />
                  <span className="pointer-events-none absolute bottom-2.5 right-2.5 w-6 h-6 border-b-[3px] border-r-[3px] border-white" />
                  <div className="alta-header-spec-light font-bold mb-2">WHO WE ARE · SINCE 1994</div>
                  <p className="alta-body-spec-light">
                    Three decades of Ethiopian enterprise systems integration and 1,350 delivered projects extending from resilient infrastructure into governed data platforms and sovereign AI.
                  </p>
                </div>
                <div className="pt-3 border-t border-[#DCE7EF] flex justify-between text-xs text-[#243746] font-semibold">
                  <span>Addis Ababa, Ethiopia</span>
                  <span>altacomputec.com</span>
                </div>
              </div>

              <div className="bg-[#91C85A] text-[#064C78] border border-[#DCE7EF] rounded-xl p-8 flex flex-col justify-between min-h-[380px]">
                <div className="flex items-start justify-between border-b-2 border-[#064C78] pb-4">
                  <span className="text-xs font-bold text-[#064C78]">AFTER-SALES &amp; ALTA AI</span>
                  <div className="alta-header-spec font-bold text-[#064C78]">
                    UNPARALLELED SUPPORT
                    <br />
                    CAPABILITY, NOT DEPENDENCY
                  </div>
                </div>
                <div className="relative my-6 p-6 bg-white rounded-lg">
                  <span className="pointer-events-none absolute top-2.5 left-2.5 w-6 h-6 border-t-[3px] border-l-[3px] border-[#0773B4]" />
                  <span className="pointer-events-none absolute bottom-2.5 right-2.5 w-6 h-6 border-b-[3px] border-r-[3px] border-[#0773B4]" />
                  <div className="alta-header-spec font-bold mb-2">FOUR WINGS · ONE FOUNDATION</div>
                  <p className="alta-body-spec">
                    Customer-controlled Dell AI Factory compute, Oracle financial AI for 10+ banks, private enterprise RAG assistants, and local ALTA AI Academy certification built atop the 90-Day Data Readiness Sprint.
                  </p>
                </div>
                <div className="pt-3 border-t border-[#064C78]/30 flex justify-between text-xs text-[#064C78] font-semibold">
                  <span>Category C · Strategic Portfolio</span>
                  <span>ALTA Computec PLC</span>
                </div>
              </div>
            </div>
          )}

          {collateralTab === 'gitex-display' && (
            <div className="alta-hero-surface text-white rounded-xl p-8 lg:p-12 border border-white/20 border-b-4 border-b-[#91C85A] relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 flex">
                <div className="w-2/3 bg-[#05649D]" />
                <div className="w-1/3 bg-[#91C85A]" />
              </div>
              <AltaGeometricMotif tone="light" className="absolute right-6 bottom-6 w-80 h-56 opacity-50" />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                <div className="lg:col-span-8 space-y-4">
                  <AltaLogo variant="light" />
                  <div className="text-xs font-semibold text-[#91C85A] pt-2">GITEX DUBAI 2026 PARTNER PROFILE</div>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                    A legacy of trust. <span className="text-[#91C85A]">A bold future in AI.</span>
                  </h3>
                  <p className="text-sm text-[#EAF5FB] max-w-2xl">
                    Partnering with global OEMs and financial technology leaders to deliver enterprise infrastructure,
                    banking modernization, and sovereign AI across Ethiopia.
                  </p>
                </div>
                <div className="lg:col-span-4 p-5 bg-[#064C78]/85 border border-white/25 rounded-lg space-y-2 text-xs">
                  <div className="font-mono-tabular text-[#91C85A] font-semibold">1994 · Established</div>
                  <div className="font-mono-tabular">1,350 Projects · 470+ Clients</div>
                  <div className="font-mono-tabular">10+ Commercial Banks Served</div>
                  <div className="pt-2 text-[#EAF5FB]">altacomputec.com/gitex-2026</div>
                </div>
              </div>
            </div>
          )}

          {collateralTab === 'social-media' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="aspect-square max-w-md alta-hero-surface text-white rounded-xl p-8 flex flex-col justify-between relative overflow-hidden">
                <AltaGeometricMotif tone="light" className="absolute right-0 bottom-0 w-56 h-40 opacity-60" />
                <AltaLogo variant="light" />
                <div className="space-y-3 relative z-10">
                  <span className="text-xs font-semibold text-[#91C85A]">LinkedIn Square (1080×1080)</span>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Data Before Models: Launching the 90-Day Data Readiness Sprint.
                  </h3>
                </div>
                <div className="text-xs text-[#EAF5FB] relative z-10">altacomputec.com/ai-transformation</div>
              </div>

              <div className="aspect-square max-w-md bg-white border border-[#DCE7EF] rounded-xl p-8 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <AltaLogo variant="dark" />
                  <span className="text-xs font-semibold text-[#0773B4]">Partner Post</span>
                </div>
                <div className="space-y-3">
                  <h3 className="font-display text-2xl font-bold text-[#0773B4]">
                    Meet ALTA Computec at GITEX Dubai 2026.
                  </h3>
                  <p className="text-sm text-[#243746]">
                    Exploring technology alliances, banking AI pilots, and sovereign infrastructure collaboration.
                  </p>
                </div>
                <div className="px-4 py-2 bg-[#91C85A] text-[#064C78] text-xs font-bold rounded w-fit">
                  Schedule Executive Briefing →
                </div>
              </div>
            </div>
          )}

          {collateralTab === 'letterhead-cert' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-[#DCE7EF] rounded-xl p-8 flex flex-col justify-between min-h-[360px]">
                <div className="flex items-start justify-between pb-4 border-b-2 border-[#91C85A]">
                  <AltaLogo variant="dark" />
                  <div className="alta-header-spec space-y-0.5">
                    <div className="font-bold">ALTA Computec PLC</div>
                    <div>Mexico Square, Addis Ababa</div>
                    <div>info@altacomputec.com</div>
                  </div>
                </div>
                <div className="py-6 space-y-3">
                  <div className="alta-header-spec font-bold">EXECUTIVE PROPOSAL &amp; OFFICIAL LETTERHEAD</div>
                  <p className="alta-body-spec">
                    Proposal body copy adheres strictly to ALTA Computec’s Arial 10 pt specification with 13.5 pt line
                    spacing, dark slate ink, and full edge-to-edge justification across formal correspondence and tender
                    submissions.
                  </p>
                </div>
                <div className="pt-3 border-t border-[#DCE7EF] flex justify-between text-[10px] text-[#0773B4]">
                  <span>The ICT solution center</span>
                  <span>+251 115 531874 · altacomputec.com</span>
                </div>
              </div>

              <div className="bg-[#F4F9FC] border-2 border-[#0773B4] rounded-xl p-8 flex flex-col justify-between min-h-[360px]">
                <div className="flex items-center justify-between">
                  <AltaLogo variant="dark" />
                  <span className="text-xs font-bold text-[#064C78] bg-[#91C85A] px-3 py-1 rounded">
                    ALTA AI Academy
                  </span>
                </div>
                <div className="text-center space-y-2 my-6">
                  <div className="text-xs font-semibold text-[#0773B4]">Certificate of Capability Completion</div>
                  <h3 className="font-display text-2xl font-bold text-[#0773B4]">{personName}</h3>
                  <p className="text-xs text-[#243746] max-w-xs mx-auto">
                    Applied Data Engineering &amp; Enterprise AI Governance Pathway — Local Capability Track
                  </p>
                </div>
                <div className="flex justify-between text-[11px] text-[#637586] pt-4 border-t border-[#DCE7EF]">
                  <span>ALTA Computec PLC</span>
                  <span>Addis Ababa, Ethiopia</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
