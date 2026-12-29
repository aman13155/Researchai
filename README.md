# ResearchAI 2.1

An independent, mobile-responsive rebuild of ResearchAI, with an evidence-first workflow and no paid AI API required.

## Features

- Paper discovery (Crossref and Europe PMC), saved paper library, citation formatting in seven styles, reference checking, paper analysis, research planner, notes.
- Literature review: study screening, evidence extraction, editable matrix and draft, CSV/Markdown/BibTeX exports.
- 15-tool suite: gap finder, local PDF search, journal finder, manuscript writer, citation network, dataset finder, PRISMA screening flow, novelty comparison, conference tracker, statistics, academic editor, LaTeX, saved-topic alerts, journal credibility audit, collaboration bundles.
- Mobile bottom navigation, responsive evidence cards, light/dark themes and workspace backup/restore.

## Local development
Requires Node.js 22 or later.
```sh
npm install
npm run build
npm test
npm run dev
```
Open http://localhost:4173. For Vercel import this repository and choose the **Other** framework preset. The build runs `npm run build` and serves `public`; `api/research.js` is a Node serverless function. No credentials are required to run the default features. An optional `SEMANTIC_SCHOLAR_API_KEY` may be set in Vercel to increase access to the Semantic Scholar API.

## Data sources and limitations

- Crossref REST, Europe PMC for bibliographic records; Europe PMC open-access scope is mainly biomedical. Searches can be incomplete.
- DOAJ for journal metadata and reported APCs; verify current quartiles, indexing, prices and suitability on official sites. Conference tracker stores user-verified dates/fees.
- Semantic Scholar for incoming citations and Crossref deposited DOI references. Source rate limits may affect availability.
- Hugging Face Hub for dataset metadata; check licenses and access terms at the dataset.
- PDF.js (Apache-2.0) reads text locally, up to 50 MB and 200 pages. It retrieves matching excerpts with PDF page numbers. OCR and generative answers are not implemented.
- Writing, review, extraction, novelty and gap tools are deterministic templates, not a generative model. References and gaps require human verification.
- Notes, reviews, tasks and saved papers reside in browser localStorage. Use workspace export to back up or move data. Research alerts are on-demand; collaboration is JSON bundle exchange, not real-time cloud sync.
- Site deployment exposes the workspace interface; each browser's saved records and files stay local. Search terms and DOI identifiers are sent to public scholarly APIs.

## Tests

`npm test` tests source normalization, DOI/title lookups, evidence provenance, citation relationships, CSV/LaTeX escaping, PDF page-ranking logic and statistical calculations against benchmarks using controlled fixtures. Live external services may rate limit requests.

## GitHub Pages (static hosting)

The repository also supports free static hosting through GitHub Actions. In repository **Settings → Pages**, choose **GitHub Actions** as the source. Run **Deploy ResearchAI to GitHub Pages** from the Actions tab (or push to main). The workflow builds the static assets and deploys the project site.

GitHub Pages does not run the Node API. On Pages, scholarly requests go directly from the browser to the same public databases. The interface, locally processed PDFs, screening, statistics, exports and workspace tools remain available; live database calls may fail because of CORS, provider limits or network restrictions. The Pages build never embeds a private API key. For reliable server-side API routing, use the Vercel configuration instead.
