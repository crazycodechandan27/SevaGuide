import { NextRequest, NextResponse } from "next/server";
import { attachSessionCookie } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const now = Date.now();
  const res = NextResponse.json({ status: "guest", user: null });
  attachSessionCookie(
    res,
    {
      mode: "guest",
      issuedAt: now,
      lastActiveAt: now,
    },
    req
  );
  return res;
}
