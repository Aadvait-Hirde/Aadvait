import { ImageResponse } from "next/og";

export const alt =
  "Aadvait Hirde — Software Engineer, Co-Founder & AI Security Researcher";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 84px",
        backgroundColor: "#fdfbf8",
        backgroundImage:
          "linear-gradient(180deg, #fdfbf8 0%, #fdfbf8 44%, #fde9d6 70%, #f6b296 86%, #dc8094 100%)",
        color: "#1f1916",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "10px",
              backgroundColor: "#1f1916",
              color: "#fdfbf8",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            A
          </div>
          <span
            style={{
              fontSize: "22px",
              fontWeight: 500,
              color: "#433a35",
              letterSpacing: "-0.015em",
            }}
          >
            aadvait.com
          </span>
        </div>

        <span
          style={{
            fontSize: "18px",
            color: "#766a62",
            fontFamily: "monospace",
          }}
        >
          Bloomington, IN
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        <div
          style={{
            fontSize: "64px",
            fontWeight: 600,
            letterSpacing: "-0.035em",
            lineHeight: 1.05,
            color: "#1f1916",
          }}
        >
          Aadvait Hirde
        </div>
        <div
          style={{
            fontSize: "28px",
            fontWeight: 400,
            color: "#433a35",
            lineHeight: 1.4,
            maxWidth: "920px",
          }}
        >
          Software Engineer, Co-Founder of CloudShield &amp; AI Cybersecurity
          Researcher at Indiana University Bloomington.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "28px",
          fontSize: "18px",
          color: "#433a35",
          fontFamily: "monospace",
        }}
      >
        <span>CloudShield</span>
        <span>·</span>
        <span>IEEE SAGAI &apos;26</span>
        <span>·</span>
        <span>NSF CICI &amp; Safe-OSE</span>
        <span>·</span>
        <span>ex-Oracle &amp; IBM</span>
      </div>
    </div>,
    { ...size },
  );
}
