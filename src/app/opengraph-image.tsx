import { ImageResponse } from "next/og";

export const alt = "Belful: video production, TVC and live streaming agency in Dhaka";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(circle at 20% 10%, #4a3512 0%, #0a0a0b 55%), #0a0a0b",
          color: "#f3efe7",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 6, color: "#e6b450" }}>BELFUL · DHAKA</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, lineHeight: 1, fontWeight: 700, letterSpacing: -3 }}>
          <span>We make brands</span>
          <span style={{ color: "#e6b450" }}>move on screen.</span>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#a3a09a" }}>TVC · Brand films · Live streaming · Events · Weddings</div>
      </div>
    ),
    size,
  );
}
