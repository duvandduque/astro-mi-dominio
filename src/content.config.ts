import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

const recursos = defineCollection({
	// Load Markdown files in the `src/content/recursos/` directory.
	loader: glob({ base: "./src/content/recursos", pattern: "**/*.{md,mdx}" }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		referralCode: z.string().optional(),
		referralUrl: z.string().url(),
		benefit: z.string().optional(),
		category: z.string().optional(),
		country: z.string().default("Colombia"),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		heroImage: z.string().optional(),
		faq: z
			.array(z.object({ q: z.string(), a: z.string() }))
			.optional(),
	}),
});

export const collections = { recursos };
