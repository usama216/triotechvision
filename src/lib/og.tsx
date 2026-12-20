import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Shared OG card in the social-post style: navy, teal glow, two-tone headline, mono baseline. */
export function renderOg({ kicker, line1, line2 }: { kicker: string; line1: string; line2: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          color: "#eef2f6",
          backgroundColor: "#05080e",
          backgroundImage:
            "radial-gradient(circle at 78% -10%, rgba(43,179,168,0.38), transparent 55%), radial-gradient(circle at 0% 110%, rgba(61,127,181,0.28), transparent 50%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg width="46" height="37" viewBox="0 0 100 80">
              <path d="M0 0h34l16 30L50 80z" fill="#2bb3a8" />
              <path d="M100 0H66L50 30v50z" fill="#3d7fb5" />
              <path d="M34 0h32L50 30z" fill="#1a5d7a" />
            </svg>
            <span style={{ fontSize: 24, fontWeight: 700, letterSpacing: 4 }}>TRIOTECH VISION</span>
          </div>
          <span style={{ fontSize: 20, letterSpacing: 5, color: "#52d8ca" }}>{kicker.toUpperCase()}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 800, lineHeight: 0.98, letterSpacing: -4 }}>
          <span>{line1}</span>
          <span style={{ color: "#52d8ca" }}>{line2}</span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, letterSpacing: 5, color: "rgba(238,242,246,0.55)" }}>
          <span>ECOMMERCE ADS · UGC · SHORT-FORM · PODCAST · YOUTUBE</span>
          <span style={{ color: "rgba(238,242,246,0.85)" }}>TURNING VISION INTO IMPACT</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
