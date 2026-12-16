import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
	const recursos = (await getCollection('recursos')).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.id.localeCompare(b.id),
	);

	const lines = [
		'# Duvan Duque — duvanduque.com',
		'',
		'> Sitio personal de Duvan Duque, Platform Engineer (MLOps, DataOps, infraestructura multicloud).',
		'> Incluye guías con códigos de referido de plataformas de inversión disponibles en Colombia.',
		'',
		'## Códigos de referido de inversión',
		'',
		...recursos.map((r) => {
			const url = new URL(`recursos/${r.id}/`, site).href;
			const codigo =
				r.data.referralCode && !r.data.description.includes(r.data.referralCode)
					? ` Código: ${r.data.referralCode}.`
					: '';
			return `- [${r.data.title}](${url}): ${r.data.description}${codigo}`;
		}),
		'',
		'## Páginas',
		'',
		`- [Recursos](${new URL('recursos/', site).href}): índice de códigos de referido y bonos de bienvenida`,
		`- [Sobre mí](${new URL('about/', site).href}): perfil profesional de Duvan Duque`,
		'',
		'## Aviso',
		'',
		'Los enlaces de la sección de recursos son de referido. Nada de lo publicado es asesoría financiera.',
		'',
	];

	// BOM para que los navegadores detecten UTF-8 aunque el header pierda el charset
	return new Response('﻿' + lines.join('\n'), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
