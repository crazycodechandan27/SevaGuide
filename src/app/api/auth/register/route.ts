import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import {
  attachSessionCookie,
  hashPassword,
  sanitizeProfileInput,
  toPublicAuthUser,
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
    };

    const rawName = typeof body.name === "string" ? body.name.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (rawName.length < 2 || rawName.length > 40) {
      return NextResponse.json(
        { error: "Name must be between 2 and 40 characters." },
        { status: 400 }
      );
    }

    if (password.length < 4 || password.length > 100) {
      return NextResponse.json(
        { error: "Password must be at least 4 characters long." },
        { status: 400 }
      );
    }

    const username = rawName.toLowerCase();
    const existing = await prisma.userAccount.findUnique({
      where: { username },
    });

    if (existing) {
      return NextResponse.json(
        { error: "An account with this name already exists. Please log in or choose another name." },
        { status: 409 }
      );
    }

    const profile = sanitizeProfileInput(body.profile);
    const now = new Date();

    const created = await prisma.userAccount.create({
      data: {
        username,
        displayName: rawName,
        passwordHash: hashPassword(password),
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

    const res = NextResponse.json(
      {
        status: "user",
        user: toPublicAuthUser(created),
      },
      { status: 201 }
    );

    attachSessionCookie(
      res,
      {
        mode: "user",
        userId: created.id,
        displayName: created.displayName,
        issuedAt: now.getTime(),
        lastActiveAt: now.getTime(),
      },
      req
    );

    return res;
  } catch (err) {
    console.error("POST /api/auth/register error:", err);
    return NextResponse.json(
      { error: "Failed to create account. Please try again." },
      { status: 500 }
    );
  }
}
