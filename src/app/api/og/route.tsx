import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const couple = (searchParams.get("couple") || "Eternal Moments").slice(0, 60);
  const date = (searchParams.get("date") || "Digital Wedding Invitation").slice(
    0,
    60
  );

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
          background: "linear-gradient(135deg, #F8F5EF 0%, #E8D9C5 100%)",
          color: "#44382F",
          padding: "60px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "28px",
            border: "2px solid rgba(185, 154, 99, 0.55)",
            display: "flex",
          }}
        />
        <div
          style={{
            fontSize: 22,
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: "#967947",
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
            backgroundColor: "#B99A63",
            marginBottom: 24,
          }}
        />
        <div
          style={{
            fontSize: 26,
            letterSpacing: "0.14em",
            color: "#66574C",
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
            color: "#967947",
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
