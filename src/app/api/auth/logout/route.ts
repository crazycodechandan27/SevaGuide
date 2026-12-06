import { NextRequest, NextResponse } from "next/server";
import { clearSessionCookie } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const res = NextResponse.json({ status: "unauthenticated", user: null });
  clearSessionCookie(res, req);
  return res;
}
