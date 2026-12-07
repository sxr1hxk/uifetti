# Uifetti
> Interfaces, considered.

Uifetti is a navy-and-white component library for frontend makers. The project pairs a curated component showcase with a small, framework-light CSS starter and an experimental GitHub-based CLI scaffold.

**Website:** https://sxr1hxk.github.io/uifetti/  
**Repository:** https://github.com/sxr1hxk/uifetti  
**License:** MIT

## What's included
- index.html — editorial landing page
- components.html — searchable component collection with live previews and copyable markup
- docs.html — quick start, AI-agent context, accessibility and security notes
- pricing.html — free offering and clearly labelled planned premium tier
- faq.html — product, licensing and security FAQs
- assets/uifetti.css — shared responsive design system
- assets/site.js — small shared interactions
- packages/ui/ — portable CSS starter using the uf- class prefix
- bin/uifetti.js — small CLI scaffold command
- robots.txt, sitemap.xml, llms.txt, llms-full.txt — crawler and AI-readable discovery files

## Run locally
Open index.html directly, or serve the repository root with any static file server:

```sh
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## CLI scaffold
The CLI is not published to the npm registry. It can be invoked from the GitHub repository:

```sh
npx github:sxr1hxk/uifetti init
```

This copies the starter files into ./uifetti. Review the generated files before importing them into an application.

## Status and scope
This is an early public component-library release. The current collection contains twenty-four starter patterns and illustrative copy-ready HTML snippets. Premium is planned but is not available for purchase. There is no payment processing, account system, analytics backend or admin dashboard.

GitHub Pages is static hosting. A secure management dashboard must be implemented separately with server-side authentication and authorization; hiding a route or checking a password in browser JavaScript is not security.

## Contributions
Open a GitHub issue with a clear use case, desired behavior, accessibility considerations and any relevant references. Please do not submit copied proprietary assets or code without permission.
