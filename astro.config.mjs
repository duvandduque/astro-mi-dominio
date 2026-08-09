// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
	site: "https://www.duvanduque.com",
	trailingSlash: "always", // normalize all URLs with trailing slash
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
