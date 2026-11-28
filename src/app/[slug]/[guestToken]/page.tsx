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
  params: Promise<{ slug: string; guestToken: string }>;
}): Promise<Metadata> {
  const { slug, guestToken } = await params;
  if (RESERVED_SLUGS.has(slug.toLowerCase())) {
    return { title: "Halaman Tidak Ditemukan" };
  }

  const data = await fetchPublicInvitation(slug, { guestToken });
  if (!data) {
    return {
      title: "Undangan Tidak Ditemukan",
      robots: { index: false, follow: false },
    };
  }

  const siteUrl = getSiteUrl();
  const formattedDate = formatIndonesianDate(data.invitation.wedding_date);
  const title =
    data.invitation.meta_title ||
    `Undangan Pernikahan ${data.couple.groom_name} & ${data.couple.bride_name}`;
  const personalIntro =
    data.guestContext.display_name !== "Bapak/Ibu/Saudara/i"
      ? `Kepada Yth. ${data.guestContext.display_name} — `
      : "";
  const description = `${personalIntro}${
    data.invitation.meta_description ||
    `Kami mengundang Anda merayakan hari bahagia ${data.couple.groom_name} & ${data.couple.bride_name} pada ${formattedDate}.`
  }`;

  const fallbackOg = `${siteUrl}/api/og?couple=${encodeURIComponent(
    `${data.couple.groom_name} & ${data.couple.bride_name}`
  )}&date=${encodeURIComponent(formattedDate)}`;

  const ogImage =
    data.invitation.og_image_url || data.invitation.hero_image_url || fallbackOg;

  return {
    title,
    description,
    robots: { index: false, follow: false }, // Keep personalized guest URLs out of search engines
    openGraph: {
      type: "website",
      url: `${siteUrl}/${data.invitation.slug}/${guestToken}`,
      title,
      description,
      siteName: "Eternal Moments",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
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

export default async function PersonalizedGuestInvitationPage({
  params,
}: {
  params: Promise<{ slug: string; guestToken: string }>;
}) {
  const { slug, guestToken } = await params;

  if (RESERVED_SLUGS.has(slug.toLowerCase())) {
    notFound();
  }

  const data = await fetchPublicInvitation(slug, {
    guestToken,
    incrementView: true,
  });

  if (!data) {
    notFound();
  }

  return <InvitationRenderer data={data} />;
}
