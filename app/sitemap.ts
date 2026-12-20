export const dynamic = "force-static";
import type { MetadataRoute } from "next";

const paths = ["", "/brands", "/about"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({ url: `https://www.pourik.com${p}` }));
}
