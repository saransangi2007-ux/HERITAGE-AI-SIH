export type EvidenceLevel = "Verified" | "Inferred" | "Speculative";

export type EvidenceType =
  | "historical-photograph"
  | "archaeological-record"
  | "historical-sketch"
  | "architectural-plan"
  | "research-paper"
  | "excavation-finding"
  | "similar-structure"
  | "heritage-documentation";

export interface EvidenceSource {
  id: string;
  title: string;
  type: EvidenceType;
  date: string;
  source: string;
  url?: string;
  author?: string;
  description: string;
  reliability: 1 | 2 | 3 | 4 | 5;
  license?: string;
}

export interface ReconstructionComponent {
  id: string;
  name: string;
  description: string;
  confidence: number;
  evidenceLevel: EvidenceLevel;
  reasoning: string;
  evidenceIds: string[];
  status: "approved" | "pending" | "rejected";
}

export interface TimelineEvent {
  id: string;
  period: string;
  title: string;
  description: string;
  effect: string;
  reference?: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  alt: string;
  caption: string;
  period: string;
  type: "current" | "historical" | "sketch" | "reconstruction" | "detail";
  credit: string;
  license?: string;
}

export type Condition = "Severe Ruins" | "Partially Damaged" | "Intact" | "Ruins";

export type ReconstructionStatus = "complete" | "in-progress" | "planned" | "coming-soon";

export interface Monument {
  id: string;
  name: string;
  state: string;
  lat: number;
  lng: number;
  era: string;
  century: string;
  dynasty: string;
  style: string;
  type: string;
  condition: Condition;
  damageLevel: "Severe" | "Moderate" | "Minor";
  reconstructionStatus: ReconstructionStatus;
  shortDescription: string;
  description: string;
  constructionPeriod: string;
  builder: string;
  heritageStatus: string;
  image: string;
  imageCredit: string;
  features: string[];
  tags: string[];
  comingSoon?: boolean;
  fullyImplemented?: boolean;
}

export interface ResearchDoc {
  id: string;
  title: string;
  category: string;
  source: string;
  author: string;
  date: string;
  description: string;
  url?: string;
  license?: string;
  reliability: 1 | 2 | 3 | 4 | 5;
}

export interface MonumentDetail extends Monument {
  images: GalleryImage[];
  reconstructionImage: string;
  reconstructionLabel: string;
  reconstructionVideo?: string;
  components: ReconstructionComponent[];
  evidence: EvidenceSource[];
  timeline: TimelineEvent[];
  damageTimeline: TimelineEvent[];
  facts: { label: string; value: string }[];
  disclaimer: string;
  pipelineSteps: { label: string; detail: string }[];
}

export type Role = "visitor" | "researcher" | "admin";

export interface User {
  name: string;
  email: string;
  role: Role;
}

export interface ChatMessage {
  id: string;
  role: "user" | "ai";
  content: string;
  sources?: { title: string; url?: string }[];
}
