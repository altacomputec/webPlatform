import React from 'react';
import { useSite } from '../context/SiteContext';
import { AltaLogo } from './AltaLogo';

export const Footer: React.FC = () => {
  const { navigate, siteData, trackEvent } = useSite();
  const { settings } = siteData;

  const handleLink = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <footer className="bg-[#064C78] text-[#EAF5FB]/90 border-t border-[#0773B4]/40">
      <div className="h-1 w-full flex">
        <div className="w-2/3 bg-[#0773B4]" />
        <div className="w-1/3 bg-[#91C85A]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Corporate Overview */}
          <div className="lg:col-span-4 space-y-4">
            <AltaLogo variant="light" />
            <p className="text-sm text-[#EAF5FB]/90 leading-relaxed max-w-sm">
              Trusted Technology. Intelligent Transformation. Ethiopia’s established systems integrator connecting core
              ICT and banking foundations with governed data platforms and sovereign AI.
            </p>
            <div className="pt-2 text-xs text-[#EAF5FB]/75 space-y-1">
              <p className="font-semibold text-[#91C85A]">{settings.companyName}</p>
              <p>{settings.hqAddress}</p>
              <p>{settings.poBox}</p>
              <p>
                <a href={`mailto:${settings.email}`} className="hover:text-white transition-colors">
                  {settings.email}
                </a>
                {' · '}
                {settings.phones.join(' · ')}
              </p>
            </div>
          </div>

          {/* Core Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/about" onClick={handleLink('/about')} className="hover:text-white transition-colors">
                  About ALTA
                </a>
              </li>
              <li>
                <a href="/brand-system" onClick={handleLink('/brand-system')} className="hover:text-white transition-colors">
                  Brand &amp; Design System
                </a>
              </li>
              <li>
                <a href="/partners" onClick={handleLink('/partners')} className="hover:text-white transition-colors">
                  Technology Partners
                </a>
              </li>
              <li>
                <a href="/projects" onClick={handleLink('/projects')} className="hover:text-white transition-colors">
                  Projects &amp; Case Studies
                </a>
              </li>
              <li>
                <a href="/insights" onClick={handleLink('/insights')} className="hover:text-white transition-colors">
                  News &amp; Insights
                </a>
              </li>
              <li>
                <a href="/careers" onClick={handleLink('/careers')} className="hover:text-white transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="/contact" onClick={handleLink('/contact')} className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Solutions & AI */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Solutions &amp; ALTA AI</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/solutions/enterprise-infrastructure"
                  onClick={handleLink('/solutions/enterprise-infrastructure')}
                  className="hover:text-white transition-colors"
                >
                  Enterprise Infrastructure &amp; Data Centers
                </a>
              </li>
              <li>
                <a
                  href="/solutions/banking-financial-technology"
                  onClick={handleLink('/solutions/banking-financial-technology')}
                  className="hover:text-white transition-colors"
                >
                  Banking &amp; Financial Technology
                </a>
              </li>
              <li>
                <a
                  href="/solutions/networking-cybersecurity"
                  onClick={handleLink('/solutions/networking-cybersecurity')}
                  className="hover:text-white transition-colors"
                >
                  Networking &amp; Cybersecurity
                </a>
              </li>
              <li>
                <a
                  href="/solutions/enterprise-software"
                  onClick={handleLink('/solutions/enterprise-software')}
                  className="hover:text-white transition-colors"
                >
                  Enterprise Software &amp; Oracle DB
                </a>
              </li>
              <li>
                <a
                  href="/ai-transformation"
                  onClick={handleLink('/ai-transformation')}
                  className="hover:text-white transition-colors text-[#91C85A]"
                >
                  ALTA AI &amp; Digital Transformation
                </a>
              </li>
              <li>
                <a href="/gitex-2026" onClick={handleLink('/gitex-2026')} className="hover:text-white transition-colors">
                  GITEX Dubai 2026 Partner Portal
                </a>
              </li>
            </ul>
          </div>

          {/* Industries & Downloads */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Corporate Profiles &amp; Governance</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/assets/aistudio/ALTA_Computec_Digital_Profile_OnePager_v_2.0_18d1da7b.pdf"
                  download
                  onClick={() => trackEvent('pdf_download', 'OnePager Profile v2.0 PDF', '/footer')}
                  className="hover:text-white transition-colors"
                >
                  Download GITEX One-Pager v2.0 (PDF)
                </a>
              </li>
              <li>
                <a
                  href="/assets/aistudio/ALTA_Computec_Digital_Profile_Full_v_1.0_3e382f5b.pdf"
                  download
                  onClick={() => trackEvent('pdf_download', 'Full Digital Profile PDF', '/footer')}
                  className="hover:text-white transition-colors"
                >
                  Download Full Digital Profile (PDF)
                </a>
              </li>
              <li>
                <a
                  href="/industries"
                  onClick={handleLink('/industries')}
                  className="hover:text-white transition-colors"
                >
                  Industries Served
                </a>
              </li>
              <li>
                <a
                  href="/architecture"
                  onClick={handleLink('/architecture')}
                  className="hover:text-white transition-colors"
                >
                  Platform Architecture &amp; Migration
                </a>
              </li>
              <li>
                <a href="/admin" onClick={handleLink('/admin')} className="hover:text-white transition-colors">
                  CMS &amp; Lead Management Portal
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EAF5FB]/75">
          <p>
            © {new Date().getFullYear()} {settings.companyName}. The ICT solution center · Connecting global technology
            with Ethiopian ambition.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="/privacy" onClick={handleLink('/privacy')} className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="/terms" onClick={handleLink('/terms')} className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </a>
            <a href="/sitemap.xml" className="hover:text-white transition-colors">
              XML Sitemap
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
