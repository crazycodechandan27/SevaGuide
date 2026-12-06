// Core type definitions for SevaGuide bilingual service & category data

export type ServiceCategory =
  | "identity"
  | "land-revenue"
  | "social-welfare"
  | "education"
  | "health"
  | "business"
  | "utilities"
  | "agriculture"
  | "revenue-department"
  | "transport"
  | "rdpr"
  | "urban-development"
  | "food-civil-supplies"
  | "home-police"
  | "housing"
  | "women-child"
  | "labour"
  | "animal-husbandry"
  | "forest-environment"
  | "water-resources"
  | "energy"
  | "public-works"
  | "industries-commerce"
  | "tourism-culture";

export type CategoryGroup =
  | "core-services"
  | "governance-revenue"
  | "welfare-inclusion"
  | "infrastructure-environment"
  | "economy-culture";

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

export interface ServiceAccessInfo {
  offlineCenters?: LocalizedString;
  helpline?: string;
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
  beforeYouApply?: LocalizedString[];
  accessInfo?: ServiceAccessInfo;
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
  slug: string;
  label: LocalizedString;
  description: LocalizedString;
  icon: string; // lucide icon name
  color: string; // tailwind color token
  isFeatured: boolean;
  order: number;
  group: CategoryGroup;
  kind: "category" | "department";
  department?: LocalizedString;
}

export interface CategoryGroupMeta {
  id: CategoryGroup;
  label: LocalizedString;
}
