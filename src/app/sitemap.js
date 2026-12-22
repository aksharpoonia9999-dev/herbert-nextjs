import { SITE } from "@/utils/site";

export default function sitemap() {
  return ["/", "/sources"].map((path) => ({
    url: new URL(path, SITE.url).href,
  }));
}
