import { ImageResponse } from "next/og";
import { site } from "@/content/site";
export const alt = "Effiong Victory Edikan: business operations, executive support, project management and workflow automation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OG() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#1534b8", color: "#fff", padding: 72 }}>
      <div style={{ display: "flex", fontSize: 124, lineHeight: 0.95, letterSpacing: -4, maxWidth: 1050 }}>{site.name}</div>
      <div style={{ display: "flex", flexDirection: "column", borderTop: "6px solid #ff9472", paddingTop: 28, fontSize: 36, color: "#dbe3ff" }}><span>{site.headline.slice(0, 2).join(", ")}</span><span>{site.headline.slice(2).join(", ")}</span></div>
    </div>, size);
}
