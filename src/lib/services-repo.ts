import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/db";
import { SERVICES, getFeaturedServices as getLocalFeatured, getServiceBySlug as getLocalBySlug, searchServices as searchLocalServices } from "@/data/services";
import type {
  EligibilityCriterion,
  GovernmentService,
  ServiceCategory,
  ServiceDocument,
  ServiceStep,
} from "@/types/service";
import type { GovernmentService as PrismaServiceRow } from "@prisma/client";

function mapDbRowToService(row: PrismaServiceRow): GovernmentService {
  const localEnrichment = getLocalBySlug(row.slug);
  return {
    id: row.id,
    slug: row.slug,
    title: { en: row.titleEn, kn: row.titleKn },
    category: row.categoryId as ServiceCategory,
    shortDescription: { en: row.shortDescEn, kn: row.shortDescKn },
    fullDescription: { en: row.fullDescEn, kn: row.fullDescKn },
    eligibility: row.eligibility as unknown as EligibilityCriterion[],
    documents: row.documents as unknown as ServiceDocument[],
    applicationSteps: row.applicationSteps as unknown as ServiceStep[],
    beforeYouApply: localEnrichment?.beforeYouApply,
    accessInfo: localEnrichment?.accessInfo,
    officialPortalUrl: row.officialPortalUrl,
    officialPortalName: {
      en: row.officialPortalNameEn,
      kn: row.officialPortalNameKn,
    },
    source: {
      name: { en: row.sourceNameEn, kn: row.sourceNameKn },
      url: row.sourceUrl,
    },
    lastVerifiedDate: row.lastVerifiedDate.toISOString().split("T")[0],
    isVerified: row.isVerified,
    isFeatured: row.isFeatured,
    tags: {
      en: row.tagsEn,
      kn: row.tagsKn,
    },
  };
}

export const fetchAllServices = unstable_cache(
  async (): Promise<GovernmentService[]> => {
    if (!prisma) return SERVICES;
    try {
      const rows = await prisma.governmentService.findMany({
        orderBy: [{ isFeatured: "desc" }, { titleEn: "asc" }],
      });
      return rows.length > 0 ? rows.map(mapDbRowToService) : SERVICES;
    } catch {
      return SERVICES;
    }
  },
  ["sevaguide-all-services"],
  { revalidate: 300, tags: ["services"] }
);

export const fetchFeaturedServices = unstable_cache(
  async (): Promise<GovernmentService[]> => {
    if (!prisma) return getLocalFeatured();
    try {
      const rows = await prisma.governmentService.findMany({
        where: { isFeatured: true },
        orderBy: { titleEn: "asc" },
      });
      return rows.length > 0 ? rows.map(mapDbRowToService) : getLocalFeatured();
    } catch {
      return getLocalFeatured();
    }
  },
  ["sevaguide-featured-services"],
  { revalidate: 300, tags: ["services"] }
);

export const fetchServiceBySlug = unstable_cache(
  async (slug: string): Promise<GovernmentService | undefined> => {
    if (!prisma) return getLocalBySlug(slug);
    try {
      const row = await prisma.governmentService.findUnique({
        where: { slug },
      });
      return row ? mapDbRowToService(row) : getLocalBySlug(slug);
    } catch {
      return getLocalBySlug(slug);
    }
  },
  ["sevaguide-service-by-slug"],
  { revalidate: 300, tags: ["services"] }
);

export async function queryServices(options: {
  q?: string;
  category?: string;
  page?: number;
  limit?: number;
}): Promise<{
  services: GovernmentService[];
  total: number;
  page: number;
  limit: number;
  source: "database" | "local-fallback";
}> {
  const q = (options.q ?? "").trim();
  const category = options.category && options.category !== "all" ? options.category : undefined;
  const page = Math.max(1, options.page ?? 1);
  const limit = Math.min(100, Math.max(1, options.limit ?? 24));

  if (prisma) {
    try {
      const where = {
        ...(category ? { categoryId: category } : {}),
        ...(q
          ? {
              OR: [
                { titleEn: { contains: q, mode: "insensitive" as const } },
                { titleKn: { contains: q, mode: "insensitive" as const } },
                { shortDescEn: { contains: q, mode: "insensitive" as const } },
                { shortDescKn: { contains: q, mode: "insensitive" as const } },
                { fullDescEn: { contains: q, mode: "insensitive" as const } },
                { fullDescKn: { contains: q, mode: "insensitive" as const } },
                { tagsEn: { has: q.toLowerCase() } },
                { tagsKn: { has: q.toLowerCase() } },
              ],
            }
          : {}),
      };

      const [total, rows] = await Promise.all([
        prisma.governmentService.count({ where }),
        prisma.governmentService.findMany({
          where,
          orderBy: [{ isFeatured: "desc" }, { titleEn: "asc" }],
          skip: (page - 1) * limit,
          take: limit,
        }),
      ]);

      return {
        services: rows.map(mapDbRowToService),
        total,
        page,
        limit,
        source: "database",
      };
    } catch {
      // Fall through to local data if DB is unreachable
    }
  }

  let local = searchLocalServices(q);
  if (category) {
    local = local.filter((s) => s.category === category);
  }
  const total = local.length;
  const paged = local.slice((page - 1) * limit, page * limit);

  return {
    services: paged,
    total,
    page,
    limit,
    source: "local-fallback",
  };
}
