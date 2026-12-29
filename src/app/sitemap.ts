import { routes } from "@/lib/products";
import { site, locales } from "@/lib/site";
export default function sitemap() {
  return locales.flatMap((l) =>
    routes(l).map((k) => ({ url: site + "/" + l + (k ? "/" + k : "") })),
  );
}
