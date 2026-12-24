export type ServiceCategory = "business" | "academic";

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  sinhalaSubtitle: string;
  category: ServiceCategory;
  shortDescription: string;
  fullDescription: string;
  icon:
    | "Globe"
    | "Cpu"
    | "Smartphone"
    | "Database"
    | "Code2"
    | "GraduationCap"
    | "FileText"
    | "Cloud";
  highlights: string[];
  technologies: string[];
  startingPriceLkr: string;
  deliveryEstimate: string;
  featured?: boolean;
}

export type ProjectCategory =
  | "Web & E-Commerce"
  | "Enterprise Systems"
  | "Automation";

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: ProjectCategory;
  year: string;
  tagline: string;
  summary: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
  techStack: string[];
  accentFrom: string;
  accentTo: string;
  livePreviewLabel: string;
  liveUrl?: string;
  featured: boolean;
}

export interface PricingPackage {
  id: string;
  name: string;
  sinhalaTag: string;
  audience: "business" | "academic";
  priceLkr: string;
  billingNote: string;
  description: string;
  popular?: boolean;
  deliveryTime: string;
  features: string[];
  whatsappPrefill: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  organization: string;
  quote: string;
  rating: number;
  projectType: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface InquiryPayload {
  full_name: string;
  phone_whatsapp: string;
  email: string;
  service_type: string;
  budget_range: string;
  project_details: string;
  source?: string;
}

export interface InquiryResult {
  success: boolean;
  storageMode: "supabase" | "local-demo";
  referenceId: string;
  emailSent: boolean;
  message: string;
}
