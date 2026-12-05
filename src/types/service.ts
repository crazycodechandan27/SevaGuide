// Core type definitions for SevaGuide bilingual service data

export type ServiceCategory =
  | "identity"
  | "land-revenue"
  | "social-welfare"
  | "education"
  | "health"
  | "business"
  | "utilities"
  | "agriculture";

export type LocalizedString = {
  en: string;
  kn: string;
};

export interface ServiceStep {
  step: number;
  title: LocalizedString;
  description: LocalizedString;
}

export interface ServiceDocument {
  name: LocalizedString;
  notes?: LocalizedString;
}

export interface EligibilityCriterion {
  label: LocalizedString;
  description: LocalizedString;
}

export interface ServiceSource {
  name: LocalizedString;
  url: string;
}

export interface GovernmentService {
  id: string;
  slug: string;
  title: LocalizedString;
  category: ServiceCategory;
  shortDescription: LocalizedString;
  fullDescription: LocalizedString;
  eligibility: EligibilityCriterion[];
  documents: ServiceDocument[];
  applicationSteps: ServiceStep[];
  officialPortalUrl: string;
  officialPortalName: LocalizedString;
  source: ServiceSource;
  lastVerifiedDate: string; // ISO date string
  isVerified: boolean;
  isFeatured: boolean;
  tags: {
    en: string[];
    kn: string[];
  };
}

export interface CategoryMeta {
  id: ServiceCategory;
  label: LocalizedString;
  description: LocalizedString;
  icon: string; // lucide icon name
  color: string; // tailwind color class prefix
}
