import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Rutas que solo redirigen al CRM: sin valor para indexar.
      disallow: ["/app", "/login", "/workspace"],
    },
    sitemap: "https://gvintell.com/sitemap.xml",
  };
}
