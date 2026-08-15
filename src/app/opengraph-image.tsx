import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Flora Jardim — Flores, Plantas e Jardinagem";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#22422c",
          color: "#ffffff",
          fontFamily: "Georgia, 'Times New Roman', serif",
          padding: 48,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
            fontSize: 40,
            color: "#9cc8a5",
            marginBottom: 24,
          }}
        >
          <span>🌷</span>
          <span>🌿</span>
          <span>🪴</span>
        </div>
        <div style={{ display: "flex", fontSize: 72, fontWeight: 700, letterSpacing: -1 }}>
          Flora Jardim
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            fontSize: 28,
            marginTop: 20,
            color: "#d7e6da",
            textAlign: "center",
          }}
        >
          <span>Flores, plantas, vasos e jardinagem para deixar sua casa</span>
          <span>mais bonita e cheia de vida.</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
