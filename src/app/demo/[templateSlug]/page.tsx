import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDemoInvitationData } from "@/lib/demo-data";
import { InvitationRenderer } from "@/components/invitation/InvitationRenderer";
import { sanitizeText } from "@/lib/validation";
import type { TemplateSlug } from "@/types/database";

const ALLOWED_DEMOS = new Set<TemplateSlug>([
  "eternal-classic",
  "romantic-blossom",
  "modern-minimalist",
  "royal-javanese",
  "islamic-emerald",
  "botanical-garden",
  "sundanese",
  "beach-tropical",
  "dark-luxury",
]);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ templateSlug: string }>;
}): Promise<Metadata> {
  const { templateSlug } = await params;
  if (!ALLOWED_DEMOS.has(templateSlug as TemplateSlug)) {
    return { title: "Demo Tidak Ditemukan" };
  }
  const data = getDemoInvitationData(templateSlug as TemplateSlug);
  return {
    title: `Live Demo — ${data.invitation.title}`,
    description: data.invitation.meta_description || undefined,
    openGraph: {
      title: data.invitation.title,
      description: data.invitation.meta_description || undefined,
      images: data.invitation.og_image_url
        ? [{ url: data.invitation.og_image_url, width: 1200, height: 630 }]
        : undefined,
    },
  };
}

export default async function DemoTemplatePage({
  params,
  searchParams,
}: {
  params: Promise<{ templateSlug: string }>;
  searchParams: Promise<{ to?: string }>;
}) {
  const { templateSlug } = await params;
  const { to } = await searchParams;

  if (!ALLOWED_DEMOS.has(templateSlug as TemplateSlug)) {
    notFound();
  }

  const guestName = to ? sanitizeText(to, 80) : "Bapak/Ibu/Saudara/i";
  const data = getDemoInvitationData(templateSlug as TemplateSlug, guestName);

  return <InvitationRenderer data={data} showDemoBar />;
}
