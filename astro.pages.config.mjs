// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// Build estatico para GitHub Pages (sin adapter de Cloudflare).
// Misma config publica que astro.config.mjs: site www, trailingSlash e integraciones.
export default defineConfig({
	site: "https://www.duvanduque.com",
	trailingSlash: "always",
	output: "static",
	integrations: [mdx(), sitemap()],
});
