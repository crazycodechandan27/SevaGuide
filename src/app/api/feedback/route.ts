import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

const ALLOWED_ISSUE_TYPES = new Set([
  "outdated-info",
  "broken-link",
  "incorrect-docs",
  "other",
]);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const serviceId = String(body.serviceId ?? "").trim();
    const issueType = String(body.issueType ?? "other").trim();
    const description = String(body.description ?? "").trim();
    const locale = body.locale === "kn" ? "kn" : "en";

    if (!serviceId || !description || description.length < 10) {
      return NextResponse.json(
        { error: "Please provide a serviceId and a description of at least 10 characters." },
        { status: 400 }
      );
    }

    const normalizedType = ALLOWED_ISSUE_TYPES.has(issueType)
      ? issueType
      : "other";

    if (!prisma) {
      return NextResponse.json(
        {
          saved: false,
          mode: "local-demo",
          message:
            "Feedback validated. Connect DATABASE_URL in .env to persist citizen reports to PostgreSQL.",
        },
        { status: 202 }
      );
    }

    const report = await prisma.serviceFeedback.create({
      data: {
        serviceId,
        issueType: normalizedType,
        description: description.slice(0, 1000),
        locale,
      },
    });

    return NextResponse.json(
      { saved: true, id: report.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/feedback failed:", error);
    return NextResponse.json(
      { error: "Failed to submit feedback" },
      { status: 500 }
    );
  }
}
