# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal blog portfolio built with Astro 5, deployed on Cloudflare Workers as a static site. Positioned around MLOps, DataOps, and Platform Engineering topics.

## Commands

| Command | Action |
|---------|--------|
| `npm run dev` | Start dev server at localhost:4321 |
| `npm run build` | Build production site to `./dist/` |
| `npm run preview` | Preview build locally before deploying |
| `npm run deploy` | Deploy to Cloudflare Workers |
| `npm run check` | Run Astro build + TypeScript + Wrangler dry-run |
| `npm run astro -- <cmd>` | Run Astro CLI commands (e.g., `astro add`) |

## Architecture

- **Routing**: File-based routing in `src/pages/` - each `.astro` or `.md` file becomes a route
- **Content**: Blog posts live in `src/content/blog/` using Astro content collections with Markdown/MDX support
- **Components**: Reusable Astro components in `src/components/`
- **Layouts**: Page layouts in `src/layouts/`
- **Adapter**: `@astrojs/cloudflare` for Cloudflare Workers deployment with static asset handling
- **Integrations**: MDX for rich content, sitemap for SEO, RSS for feed generation

## Site Configuration

- Site URL configured in `astro.config.mjs` (currently `https://example.com` - update for production)
- Global site data in `src/consts.ts` (title: "Duvan Duque")
- Content schema defined in `src/content.config.ts` with title, description, pubDate, optional heroImage

## Brand Guidelines

- Focus on MLOps, DataOps, Platform Engineering topics
- Avoid Firebase or mobile development references
- Emphasize: infrastructure as code (Pulumi, Terraform), Kubernetes/GKE, LangChain, Cloud Run, multicloud governance
- Do NOT mention Vertex AI or OpenMetadata