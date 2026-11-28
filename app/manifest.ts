import type { MetadataRoute } from "next";
import { getSettings } from "@/lib/data";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const settings = await getSettings();
  return {
    name: settings.company_name,
    short_name: settings.company_name,
    description: settings.seo_description,
    start_url: "/",
    display: "standalone",
    background_color: "#faf7f2",
    theme_color: "#142033",
    lang: "tr",
  };
}
