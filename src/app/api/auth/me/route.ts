import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import {
  attachSessionCookie,
  clearSessionCookie,
  SESSION_COOKIE_NAME,
  toPublicAuthUser,
  verifySessionToken,
} from "@/lib/auth";
import { INACTIVITY_TIMEOUT_MS } from "@/types/auth";

export async function GET(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = verifySessionToken(token);

  if (!session) {
    const res = NextResponse.json({ status: "unauthenticated", user: null });
    if (token) clearSessionCookie(res, req);
    return res;
  }

  const now = Date.now();

  if (session.mode === "guest") {
    const res = NextResponse.json({ status: "guest", user: null });
    attachSessionCookie(res, { ...session, lastActiveAt: now }, req);
    return res;
  }

  if (!prisma || !session.userId) {
    const res = NextResponse.json({ status: "unauthenticated", user: null });
    clearSessionCookie(res, req);
    return res;
  }

  try {
    const account = await prisma.userAccount.findUnique({
      where: { id: session.userId },
    });

    if (!account) {
      const res = NextResponse.json({ status: "unauthenticated", user: null });
      clearSessionCookie(res, req);
      return res;
    }

    // Enforce 18-day inactivity timeout on DB account record too
    if (now - account.lastActiveAt.getTime() > INACTIVITY_TIMEOUT_MS) {
      const res = NextResponse.json({
        status: "unauthenticated",
        user: null,
        expiredReason: "inactivity",
      });
      clearSessionCookie(res, req);
      return res;
    }

    const updated = await prisma.userAccount.update({
      where: { id: account.id },
      data: { lastActiveAt: new Date(now) },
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
        issuedAt: session.issuedAt,
        lastActiveAt: now,
      },
      req
    );
    return res;
  } catch (err) {
    console.error("GET /api/auth/me error:", err);
    return NextResponse.json({ status: "unauthenticated", user: null });
  }
}
