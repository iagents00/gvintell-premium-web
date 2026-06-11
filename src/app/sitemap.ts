import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://gvintell.com",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://gvintell.com/contacto",
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: "https://gvintell.com/demo",
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
