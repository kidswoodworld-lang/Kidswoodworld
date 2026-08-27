import { siteConfig } from "@/data/siteConfig";

export default function sitemap() {
  const routes = ["", "/about", "/projects", "/materials", "/faq", "/contact"].map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
  return routes;
}
