import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDemoInvitationData } from "@/lib/demo-data";
import { TEMPLATE_SLUGS } from "@/lib/templates";
import { InvitationRenderer } from "@/components/invitation/InvitationRenderer";
import { sanitizeText } from "@/lib/validation";
import type { TemplateSlug } from "@/types/database";

// Single source of truth for demo slugs — do not re-declare the list here.
const ALLOWED_DEMOS = new Set<TemplateSlug>(TEMPLATE_SLUGS);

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
      // No width/height: og_image_url is an Unsplash hero photo, not a
      // 1200x630 card — declaring 1200x630 makes scrapers crop it wrong.
      images: data.invitation.og_image_url
        ? [{ url: data.invitation.og_image_url }]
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
