// Shared types for SevaGuide privacy-first authentication and eligibility matching

export type GenderOption = "male" | "female" | "other";

export type OccupationOption =
  | "student-school"
  | "student-puc-iti-diploma"
  | "student-ug-pg"
  | "unemployed-graduate"
  | "farmer"
  | "worker-lwf"
  | "self-employed"
  | "homemaker"
  | "senior-citizen"
  | "other";

export type SocialCategoryOption =
  | "general"
  | "obc-cat1"
  | "obc-2a-3a-3b"
  | "sc"
  | "st"
  | "minority";

export type IncomeBracketOption =
  | "below-1l"
  | "1l-to-2.5l"
  | "2.5l-to-3.5l"
  | "above-3.5l";

export type ResidenceTypeOption = "rural" | "urban";

export interface UserEligibilityProfile {
  age: number | null;
  gender: GenderOption | null;
  occupation: OccupationOption | null;
  socialCategory: SocialCategoryOption | null;
  incomeBracket: IncomeBracketOption | null;
  residenceType: ResidenceTypeOption | null;
  isFarmerFamily: boolean;
  isPwD: boolean;
}

export interface AuthUser {
  id: string;
  username: string;
  displayName: string;
  profile: UserEligibilityProfile;
  lastActiveAt: string;
}

export type AuthStatus = "loading" | "unauthenticated" | "guest" | "user";

export interface SessionPayload {
  mode: "guest" | "user";
  userId?: string;
  displayName?: string;
  issuedAt: number;
  lastActiveAt: number;
}

export const INACTIVITY_DAYS = 18;
export const INACTIVITY_TIMEOUT_MS = INACTIVITY_DAYS * 24 * 60 * 60 * 1000;
export const INACTIVITY_TIMEOUT_SECONDS = INACTIVITY_DAYS * 24 * 60 * 60;
export const LAST_ACTIVE_STORAGE_KEY = "sevaguide-last-active";
export const AUTH_MODE_STORAGE_KEY = "sevaguide-auth-mode";
