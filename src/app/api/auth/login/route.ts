import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import {
  attachSessionCookie,
  sanitizeProfileInput,
  toPublicAuthUser,
  verifyPassword,
} from "@/lib/auth";

export async function POST(req: NextRequest) {
  if (!prisma) {
    return NextResponse.json(
      { error: "Database is not configured. Guest mode is available." },
      { status: 503 }
    );
  }

  try {
    const body = (await req.json()) as {
      name?: unknown;
      password?: unknown;
      profile?: unknown;
      updateProfile?: unknown;
    };

    const rawName = typeof body.name === "string" ? body.name.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!rawName || !password) {
      return NextResponse.json(
        { error: "Please enter both your account name and password." },
        { status: 400 }
      );
    }

    const username = rawName.toLowerCase();
    const account = await prisma.userAccount.findUnique({
      where: { username },
    });

    if (!account || !verifyPassword(password, account.passwordHash)) {
      return NextResponse.json(
        { error: "Incorrect name or password." },
        { status: 401 }
      );
    }

    const now = new Date();
    const hasProfilePayload = Boolean(body.updateProfile && body.profile);
    const incomingProfile = hasProfilePayload
      ? sanitizeProfileInput(body.profile)
      : null;

    const updated = await prisma.userAccount.update({
      where: { id: account.id },
      data: {
        lastActiveAt: now,
        ...(incomingProfile
          ? {
              age: incomingProfile.age ?? account.age,
              gender: incomingProfile.gender ?? account.gender,
              occupation: incomingProfile.occupation ?? account.occupation,
              socialCategory:
                incomingProfile.socialCategory ?? account.socialCategory,
              incomeBracket:
                incomingProfile.incomeBracket ?? account.incomeBracket,
              residenceType:
                incomingProfile.residenceType ?? account.residenceType,
              isFarmerFamily: incomingProfile.isFarmerFamily,
              isPwD: incomingProfile.isPwD,
            }
          : {}),
      },
    });

    const res = NextResponse.json({
      status: "user",
      user: toPublicAuthUser(updated),
    });

    attachSessionCookie(
      res,
      {
        mode: "user",
        userId: updated.id,
        displayName: updated.displayName,
        issuedAt: now.getTime(),
        lastActiveAt: now.getTime(),
      },
      req
    );

    return res;
  } catch (err) {
    console.error("POST /api/auth/login error:", err);
    return NextResponse.json(
      { error: "Login failed. Please try again." },
      { status: 500 }
    );
  }
}
