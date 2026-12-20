export const dynamic = "force-static";
import type { MetadataRoute } from "next";

const paths = ["", "/brands", "/about", "/contact", "/privacy", "/terms", "/disclaimer"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({ url: `https://www.pourik.com${p}` }));
}
