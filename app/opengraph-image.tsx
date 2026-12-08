import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — Indian Wedding Platform`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * 1200×630 Open Graph / Twitter social sharing image.
 * Styled in Shaadi Junction's deep burgundy, warm ivory and antique gold palette.
 */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px",
          background: "linear-gradient(145deg, #2b0a13 0%, #4c1421 52%, #6e1f30 100%)",
          color: "#fbf7f0",
          position: "relative",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Inset gold frame */}
        <div
          style={{
            position: "absolute",
            inset: "22px",
            border: "1px solid rgba(212, 185, 138, 0.38)",
            borderRadius: "16px",
            display: "flex",
          }}
        />

        {/* Top row: mark + eyebrow */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <svg width="46" height="54" viewBox="0 0 40 48" fill="none">
              <path
                d="M6 46V24C6 15 13 11 20 5c7 6 14 10 14 19v22"
                stroke="#d4b98a"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 46V26c0-6 4-9 8-14 4 5 8 8 8 14v20"
                stroke="#d4b98a"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M3 46h34" stroke="#d4b98a" strokeWidth="1.7" strokeLinecap="round" />
              <circle cx="20" cy="1.9" r="1.7" fill="#d4b98a" />
              <circle cx="18.1" cy="35" r="3.6" stroke="#fbf7f0" strokeWidth="1.5" />
              <circle cx="21.9" cy="35" r="3.6" stroke="#fbf7f0" strokeWidth="1.5" />
            </svg>
            <div style={{ fontSize: "34px", letterSpacing: "0.02em", display: "flex" }}>
              <span>Shaadi&nbsp;</span>
              <span style={{ fontStyle: "italic", color: "#d4b98a" }}>Junction</span>
            </div>
          </div>

          <div
            style={{
              fontFamily: "sans-serif",
              fontSize: "14px",
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "#d4b98a",
              display: "flex",
            }}
          >
            All India
          </div>
        </div>

        {/* Center editorial lockup */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "66px",
              lineHeight: 1.08,
              color: "#fbf7f0",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            Indian Wedding Platform
          </div>
          <div
            style={{
              fontSize: "30px",
              fontStyle: "italic",
              color: "#ead9bf",
              display: "flex",
            }}
          >
            {site.tagline}
          </div>
        </div>

        {/* Bottom services strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(212, 185, 138, 0.3)",
            paddingTop: "22px",
            fontFamily: "sans-serif",
            fontSize: "18px",
            color: "rgba(251, 247, 240, 0.85)",
          }}
        >
          <div style={{ display: "flex", gap: "28px" }}>
            <span>Matrimonial Matchmaking</span>
            <span style={{ color: "#d4b98a" }}>·</span>
            <span>Wedding Planning &amp; Management</span>
            <span style={{ color: "#d4b98a" }}>·</span>
            <span>Vendor Discovery</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
