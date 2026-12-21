import { ImageResponse } from "next/og";

export const alt = "Renoun Studio: video production, TVC and live streaming agency in Dhaka";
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
          background: "radial-gradient(circle at 20% 10%, #01455c 0%, #061e28 55%), #061e28",
          color: "#f5fafb",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 6, color: "#ff6668" }}>RENOUN STUDIO · DHAKA</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, lineHeight: 1, fontWeight: 700, letterSpacing: -3 }}>
          <span>We make brands</span>
          <span style={{ color: "#ff6668" }}>move on screen.</span>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#a7c0c8" }}>TVC · Brand films · Live streaming · Events · Weddings</div>
      </div>
    ),
    size,
  );
}
