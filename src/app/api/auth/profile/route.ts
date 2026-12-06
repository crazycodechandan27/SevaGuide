import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import {
  attachSessionCookie,
  sanitizeProfileInput,
  SESSION_COOKIE_NAME,
  toPublicAuthUser,
  verifySessionToken,
} from "@/lib/auth";

export async function PATCH(req: NextRequest) {
  if (!prisma) {
    return NextResponse.json(
      { error: "Database is not configured." },
      { status: 503 }
    );
  }

  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = verifySessionToken(token);

  if (!session || session.mode !== "user" || !session.userId) {
    return NextResponse.json(
      { error: "Please log in with a personal account to update profile details." },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const profile = sanitizeProfileInput(body);
    const now = new Date();

    const updated = await prisma.userAccount.update({
      where: { id: session.userId },
      data: {
        age: profile.age,
        gender: profile.gender,
        occupation: profile.occupation,
        socialCategory: profile.socialCategory,
        incomeBracket: profile.incomeBracket,
        residenceType: profile.residenceType,
        isFarmerFamily: profile.isFarmerFamily,
        isPwD: profile.isPwD,
        lastActiveAt: now,
      },
    });

    const res = NextResponse.json({
      status: "user",
      user: toPublicAuthUser(updated),
    });

    attachSessionCookie(
      res,
      {
        ...session,
        lastActiveAt: now.getTime(),
      },
      req
    );

    return res;
  } catch (err) {
    console.error("PATCH /api/auth/profile error:", err);
    return NextResponse.json(
      { error: "Could not save profile details." },
      { status: 500 }
    );
  }
}
