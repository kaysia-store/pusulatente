import { ImageResponse } from "next/og";
import { getSettings } from "@/lib/data";

export const alt = "Pusula Tente";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const settings = await getSettings();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          background: "#142033",
          color: "#f3eee6",
          padding: "72px",
        }}
      >
        <div style={{ fontSize: 24, letterSpacing: 6, color: "#c5e6f6" }}>
          {settings.company_name.toLocaleUpperCase("tr-TR")}
        </div>
        <div style={{ fontSize: 68, marginTop: 18, lineHeight: 1.05, maxWidth: 920 }}>
          {settings.hero_title}
        </div>
      </div>
    ),
    { ...size },
  );
}
