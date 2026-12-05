import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/account/", "/skills/admin", "/cart", "/sign-in", "/sign-up"],
    },
    sitemap: new URL("/sitemap.xml", getSiteUrl()).toString(),
  };
}
