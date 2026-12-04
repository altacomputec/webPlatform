import type { LeadType } from '../types/alta';

export type MegaMenuActionType = 'route' | 'ask-ai' | 'lead-modal';

export interface MegaMenuCardItem {
  id: string;
  title: string;
  description: string;
  path: string;
  image: string;
  alt: string;
  action?: MegaMenuActionType;
  seedQuestion?: string;
  leadType?: LeadType;
  leadInterest?: string;
}

export interface MegaMenuPromoPanel {
  eyebrow: string;
  headline: string;
  description: string;
  image: string;
  alt: string;
  ctaLabel: string;
  ctaPath?: string;
  ctaAction?: MegaMenuActionType;
  seedQuestion?: string;
  leadType?: LeadType;
  leadInterest?: string;
}

export interface MegaMenuSection {
  id: string;
  label: string;
  landingPath: string;
  sectionSummary: string;
  cards: MegaMenuCardItem[];
  promo: MegaMenuPromoPanel;
}

export const MEGA_MENU_SECTIONS: MegaMenuSection[] = [
  {
    id: 'about',
    label: 'About ALTA',
    landingPath: '/about',
    sectionSummary: 'Three decades of Ethiopian systems integration, corporate credentials, and technology alliances.',
    cards: [
      {
        id: 'about-story',
        title: 'Our Story',
        description: 'Founded in 1994, evolving from trusted ICT foundations to enterprise intelligence.',
        path: '/about',
        image: '/assets/menu/about-story.svg',
        alt: 'ALTA Computec evolution timeline from 1994 to 2026',
      },
      {
        id: 'about-profile',
        title: 'Company Profile',
        description: 'Official corporate profile, GITEX overview, and executive documentation.',
        path: '/gitex-2026',
        image: '/assets/menu/about-profile.svg',
        alt: 'ALTA Computec corporate profile dossier illustration',
      },
      {
        id: 'about-experience',
        title: 'Experience & Achievements',
        description: 'Verified deployments across banking, public sector, and academic institutions.',
        path: '/projects',
        image: '/assets/menu/about-experience.svg',
        alt: 'Enterprise delivery achievements across Ethiopian sectors',
      },
      {
        id: 'about-partners',
        title: 'Technology Partners',
        description: 'Global OEMs including Oracle, Dell Technologies, Cisco, Fortinet, and IBM.',
        path: '/partners',
        image: '/assets/menu/about-partners.svg',
        alt: 'Connected global technology partner ecosystem diagram',
      },
      {
        id: 'about-contact',
        title: 'Contact Us',
        description: 'Reach ALTA Computec headquarters in Addis Ababa or request a briefing.',
        path: '/contact',
        image: '/assets/menu/about-contact.svg',
        alt: 'ALTA Computec Addis Ababa headquarters and contact channels',
      },
    ],
    promo: {
      eyebrow: 'Executive Engagement · Dubai 2026',
      headline: 'Meet ALTA at GITEX',
      description: 'Connect with our leadership for global vendor alliances and enterprise transformation.',
      image: '/assets/menu/gitex-summit.webp',
      alt: 'GITEX Dubai 2026 executive briefing lounge',
      ctaLabel: 'Explore GITEX Portal',
      ctaPath: '/gitex-2026',
    },
  },
  {
    id: 'solutions',
    label: 'Solutions',
    landingPath: '/solutions',
    sectionSummary: 'End-to-end enterprise infrastructure, data centers, core software, banking tech, and security.',
    cards: [
      {
        id: 'sol-infrastructure',
        title: 'IT Infrastructure',
        description: 'High-availability enterprise systems, virtualization, and business continuity.',
        path: '/solutions/enterprise-infrastructure',
        image: '/assets/menu/infra-corridor.webp',
        alt: 'Enterprise IT infrastructure server aisle',
      },
      {
        id: 'sol-servers',
        title: 'Servers & Storage',
        description: 'Dell, HPE, IBM, and Lenovo compute clusters, SAN/NAS, and HCI storage.',
        path: '/solutions/enterprise-infrastructure',
        image: '/assets/menu/ai-racks.webp',
        alt: 'High-density enterprise server and storage racks',
      },
      {
        id: 'sol-datacenter',
        title: 'Data Center Solutions',
        description: 'UPS power protection, precision cooling, structured cabling, and modern racks.',
        path: '/solutions/data-center-solutions',
        image: '/assets/menu/datacenter-hero.webp',
        alt: 'Modern mission-critical data center facility',
      },
      {
        id: 'sol-banking',
        title: 'Banking & Financial Technology',
        description: 'Core banking infrastructure, payment switching, ATM systems, and compliance.',
        path: '/solutions/banking-financial-technology',
        image: '/assets/menu/banking-pos.webp',
        alt: 'Digital banking and payment terminal solution',
      },
      {
        id: 'sol-software',
        title: 'Enterprise Software',
        description: 'Oracle Database stewardship, ERP foundations, and application integration.',
        path: '/solutions/enterprise-software',
        image: '/assets/menu/sol-software.svg',
        alt: 'Enterprise software and Oracle database architecture layers',
      },
      {
        id: 'sol-cyber',
        title: 'Networking & Cybersecurity',
        description: 'SD-WAN, core switching, next-gen firewalls, segmentation, and defense.',
        path: '/solutions/networking-cybersecurity',
        image: '/assets/menu/cyber-soc.webp',
        alt: 'Network operations and cybersecurity monitoring team',
      },
      {
        id: 'sol-data',
        title: 'Data & Analytics',
        description: 'Data warehousing, governance readiness, and executive business intelligence.',
        path: '/ai-transformation#data-sprint',
        image: '/assets/menu/data-analytics.webp',
        alt: 'Enterprise data analytics multi-screen dashboard workstation',
      },
    ],
    promo: {
      eyebrow: 'Core Architecture',
      headline: 'Explore Enterprise Infrastructure',
      description: 'Design resilient compute, storage, and Oracle foundations built for mission-critical uptime.',
      image: '/assets/menu/consultancy-cloud.webp',
      alt: 'Enterprise architecture briefing session',
      ctaLabel: 'Talk to Our Technology Experts',
      ctaAction: 'lead-modal',
      leadType: 'Enterprise Solution Request',
      leadInterest: 'Enterprise infrastructure & data centers',
    },
  },
  {
    id: 'ai',
    label: 'AI & Digital Transformation',
    landingPath: '/ai-transformation',
    sectionSummary: 'ALTA AI extends proven data foundations into sovereign compute, RAG, and enterprise agents.',
    cards: [
      {
        id: 'ai-infra',
        title: 'AI Infrastructure',
        description: 'Dell AI Factory-aligned GPU compute, high-speed fabrics, and private clusters.',
        path: '/ai-transformation#workload-placement',
        image: '/assets/menu/ai-racks.webp',
        alt: 'GPU server cluster supporting enterprise AI workloads',
      },
      {
        id: 'ai-platforms',
        title: 'Enterprise AI Platforms',
        description: 'Oracle AI Database 26ai and multi-source intelligence on governed enterprise data.',
        path: '/ai-transformation#wings',
        image: '/assets/menu/ai-platforms.svg',
        alt: 'Four-wing enterprise AI platform architecture',
      },
      {
        id: 'ai-agents',
        title: 'AI Agents & Automation',
        description: 'Human-in-the-loop workflow agents with policy boundaries and audit trails.',
        path: '/ai-transformation#responsible-ai',
        image: '/assets/menu/ai-agents.svg',
        alt: 'Enterprise AI agent workflow automation diagram',
      },
      {
        id: 'ai-rag',
        title: 'Knowledge Assistants & RAG',
        description: 'Private retrieval assistants grounded in verified institutional knowledge bases.',
        path: '/ai-transformation#wings',
        image: '/assets/menu/ai-rag.svg',
        alt: 'Retrieval-augmented generation grounding pipeline',
      },
      {
        id: 'ai-predictive',
        title: 'Predictive Analytics',
        description: 'Decision-support anomaly alerting, risk insight, and demand forecasting.',
        path: '/solutions/banking-financial-technology',
        image: '/assets/menu/data-analytics.webp',
        alt: 'Predictive analytics and telemetry monitoring screens',
      },
      {
        id: 'ai-sovereign',
        title: 'Sovereign AI',
        description: 'Customer-controlled, in-country hosting engineered for regulatory alignment.',
        path: '/ai-transformation#workload-placement',
        image: '/assets/menu/sovereign-ai.webp',
        alt: 'In-country sovereign AI infrastructure visualization',
      },
      {
        id: 'ai-transform',
        title: 'Digital Transformation',
        description: 'Interactive 10-dimension AI readiness evaluation and 90-Day Data Sprints.',
        path: '/ai-transformation#readiness-assessment',
        image: '/assets/menu/ai-transform.svg',
        alt: 'Digital transformation maturity roadmap',
      },
    ],
    promo: {
      eyebrow: 'Strategic Direction · 2027–2030',
      headline: 'Discover ALTA AI',
      description: 'Four specialized wings built on one clean, sovereign enterprise data foundation.',
      image: '/assets/menu/sovereign-ai.webp',
      alt: 'Sovereign AI infrastructure and enterprise intelligence',
      ctaLabel: 'Start Readiness Assessment',
      ctaPath: '/ai-transformation#readiness-assessment',
    },
  },
  {
    id: 'industries',
    label: 'Industries',
    landingPath: '/industries',
    sectionSummary: 'Tailored infrastructure, data platforms, and AI roadmaps across priority sectors.',
    cards: [
      {
        id: 'ind-banking',
        title: 'Banking & Financial Services',
        description: 'Oracle databases serving 10+ banks, payments, security, and banking AI.',
        path: '/industries/banking-financial-services',
        image: '/assets/menu/banking-team.webp',
        alt: 'Banking and financial services engineering team',
      },
      {
        id: 'ind-government',
        title: 'Government & Public Sector',
        description: 'Citizen-service platforms, ministerial data centers, and sovereign systems.',
        path: '/industries/government-public-sector',
        image: '/assets/menu/ind-government.svg',
        alt: 'Public sector digital infrastructure architecture',
      },
      {
        id: 'ind-healthcare',
        title: 'Healthcare',
        description: 'Reliable hospital infrastructure, interoperability, and operational analytics.',
        path: '/industries/healthcare',
        image: '/assets/menu/ind-healthcare.svg',
        alt: 'Healthcare systems integration and uptime shield',
      },
      {
        id: 'ind-education',
        title: 'Education',
        description: 'Campus networks, academic data systems, and applied AI capacity building.',
        path: '/industries/education',
        image: '/assets/menu/ind-education.svg',
        alt: 'Higher education and campus technology platform',
      },
      {
        id: 'ind-manufacturing',
        title: 'Manufacturing',
        description: 'Industrial network security, power resilience, ERP databases, and maintenance BI.',
        path: '/industries/manufacturing',
        image: '/assets/menu/ind-manufacturing.svg',
        alt: 'Manufacturing IT and operational telemetry diagram',
      },
      {
        id: 'ind-enterprise',
        title: 'Enterprise & SMEs',
        description: 'Right-sized IT infrastructure, security, and practical workflow modernization.',
        path: '/industries/smes-enterprises',
        image: '/assets/menu/ind-enterprise.svg',
        alt: 'Modern enterprise and SME technology blueprint',
      },
    ],
    promo: {
      eyebrow: 'Sector Playbooks',
      headline: 'Talk to Our Technology Experts',
      description: 'Review sector-tested architectures calibrated for Ethiopia’s regulatory environment.',
      image: '/assets/menu/banking-pos.webp',
      alt: 'Sector-specific enterprise deployment consultation',
      ctaLabel: 'Schedule Sector Briefing',
      ctaAction: 'lead-modal',
      leadType: 'Enterprise Solution Request',
      leadInterest: 'Sector Architecture Briefing',
    },
  },
  {
    id: 'services',
    label: 'Services',
    landingPath: '/solutions/consultancy-advisory',
    sectionSummary: 'Full-lifecycle delivery from technical advisory and integration to local managed operations.',
    cards: [
      {
        id: 'svc-consultancy',
        title: 'IT Consultancy',
        description: 'Enterprise architecture design, readiness roadmaps, and vendor evaluation.',
        path: '/solutions/consultancy-advisory',
        image: '/assets/menu/consultancy-cloud.webp',
        alt: 'Enterprise IT consultancy architecture review',
      },
      {
        id: 'svc-integration',
        title: 'System Integration',
        description: 'Cohesive deployment across compute, storage, network, and application layers.',
        path: '/solutions/enterprise-infrastructure',
        image: '/assets/menu/svc-integration.svg',
        alt: 'Multi-layer systems integration architecture',
      },
      {
        id: 'svc-implementation',
        title: 'Implementation',
        description: 'Structured database migrations, platform rollouts, and production cutover.',
        path: '/solutions/enterprise-software',
        image: '/assets/menu/svc-implementation.svg',
        alt: 'Structured software and platform implementation workflow',
      },
      {
        id: 'svc-support',
        title: 'Technical Support',
        description: 'Local Addis Ababa engineering response and OEM warranty coordination.',
        path: '/solutions/technical-support-managed-services',
        image: '/assets/menu/svc-support.svg',
        alt: 'Responsive enterprise technical support desk',
      },
      {
        id: 'svc-managed',
        title: 'Managed Services',
        description: 'Preventive maintenance, SLA governance, and continuous health monitoring.',
        path: '/solutions/technical-support-managed-services',
        image: '/assets/menu/svc-managed.svg',
        alt: 'Continuous SLA-governed managed operations',
      },
      {
        id: 'svc-training',
        title: 'Training & Capacity Building',
        description: 'Applied Python, data science for banking teams, and ALTA AI Academy courses.',
        path: '/projects/applied-data-science-python-banking-training',
        image: '/assets/menu/svc-training.svg',
        alt: 'Technical capacity building and ALTA AI Academy training',
      },
    ],
    promo: {
      eyebrow: 'Lifecycle Delivery',
      headline: 'Explore Enterprise Infrastructure',
      description: 'Pair global hardware & Oracle ecosystems with dependable Ethiopian field engineering.',
      image: '/assets/menu/infra-corridor.webp',
      alt: 'High-availability enterprise systems corridor',
      ctaLabel: 'Request Service Brief',
      ctaAction: 'lead-modal',
      leadType: 'Enterprise Solution Request',
      leadInterest: 'Consultancy & Managed Services',
    },
  },
  {
    id: 'resources',
    label: 'Resources',
    landingPath: '/insights',
    sectionSummary: 'Verified case studies, GITEX dossiers, announcements, and ALTA’s intelligent assistant.',
    cards: [
      {
        id: 'res-projects',
        title: 'Projects & Experience',
        description: 'Documented implementations, banking training, and reference blueprints.',
        path: '/projects',
        image: '/assets/menu/about-experience.svg',
        alt: 'Verified ALTA project blueprints and case studies',
      },
      {
        id: 'res-news',
        title: 'Company News',
        description: 'Official announcements, GITEX milestones, and organizational updates.',
        path: '/insights?kind=News+%26+Events',
        image: '/assets/menu/res-news.svg',
        alt: 'ALTA Computec corporate news and announcements',
      },
      {
        id: 'res-events',
        title: 'Events',
        description: 'GITEX Dubai 2026 showcase, partner meetings, and executive roundtables.',
        path: '/gitex-2026',
        image: '/assets/menu/gitex-summit.webp',
        alt: 'GITEX Dubai 2026 executive partner forum',
      },
      {
        id: 'res-insights',
        title: 'Insights & Articles',
        description: 'Perspectives on enterprise AI governance, cyber defense, and data readiness.',
        path: '/insights',
        image: '/assets/menu/res-insights.svg',
        alt: 'Enterprise technology insights and research publications',
      },
      {
        id: 'res-downloads',
        title: 'Downloads',
        description: 'GITEX Digital Profile One-Pager and Full Corporate Dossier PDFs.',
        path: '/gitex-2026#downloads',
        image: '/assets/menu/res-downloads.svg',
        alt: 'Official ALTA Computec PDF profile downloads',
      },
      {
        id: 'res-ask-ai',
        title: 'Ask AI',
        description: 'Ask natural-language questions grounded in ALTA Computec’s knowledge base.',
        path: '#ask-ai',
        action: 'ask-ai',
        image: '/assets/menu/res-ask-ai.svg',
        alt: 'Ask AI enterprise knowledge assistant interface',
      },
    ],
    promo: {
      eyebrow: 'Intelligent Assistant',
      headline: 'Discover ALTA AI',
      description: 'Get instant, source-grounded answers across solutions, partners, and GITEX briefings.',
      image: '/assets/menu/cyber-soc.webp',
      alt: 'Enterprise technology knowledge and operations console',
      ctaLabel: 'Open Ask AI Assistant',
      ctaAction: 'ask-ai',
    },
  },
];
