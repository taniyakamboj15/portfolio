import { ImageResponse } from "next/og";

export const alt = "Taniya Kamboj — Full-Stack & AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: "64px 72px",
          backgroundColor: "#111111",
          color: "#f4efe6",
          fontFamily: "sans-serif",
          border: "2px solid rgba(244,239,230,0.12)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 9999,
                backgroundColor: "#e54826",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: 20,
              }}
            >
              TK
            </div>
            <span style={{ fontSize: 24, color: "#b9b2a8" }}>taniya.dev</span>
          </div>
          <span
            style={{
              fontSize: 18,
              color: "#e54826",
              border: "1px solid rgba(229,72,38,0.45)",
              padding: "8px 18px",
              borderRadius: 9999,
            }}
          >
            Full-Stack &amp; GenAI
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <span style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.02 }}>
            Taniya Kamboj
          </span>
          <span style={{ fontSize: 42, color: "#e54826", fontWeight: 600 }}>
            Full-Stack &amp; GenAI Engineer
          </span>
          <span style={{ fontSize: 24, color: "#b9b2a8", marginTop: 8 }}>
            React Flow (50+ Nodes) · Next.js · FastAPI · LangChain · Pinecone RAG · n8n
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 18,
            color: "#8b857c",
            borderTop: "1px solid rgba(244,239,230,0.12)",
            paddingTop: 22,
          }}
        >
          <span>Associate Software Engineer @ 75way Technologies</span>
          <span>github.com/taniyakamboj15</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
