import { ImageResponse } from "next/og";

export const alt = "Prosper Idemudia — Full-Stack Web Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#111114",
        color: "#f8f8f6",
        padding: "64px 72px",
        fontFamily: "Arial, sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: "-175px",
          top: "-170px",
          width: "680px",
          height: "680px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(79, 88, 145, .32) 0%, rgba(79, 88, 145, 0) 67%)",
        }}
      />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "18px",
          fontSize: 26,
          letterSpacing: 3,
          textTransform: "uppercase",
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: "50%",
            background: "#d1a87b",
          }}
        />
        PROSPER IDEMUDIA
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            color: "#d1a87b",
            fontSize: 23,
            letterSpacing: 3,
            textTransform: "uppercase",
            marginBottom: 20,
          }}
        >
          Portfolio · Nigeria
        </div>
        <div
          style={{
            fontSize: 94,
            lineHeight: 1.02,
            fontWeight: 700,
            letterSpacing: -6,
            maxWidth: 1050,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div>Building digital</div>
          <div>experiences that work.</div>
        </div>
      </div>
      <div
        style={{
          width: "100%",
          height: 1,
          background: "rgba(255,255,255,.26)",
        }}
      />
    </div>,
    size,
  );
}
