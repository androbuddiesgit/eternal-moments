import { ImageResponse } from "next/og";
import { TEMPLATE_REGISTRY } from "@/lib/templates";

export const runtime = "edge";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const couple = (searchParams.get("couple") || "Eternal Moments").slice(0, 60);
  const date = (searchParams.get("date") || "Digital Wedding Invitation").slice(
    0,
    60
  );

  // Template-aware palette: ?template=<slug> renders the OG card in that
  // template's own colors instead of always using Eternal Classic ivory/gold.
  const tpl = TEMPLATE_REGISTRY.find(
    (t) => t.slug === searchParams.get("template")
  );
  const palette = tpl?.config.palette ?? ["#F8F5EF", "#E8D9C5"];
  const accent = tpl?.accent_color ?? "#B99A63";
  const bgFrom = palette[0] ?? "#F8F5EF";
  const bgTo = palette[1] ?? "#E8D9C5";
  const ink = palette[3] ?? "#44382F";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: `linear-gradient(135deg, ${bgFrom} 0%, ${bgTo} 100%)`,
          color: ink,
          padding: "60px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "28px",
            border: `2px solid ${accent}`,
            display: "flex",
          }}
        />
        <div
          style={{
            fontSize: 22,
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: accent,
            marginBottom: 24,
          }}
        >
          THE WEDDING INVITATION
        </div>
        <div
          style={{
            fontSize: 78,
            fontStyle: "italic",
            fontWeight: 500,
            textAlign: "center",
            lineHeight: 1.1,
            marginBottom: 24,
          }}
        >
          {couple}
        </div>
        <div
          style={{
            width: 120,
            height: 2,
            backgroundColor: accent,
            marginBottom: 24,
          }}
        />
        <div
          style={{
            fontSize: 26,
            letterSpacing: "0.14em",
            color: ink,
          }}
        >
          {date}
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 48,
            fontSize: 18,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: accent,
          }}
        >
          ETERNAL MOMENTS
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
