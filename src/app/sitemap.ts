import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteOrigin}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${siteOrigin}/prefab-home-finance`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteOrigin}/developer-finance`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteOrigin}/multi-dwelling-modular-developer-finance`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteOrigin}/guides/australian-bank-prefab-loan-policies-compared`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteOrigin}/guides/prefab-home-loan-off-site-payments`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteOrigin}/calculator/prefab-progress-payment-estimator`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteOrigin}/how-it-works`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteOrigin}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteOrigin}/faq`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteOrigin}/contact`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
