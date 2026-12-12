import type { MetadataRoute } from "next";
import { siteConfig } from "@/data";

export default function robots(): MetadataRoute.Robots {
  return siteConfig.indexable
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteConfig.url}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/" } };
}
