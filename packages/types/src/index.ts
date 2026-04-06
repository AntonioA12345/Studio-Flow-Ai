export type SectionCategory =
  | "hero"
  | "features"
  | "cta"
  | "testimonials"
  | "pricing"
  | "faq"
  | "footer";

export interface BrandTokens {
  primaryColor: string;
  accentColor: string;
  neutralColor: string;
  borderRadius: "none" | "sm" | "md" | "lg" | "full";
  fontFamily: string;
}

export interface GenerationRequest {
  prompt: string;
  sectionCategory: SectionCategory;
  brandTokens: BrandTokens;
  targetFramework: "webflow" | "html";
}

export interface GeneratedElement {
  type: "heading" | "paragraph" | "button" | "image" | "container";
  content?: string;
  style?: Record<string, string | number>;
  children?: GeneratedElement[];
}

export interface GenerationResult {
  id: string;
  createdAt: string;
  request: GenerationRequest;
  layout: GeneratedElement[];
  notes: string[];
}
