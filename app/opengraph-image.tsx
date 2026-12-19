import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name}, ${profile.title}`;

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f3f1ec", color: "#151412", padding: 72 }}>
        <div style={{ width: 96, height: 16, background: "#2437d6" }} />
        <div style={{ display: "flex", flexDirection: "column", fontSize: 108, lineHeight: 1, letterSpacing: -4 }}>
          <span>Somtochukwu</span>
          <span>Samuel Ojukwu</span>
        </div>
        <div style={{ display: "flex", fontSize: 34 }}>{profile.title}</div>
      </div>
    ),
    size,
  );
}
