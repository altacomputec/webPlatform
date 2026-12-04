export type GovernanceCategory = 'A' | 'B' | 'C';

export type CmsRole =
  | 'Super Administrator'
  | 'Website Administrator'
  | 'Content Editor'
  | 'Marketing Manager'
  | 'Business Development Manager'
  | 'Read-only Analyst';

export type WorkflowStatus = 'Draft' | 'In Review' | 'Published';

export type LeadType =
  | 'General Inquiry'
  | 'Enterprise Solution Request'
  | 'AI Readiness Assessment'
  | 'Banking Consultation'
  | 'Technology Partnership'
  | 'GITEX 2026 Meeting'
  | 'Technical Support'
  | 'Careers & Recruitment';

export type LeadStatus = 'New' | 'Qualified' | 'In Review' | 'Scheduled' | 'Closed';

export interface CompanyStat {
  id: string;
  value: string;
  label: string;
  footnote: string;
  governance: GovernanceCategory;
  lastVerified: string;
}

export interface Milestone {
  id: string;
  year: string;
  title: string;
  description: string;
  category: 'Foundation' | 'Capability' | 'Ecosystem' | 'Strategic Direction';
  governance: GovernanceCategory;
}

export interface SolutionItem {
  slug: string;
  order: string;
  title: string;
  shortDescription: string;
  governance: GovernanceCategory;
  overview: string;
  challenges: string[];
  approach: string;
  capabilities: string[];
  architectureSteps: { stage: string; detail: string }[];
  useCases: { title: string; sector: string; description: string }[];
  ecosystemVendors: string[];
  methodology: { phase: string; summary: string }[];
  expectedOutcomes: string[];
  relatedIndustries: string[];
  relatedSolutions: string[];
}

export interface IndustryItem {
  slug: string;
  title: string;
  summary: string;
  governance: GovernanceCategory;
  challenges: string[];
  solutions: string[];
  useCases: string[];
  architectureNote: string;
  governanceNotice?: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  category:
    | 'Infrastructure'
    | 'Cloud and Enterprise Software'
    | 'Networking'
    | 'Data and Analytics'
    | 'Cybersecurity'
    | 'Power and Data Center'
    | 'Financial Technology'
    | 'Workplace and Collaboration';
  relationshipStatus: string;
  governance: GovernanceCategory;
  description: string;
  relatedSolutions: string[];
  relatedIndustries: string[];
  websiteUrl: string;
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  title: string;
  industry: string;
  solutionCategory: string;
  technologies: string[];
  year: string;
  projectType: 'Implementation' | 'Modernization' | 'Training & Enablement' | 'Architecture Blueprint';
  clientDisclosure: string;
  challenge: string;
  altaRole: string;
  architectureSummary: string;
  processSteps: string[];
  outcome: string;
  lessonsLearned: string;
  governance: GovernanceCategory;
  status: WorkflowStatus;
}

export interface InsightArticle {
  id: string;
  slug: string;
  title: string;
  kind: 'News & Events' | 'Thought Leadership' | 'Cybersecurity Awareness' | 'Training & Academy';
  topic: string;
  publishedDate: string;
  readTime: string;
  author: string;
  summary: string;
  body: string[];
  governance: GovernanceCategory;
  status: WorkflowStatus;
}

export interface LeadershipSlot {
  id: string;
  name: string;
  roleTitle: string;
  responsibility: string;
  biography: string;
  linkedinUrl: string;
  approvalStatus: 'Approved' | 'Pending Official Profile';
}

export interface CareerOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  employmentType: string;
  summary: string;
  requirements: string[];
  status: 'Open' | 'Pipeline';
}

export interface LeadSubmission {
  id: string;
  referenceCode: string;
  leadType: LeadType;
  fullName: string;
  organization: string;
  jobTitle: string;
  country: string;
  email: string;
  phone: string;
  industry: string;
  interestArea: string;
  meetingPreference?: string;
  message: string;
  consentAccepted: boolean;
  assessmentScore?: number;
  assessmentTier?: string;
  assessmentDimensions?: Record<string, number>;
  status: LeadStatus;
  createdAt: string;
}

export interface AnalyticsEvent {
  id: string;
  eventType: 'page_view' | 'pdf_download' | 'form_conversion' | 'assessment_completed';
  label: string;
  path: string;
  timestamp: string;
}

export interface MigrationInventoryItem {
  originalUrl: string;
  originalTitle: string;
  contentSummary: string;
  newDestination: string;
  migrationStatus: 'Migrated' | 'Consolidated' | 'Confirmation Pending';
  redirectRule: string;
  reviewStatus: 'Approved' | 'Pending Internal Review';
}

export interface AuditLogEntry {
  id: string;
  actorRole: CmsRole;
  action: string;
  target: string;
  timestamp: string;
}

export interface SiteSettings {
  companyName: string;
  tagline: string;
  hqAddress: string;
  poBox: string;
  email: string;
  phones: string[];
  website: string;
  gitexHeadline: string;
  gitexSubheadline: string;
  gitexLocationNote: string;
  visionProposed: string;
  missionProposed: string;
  valuesProposed: string[];
}

export interface SiteDatabase {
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
  leads: LeadSubmission[];
  analytics: AnalyticsEvent[];
  migrationInventory: MigrationInventoryItem[];
  auditLog: AuditLogEntry[];
}

export type RagSourceType = 'website_crawl' | 'cms_page' | 'pdf_profile' | 'manual_approved';

export type RagPageCategory =
  | 'Home'
  | 'About'
  | 'Solutions'
  | 'Industries'
  | 'ALTA AI'
  | 'Partners'
  | 'Projects'
  | 'Insights'
  | 'GITEX 2026'
  | 'Careers'
  | 'Contact'
  | 'Corporate Profile PDF';

export interface RagChunk {
  document_id: string;
  page_title: string;
  page_url: string;
  page_category: RagPageCategory;
  section_heading: string;
  content_text: string;
  content_type: 'narrative' | 'service_summary' | 'faq' | 'table_list' | 'pdf_section' | 'case_study' | 'article';
  source_type: RagSourceType;
  publication_date: string;
  last_crawled_at: string;
  last_updated_at: string;
  content_hash: string;
  language: string;
  indexing_status: 'indexed' | 'skipped_unchanged' | 'excluded' | 'failed';
  visibility_status: 'public' | 'hidden';
  governance?: GovernanceCategory;
  embedding?: number[];
}

export interface CrawlFailedUrl {
  url: string;
  statusCode: number | null;
  reason: string;
  attemptedAt: string;
}

export interface CrawlJobRecord {
  id: string;
  startedAt: string;
  finishedAt: string;
  mode: 'full_and_live_web' | 'cms_and_pdfs_sync';
  discoveredUrls: number;
  indexedDocuments: number;
  indexedChunks: number;
  skippedUnchanged: number;
  failedUrls: CrawlFailedUrl[];
  summary: string;
}

export interface AskAiSourceCitation {
  document_id: string;
  page_title: string;
  section_heading: string;
  page_url: string;
  local_path?: string;
  page_category: string;
  source_type: RagSourceType;
  score: number;
}

export interface AskAiAnalyticsLog {
  id: string;
  question: string;
  topic: string;
  confidence: 'high' | 'medium' | 'none';
  latencyMs: number;
  sourceClicks: number;
  sourcesReturned: number;
  leadIntentDetected: boolean;
  timestamp: string;
}

export interface AskAiQaTestCaseResult {
  id: string;
  category: string;
  question: string;
  expectedBehavior: string;
  passed: boolean;
  confidence: 'high' | 'medium' | 'none';
  sourcesCount: number;
  latencyMs: number;
  answerPreview: string;
  notes: string;
}

export interface AskAiKbSnapshot {
  totalDocuments: number;
  totalChunks: number;
  liveWebChunks: number;
  pdfChunks: number;
  cmsChunks: number;
  vectorIndexedChunks: number;
  excludedUrls: string[];
  lastCrawl: CrawlJobRecord | null;
  crawlHistory: CrawlJobRecord[];
  chunks: Omit<RagChunk, 'embedding'>[];
  analytics: {
    totalConversations: number;
    totalQueries: number;
    unansweredQueries: number;
    totalSourceClicks: number;
    avgLatencyMs: number;
    topicCounts: Record<string, number>;
    recentLogs: AskAiAnalyticsLog[];
  };
}

