import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/**
 * Data fixa: `new Date()` sem argumento torna a rota dinâmica e dispara
 * "unstable value while prerendering". Atualize ao mudar o conteúdo.
 */
const LAST_MODIFIED = new Date("2026-12-15");

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/servicos", priority: 0.9, changeFrequency: "monthly" },
    { path: "/portfolio", priority: 0.9, changeFrequency: "monthly" },
    { path: "/sobre", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contato", priority: 0.8, changeFrequency: "monthly" },
    { path: "/projetos/neuroboost", priority: 0.6, changeFrequency: "monthly" },
    { path: "/projetos/solarprime", priority: 0.6, changeFrequency: "monthly" },
    { path: "/projetos/jurisconnect", priority: 0.6, changeFrequency: "monthly" },
    { path: "/projetos/casaverde", priority: 0.6, changeFrequency: "monthly" },
  ];

  return routes.map((route) => ({
    url: `${SITE.url}${route.path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
