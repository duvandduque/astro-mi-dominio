import { defineMiddleware } from "astro/middleware";

// Force canonical: redirect apex to www + trailing slash in a single 301
export const onRequest = defineMiddleware((context, next) => {
	const host = context.request.headers.get("host") || "";
	const url = new URL(context.request.url);

	// Only apply redirect in production (not local dev)
	const isProdHost = host === "duvanduque.com" || host === "www.duvanduque.com";
	if (!isProdHost) {
		return next();
	}

	// Skip static assets, worker internals and files with extension
	const isAsset =
		url.pathname.startsWith("/_") ||
		url.pathname.startsWith("/fonts/") ||
		/\.[a-z0-9]+$/i.test(url.pathname);
	if (isAsset) {
		return next();
	}

	const needsHost = host === "duvanduque.com";
	let newPathname = url.pathname;
	if (newPathname !== "/" && !newPathname.endsWith("/")) {
		newPathname = `${newPathname}/`;
	}

	if (needsHost || newPathname !== url.pathname) {
		const newUrl = new URL(newPathname, "https://www.duvanduque.com");
		newUrl.search = url.search;
		return Response.redirect(newUrl, 301);
	}

	return next();
});
