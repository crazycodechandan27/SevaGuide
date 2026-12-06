import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import type { UserAccount } from "@prisma/client";
import {
  INACTIVITY_TIMEOUT_MS,
  INACTIVITY_TIMEOUT_SECONDS,
  type AuthUser,
  type GenderOption,
  type IncomeBracketOption,
  type OccupationOption,
  type ResidenceTypeOption,
  type SessionPayload,
  type SocialCategoryOption,
  type UserEligibilityProfile,
} from "@/types/auth";

export const SESSION_COOKIE_NAME = "sevaguide_session";

const VALID_GENDERS = new Set<GenderOption>(["male", "female", "other"]);
const VALID_OCCUPATIONS = new Set<OccupationOption>([
  "student-school",
  "student-puc-iti-diploma",
  "student-ug-pg",
  "unemployed-graduate",
  "farmer",
  "worker-lwf",
  "self-employed",
  "homemaker",
  "senior-citizen",
  "other",
]);
const VALID_CATEGORIES = new Set<SocialCategoryOption>([
  "general",
  "obc-cat1",
  "obc-2a-3a-3b",
  "sc",
  "st",
  "minority",
]);
const VALID_INCOMES = new Set<IncomeBracketOption>([
  "below-1l",
  "1l-to-2.5l",
  "2.5l-to-3.5l",
  "above-3.5l",
]);
const VALID_RESIDENCES = new Set<ResidenceTypeOption>(["rural", "urban"]);

function getSigningKey(): Buffer {
  const secretSource =
    process.env.AUTH_SECRET ||
    process.env.DATABASE_URL ||
    "sevaguide-local-fallback-secret-key";
  return crypto.createHash("sha256").update(secretSource).digest();
}

/** Hashes a user password with a per-user random 16-byte salt using scrypt. */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

/** Verifies a plain password against a stored `salt:hash` string in constant time. */
export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, originalHex] = parts;
  if (!salt || !originalHex) return false;
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const original = Buffer.from(originalHex, "hex");
    if (derived.length !== original.length) return false;
    return crypto.timingSafeEqual(derived, original);
  } catch {
    return false;
  }
}

/** Signs a session payload using HMAC-SHA256 for secure cookie storage. */
export function signSessionToken(payload: SessionPayload): string {
  const data = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSigningKey())
    .update(data)
    .digest("base64url");
  return `${data}.${sig}`;
}

/**
 * Verifies a signed session token and enforces the 18-day inactivity window.
 * Returns null if the token is missing, tampered with, or inactive for > 18 days.
 */
export function verifySessionToken(
  token: string | undefined
): SessionPayload | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [data, sig] = parts;
  if (!data || !sig) return null;

  try {
    const expectedSig = crypto
      .createHmac("sha256", getSigningKey())
      .update(data)
      .digest();
    const providedSig = Buffer.from(sig, "base64url");
    if (
      expectedSig.length !== providedSig.length ||
      !crypto.timingSafeEqual(expectedSig, providedSig)
    ) {
      return null;
    }

    const decoded = JSON.parse(
      Buffer.from(data, "base64url").toString("utf8")
    ) as SessionPayload;

    if (
      !decoded ||
      (decoded.mode !== "guest" && decoded.mode !== "user") ||
      typeof decoded.lastActiveAt !== "number"
    ) {
      return null;
    }

    if (Date.now() - decoded.lastActiveAt > INACTIVITY_TIMEOUT_MS) {
      return null;
    }

    return decoded;
  } catch {
    return null;
  }
}

function isHttpsRequest(req?: NextRequest): boolean {
  if (!req) return false;
  const forwardedProto = req.headers.get("x-forwarded-proto");
  if (forwardedProto) {
    return forwardedProto.split(",")[0].trim() === "https";
  }
  return req.nextUrl.protocol === "https:";
}

/** Sets the persistent HTTP-only session cookie with an 18-day inactivity sliding window. */
export function attachSessionCookie(
  res: NextResponse,
  payload: SessionPayload,
  req?: NextRequest
): void {
  res.cookies.set(SESSION_COOKIE_NAME, signSessionToken(payload), {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttpsRequest(req),
    path: "/",
    maxAge: INACTIVITY_TIMEOUT_SECONDS,
  });
}

/** Clears the session cookie from the browser. */
export function clearSessionCookie(
  res: NextResponse,
  req?: NextRequest
): void {
  res.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttpsRequest(req),
    path: "/",
    maxAge: 0,
  });
}

/** Normalizes and validates non-PII eligibility profile fields from request payloads. */
export function sanitizeProfileInput(input: unknown): UserEligibilityProfile {
  const raw =
    input && typeof input === "object"
      ? (input as Record<string, unknown>)
      : {};

  let age: number | null = null;
  if (raw.age !== undefined && raw.age !== null && raw.age !== "") {
    const parsedAge = Number(raw.age);
    if (Number.isFinite(parsedAge) && parsedAge >= 1 && parsedAge <= 120) {
      age = Math.round(parsedAge);
    }
  }

  const gender =
    typeof raw.gender === "string" && VALID_GENDERS.has(raw.gender as GenderOption)
      ? (raw.gender as GenderOption)
      : null;

  const occupation =
    typeof raw.occupation === "string" &&
    VALID_OCCUPATIONS.has(raw.occupation as OccupationOption)
      ? (raw.occupation as OccupationOption)
      : null;

  const socialCategory =
    typeof raw.socialCategory === "string" &&
    VALID_CATEGORIES.has(raw.socialCategory as SocialCategoryOption)
      ? (raw.socialCategory as SocialCategoryOption)
      : null;

  const incomeBracket =
    typeof raw.incomeBracket === "string" &&
    VALID_INCOMES.has(raw.incomeBracket as IncomeBracketOption)
      ? (raw.incomeBracket as IncomeBracketOption)
      : null;

  const residenceType =
    typeof raw.residenceType === "string" &&
    VALID_RESIDENCES.has(raw.residenceType as ResidenceTypeOption)
      ? (raw.residenceType as ResidenceTypeOption)
      : null;

  return {
    age,
    gender,
    occupation,
    socialCategory,
    incomeBracket,
    residenceType,
    isFarmerFamily: Boolean(raw.isFarmerFamily),
    isPwD: Boolean(raw.isPwD),
  };
}

/** Converts a Prisma UserAccount record to a safe public AuthUser object without passwordHash. */
export function toPublicAuthUser(row: UserAccount): AuthUser {
  return {
    id: row.id,
    username: row.username,
    displayName: row.displayName,
    profile: {
      age: row.age,
      gender: (row.gender as GenderOption | null) ?? null,
      occupation: (row.occupation as OccupationOption | null) ?? null,
      socialCategory: (row.socialCategory as SocialCategoryOption | null) ?? null,
      incomeBracket: (row.incomeBracket as IncomeBracketOption | null) ?? null,
      residenceType: (row.residenceType as ResidenceTypeOption | null) ?? null,
      isFarmerFamily: row.isFarmerFamily,
      isPwD: row.isPwD,
    },
    lastActiveAt: row.lastActiveAt.toISOString(),
  };
}
