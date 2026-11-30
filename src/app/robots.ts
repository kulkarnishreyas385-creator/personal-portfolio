import type { MetadataRoute } from "next";
import { socialsData } from "@/data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${socialsData.siteUrl.replace(/\/$/, "")}/sitemap.xml`,
  };
}
