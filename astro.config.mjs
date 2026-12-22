import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://ochsenbein.red",
  integrations: [
    mdx(),
    sitemap({ filter: (page) => !page.endsWith("/imprint/") }),
  ],
});
