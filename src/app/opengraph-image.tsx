import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0a0e14",
          color: "#eef0f4",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#818cf8", letterSpacing: 2 }}>
          DATA ENGINEER · AI/ML ENGINEER
        </div>
        <div style={{ fontSize: 72, fontWeight: 600, marginTop: 24 }}>
          Shreyansh Pandey
        </div>
        <div style={{ fontSize: 28, color: "#8b93a3", marginTop: 24, maxWidth: 900 }}>
          Building distributed data platforms and RAG / LLM systems.
        </div>
      </div>
    ),
    { ...size },
  );
}
