import { ImageResponse } from "next/og";

import { site } from "@/content/site";

export const alt = site.title;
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
          justifyContent: "space-between",
          background: "#12160f",
          color: "#ebefe5",
          padding: 72,
          border: "16px solid #ffb224",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: "#ffb224" }}>{`${site.handle}@portfolio:~$ whoami`}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 700 }}>{site.name}</div>
          <div style={{ display: "flex", fontSize: 44, marginTop: 16 }}>
            AI agents and the web apps around them
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#9aa590" }}>{`${site.role} · ${site.location}`}</div>
      </div>
    ),
    size,
  );
}
