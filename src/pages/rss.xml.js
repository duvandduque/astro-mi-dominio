import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { SITE_TITLE, SITE_DESCRIPTION } from "../consts";

export async function GET(context) {
	const recursos = await getCollection("recursos");
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: recursos.map((recurso) => ({
			title: recurso.data.title,
			description: recurso.data.description,
			pubDate: recurso.data.pubDate,
			link: `/recursos/${recurso.id}/`,
		})),
	});
}
