import type { APIRoute } from 'astro';

// Bots de busqueda e IA (SEO agentico): permitidos explicitamente.
// El bloqueo/permiso generico ya lo cubre "User-agent: *".
const AI_BOTS = [
	'GPTBot',
	'OAI-SearchBot',
	'ChatGPT-User',
	'ClaudeBot',
	'anthropic-ai',
	'PerplexityBot',
	'Perplexity-User',
	'Google-Extended',
	'Applebot-Extended',
	'CCBot',
];

export const GET: APIRoute = ({ site }) => {
	const lines = [
		'User-agent: *',
		'Allow: /',
		'',
		...AI_BOTS.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', '']),
		`Sitemap: ${new URL('sitemap-index.xml', site)}`,
		`# Contexto para agentes: ${new URL('llms.txt', site)}`,
		'',
	];
	return new Response(lines.join('\n'), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
