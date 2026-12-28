import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = "Notion Expert · Notion templates coming soon";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "70px 80px",
          background: "#FDFCFA",
          backgroundImage: "linear-gradient(rgba(14,14,14,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(14,14,14,0.06) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          color: "#0E0E0E",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 30, fontWeight: 700 }}>
          <div style={{ display: "flex", padding: "8px 22px", borderRadius: 999, border: "3px solid #0E0E0E", background: "#fff" }}>🎓 {site.domain}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 40, fontSize: 84, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
          <span>Notion templates</span>
          <span style={{ display: "flex" }}>
            <span style={{ background: "linear-gradient(90deg,#F8C8D4,#E6D3F2,#C7DCFF)", borderRadius: 18, padding: "0 16px", marginLeft: -16 }}>coming soon ✨</span>
          </span>
        </div>
        <div style={{ display: "flex", marginTop: 34, fontSize: 30, color: "#45433E" }}>Content calendars · SEO planners · Client portals · Launch trackers · SOPs</div>
      </div>
    ),
    size,
  );
}
