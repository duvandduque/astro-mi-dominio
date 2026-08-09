import { defineMiddleware } from "astro/middleware";

// Force canonical: redirect non-www to www (301 permanent)
export const onRequest = defineMiddleware((context, next) => {
	const host = context.request.headers.get("host") || "";
	const url = new URL(context.request.url);

	if (host.startsWith("duvanduque.com")) {
		// Build www URL and preserve path + query
		const newUrl = new URL(url.pathname, "https://www.duvanduque.com");
		newUrl.search = url.search;
		return Response.redirect(newUrl, 301);
	}

	return next();
});
