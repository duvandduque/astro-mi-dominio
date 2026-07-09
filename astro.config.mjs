// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
	site: "https://www.duvanduque.com",
	integrations: [mdx(), sitemap()],
	adapter: cloudflare({
		platformProxy: {
			enabled: true,
		},
		routes: {
			extend: {
				exclude: [{ pattern: "/sitemap-index.xml" }, { pattern: "/sitemap-*.xml" }],
			},
		},
	}),
});
