import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { fetchAllServices } from "@/lib/services-repo";
import { ForYouClient } from "@/components/auth/ForYouClient";

interface ForYouPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: ForYouPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "nav" });
  return {
    title: t("forYou"),
  };
}

export default async function ForYouPage({ params }: ForYouPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const services = await fetchAllServices();
  return <ForYouClient services={services} />;
}
