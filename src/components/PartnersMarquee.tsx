import React, { useState } from 'react';

interface MarqueePartner {
  id: string;
  name: string;
  src: string;
  url: string;
}

const MARQUEE_PARTNERS: MarqueePartner[] = [
  { id: 'backbase', name: 'Backbase', src: '/assets/aistudio/backbase.jpg_fc818b93.jpg', url: 'https://www.backbase.com' },
  { id: 'bpc', name: 'BPC', src: '/assets/aistudio/bpc_98dd54e6.jpg', url: 'https://www.bpcbt.com' },
  { id: 'cashpilot', name: 'CashPilot', src: '/assets/aistudio/cashpilot_f1ae2708.jpg', url: 'https://www.cashpilot.com' },
  { id: 'cisco', name: 'Cisco', src: '/assets/aistudio/cisco_2a2bfeb5.jpg', url: 'https://www.cisco.com' },
  { id: 'dell', name: 'Dell Technologies', src: '/assets/aistudio/dell_7d7bed8b.jpg', url: 'https://www.dell.com' },
  {
    id: 'diebold-nixdorf',
    name: 'Diebold Nixdorf',
    src: '/assets/aistudio/diebold-nixdorf_1dcdd97c.jpg',
    url: 'https://www.dieboldnixdorf.com',
  },
  { id: 'eaton', name: 'Eaton', src: '/assets/aistudio/eaton_79a41fa4.jpg', url: 'https://www.eaton.com' },
  { id: 'epos', name: 'EPOS', src: '/assets/aistudio/epos_b91fdb09.jpg', url: 'https://www.eposaudio.com' },
  { id: 'epson', name: 'Epson', src: '/assets/aistudio/epson_a3e40ce9.jpg', url: 'https://www.epson.com' },
  { id: 'fortinet', name: 'Fortinet', src: '/assets/aistudio/fortinet_3565e523.jpg', url: 'https://www.fortinet.com' },
  { id: 'hpe', name: 'Hewlett Packard Enterprise', src: '/assets/aistudio/hpe_206e823f.jpg', url: 'https://www.hpe.com' },
  { id: 'ibm', name: 'IBM', src: '/assets/aistudio/ibm_2ba53023.jpg', url: 'https://www.ibm.com' },
  { id: 'jabra', name: 'Jabra', src: '/assets/aistudio/jabra_c1b9fc0c.jpg', url: 'https://www.jabra.com' },
  { id: 'kaspersky', name: 'Kaspersky', src: '/assets/aistudio/kaspersky_d850f0af.jpg', url: 'https://www.kaspersky.com' },
  { id: 'lenovo', name: 'Lenovo', src: '/assets/aistudio/lenovo_e0a33d8f.jpg', url: 'https://www.lenovo.com' },
  { id: 'logitech', name: 'Logitech', src: '/assets/aistudio/logitech_d8e8025b.jpg', url: 'https://www.logitech.com' },
  { id: 'microsoft', name: 'Microsoft', src: '/assets/aistudio/microsoft_1c5b9bb9.jpg', url: 'https://www.microsoft.com' },
  { id: 'oracle', name: 'Oracle', src: '/assets/aistudio/oracle_bf686fd6.jpg', url: 'https://www.oracle.com' },
  { id: 'plantronics', name: 'Plantronics', src: '/assets/aistudio/plantronics_1a165b30.jpg', url: 'https://www.hp.com/poly' },
  { id: 'poly', name: 'Poly', src: '/assets/aistudio/poly_f0f77096.jpg', url: 'https://www.hp.com/poly' },
  { id: 'qlik', name: 'Qlik', src: '/assets/aistudio/qlik_fb5bbcaa.jpg', url: 'https://www.qlik.com' },
  { id: 'sas', name: 'SAS', src: '/assets/aistudio/sas_9621ac46.jpg', url: 'https://www.sas.com' },
  { id: 'sharp', name: 'SHARP', src: '/assets/aistudio/sharp_ff71021f.jpg', url: 'https://global.sharp' },
  { id: 'vertiv', name: 'Vertiv', src: '/assets/aistudio/vertiv_bd93a2c1.jpg', url: 'https://www.vertiv.com' },
  {
    id: 'zebra-technologies',
    name: 'Zebra Technologies',
    src: '/assets/aistudio/zebra-technologies_7d280547.jpg',
    url: 'https://www.zebra.com',
  },
  {
    id: 'dell-datacenter',
    name: 'Dell Data Center',
    src: '/assets/aistudio/dell-datacenter_5a029abd.jpg',
    url: 'https://www.dell.com/en-us/dt/solutions/data-center.htm',
  },
  { id: 'gtech', name: 'GTech', src: '/assets/aistudio/gtech_5be3c15f.png', url: 'https://www.gtech.com.tr' },
  { id: 'huawei', name: 'Huawei', src: '/assets/aistudio/huawei_492e58a2.png', url: 'https://e.huawei.com' },
  { id: 'iewatt', name: 'IEWATT', src: '/assets/aistudio/iewatt_60fda921.png', url: 'https://www.iewatt.com' },
  {
    id: 'mitsumi-distribution',
    name: 'Mitsumi Distribution',
    src: '/assets/aistudio/mitsumi-distribution_15e40443.png',
    url: 'https://www.mitsumidistribution.com',
  },
  {
    id: 'symantec',
    name: 'Symantec',
    src: '/assets/aistudio/symantec_affdfa66.png',
    url: 'https://www.broadcom.com/products/cybersecurity',
  },
  {
    id: 'africom-technologies',
    name: 'Africom Technologies',
    src: '/assets/aistudio/africom-technologies_f43209df.png',
    url: 'https://africom.et',
  },
];

export const PartnersMarquee: React.FC = () => {
  const [missingLogos, setMissingLogos] = useState<Record<string, boolean>>({});

  const markLogoMissing = (src: string) => {
    setMissingLogos((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  const renderTrackGroup = (isDuplicate: boolean) => (
    <div
      className="flex flex-nowrap items-center gap-10 sm:gap-14 pr-10 sm:pr-14 shrink-0"
      aria-hidden={isDuplicate ? true : undefined}
    >
      {MARQUEE_PARTNERS.map((partner) => {
        const isMissing = Boolean(missingLogos[partner.src]);
        return (
          <a
            key={`${isDuplicate ? 'dup-' : ''}${partner.id}`}
            href={partner.url}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isDuplicate ? -1 : undefined}
            title={partner.name}
            aria-label={isDuplicate ? undefined : `Visit ${partner.name} official website`}
            className="group/logo shrink-0 inline-flex items-center justify-center h-12 px-2 opacity-85 hover:opacity-100 hover:scale-105 transition-all duration-200 focus-visible:rounded-md"
          >
            {isMissing ? (
              <span className="inline-flex items-center justify-center h-11 sm:h-12 px-2 font-display font-bold text-base sm:text-lg tracking-tight text-[#243746]/85 group-hover/logo:text-[#0773B4] whitespace-nowrap transition-colors select-none">
                {partner.name}
              </span>
            ) : (
              <img
                src={partner.src}
                alt={isDuplicate ? '' : partner.name}
                decoding="async"
                onError={() => markLogoMissing(partner.src)}
                className="h-11 sm:h-12 w-auto max-w-[160px] object-contain select-none"
              />
            )}
          </a>
        );
      })}
    </div>
  );

  return (
    <section aria-label="Our Technology Partners" className="bg-white border-t border-[#DCE7EF] py-12 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-7 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#637586]">
          Global &amp; Regional Ecosystem
        </p>
        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0773B4] mt-1">Our Partners</h2>
      </div>

      <div className="alta-marquee-wrapper relative w-full overflow-hidden">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-14 sm:w-28 bg-gradient-to-r from-white via-white/85 to-transparent z-10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-14 sm:w-28 bg-gradient-to-l from-white via-white/85 to-transparent z-10"
          aria-hidden="true"
        />

        <div className="alta-marquee-track items-center py-2">
          {renderTrackGroup(false)}
          {renderTrackGroup(true)}
        </div>
      </div>
    </section>
  );
};
