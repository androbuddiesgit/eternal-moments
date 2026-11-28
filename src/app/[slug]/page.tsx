import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchPublicInvitation } from "@/lib/data/public-invitation";
import { InvitationRenderer } from "@/components/invitation/InvitationRenderer";
import { RESERVED_SLUGS } from "@/lib/validation";
import { formatIndonesianDate, getSiteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (RESERVED_SLUGS.has(slug.toLowerCase())) {
    return { title: "Halaman Tidak Ditemukan" };
  }

  const data = await fetchPublicInvitation(slug);
  if (!data) {
    return {
      title: "Undangan Tidak Ditemukan",
      robots: { index: false, follow: false },
    };
  }

  const siteUrl = getSiteUrl();
  const title =
    data.invitation.meta_title ||
    `The Wedding of ${data.couple.groom_name} & ${data.couple.bride_name}`;
  const formattedDate = formatIndonesianDate(data.invitation.wedding_date);
  const description =
    data.invitation.meta_description ||
    `Dengan penuh sukacita kami mengundang Anda merayakan pernikahan ${data.couple.groom_full_name} & ${data.couple.bride_full_name} pada ${formattedDate}.`;

  const fallbackOg = `${siteUrl}/api/og?couple=${encodeURIComponent(
    `${data.couple.groom_name} & ${data.couple.bride_name}`
  )}&date=${encodeURIComponent(formattedDate)}`;

  const ogImage =
    data.invitation.og_image_url || data.invitation.hero_image_url || fallbackOg;
  // Only the generated /api/og fallback is actually 1200x630 — a user or
  // Unsplash photo has its own aspect ratio, so don't declare dimensions
  // for it or scrapers will crop it unpredictably.
  const isGeneratedOg =
    !data.invitation.og_image_url && !data.invitation.hero_image_url;

  return {
    title,
    description,
    openGraph: {
      type: "website",
      url: `${siteUrl}/${data.invitation.slug}`,
      title,
      description,
      siteName: "Eternal Moments",
      images: [
        {
          url: ogImage,
          ...(isGeneratedOg ? { width: 1200, height: 630 } : {}),
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function PublicInvitationPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ to?: string }>;
}) {
  const { slug } = await params;
  const { to } = await searchParams;

  if (RESERVED_SLUGS.has(slug.toLowerCase())) {
    notFound();
  }

  const data = await fetchPublicInvitation(slug, {
    queryGuestName: to,
    incrementView: true,
  });

  if (!data) {
    notFound();
  }

  return <InvitationRenderer data={data} />;
}
