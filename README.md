# ResearchAI 2.1

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**An evidence-first academic research workspace.**

ResearchAI brings scholarly discovery, literature reviews, citation management, PDF search, statistical analysis, and academic writing workflows into a single mobile-responsive application. The default features do not require a paid AI API.

> ResearchAI is an independent research-tool project. Its analytical and writing tools use deterministic workflows and templates; they do not replace researcher judgment or generate verified scientific conclusions.

## Features

| Area | Capabilities |
| --- | --- |
| Paper discovery | Search Crossref and Europe PMC, save papers, inspect metadata and references |
| Literature review | Screen studies, extract evidence, build an editable evidence matrix, prepare review drafts |
| Citations | Format references in seven citation styles, check references, export BibTeX |
| Research organization | Manage notes, tasks, saved papers, research plans and workspace backups |
| Interface | Responsive desktop and mobile layouts, bottom navigation, light/dark themes |

### 15 research tools

| Tool | Purpose |
| --- | --- |
| Research Gap Finder | Organize candidate research gaps for manual verification |
| Local PDF Search | Retrieve relevant text with page references |
| Journal Finder | Discover journals and inspect available metadata |
| Manuscript Writer | Structure an academic manuscript using guided templates |
| Citation Network | Explore available citation relationships |
| Dataset Finder | Discover datasets through Hugging Face Hub |
| PRISMA Flow | Track screening and exclusion counts |
| Novelty Comparison | Compare research ideas with collected evidence |
| Conference Tracker | Record user-verified conference details |
| Statistics | Perform supported statistical calculations |
| Academic Editor | Use structured academic editing aids |
| LaTeX | Prepare and export structured LaTeX content |
| Saved-Topic Alerts | Run on-demand searches for saved topics |
| Journal Credibility Audit | Review available journal information |
| Collaboration Bundles | Exchange workspace data through JSON files |

## Getting started

**Prerequisite:** Node.js 22 or later.

```bash
git clone https://github.com/aman13155/Researchai.git
cd Researchai
npm install
npm run build
npm test
npm run dev
```

Open [http://localhost:4173](http://localhost:4173).

## Architecture

```mermaid
flowchart TD
    A[ResearchAI browser workspace] --> B[Paper discovery and evidence tools]
    A --> C[Local PDF processing]
    A --> D[Browser localStorage and exports]
    B --> E[Node serverless research API]
    E --> F[Public scholarly databases]
    B -. Static-hosting fallback .-> F
```

- **Frontend:** Responsive web application with browser-local workspace storage.
- **Backend:** Node.js serverless research API in `api/research.js`.
- **PDF processing:** PDF.js, running locally in the browser.
- **Build:** `npm run build` generates deployable assets in `public`.
- **Exports:** CSV, Markdown, BibTeX and workspace JSON; LaTeX tools are also included.

## Deployment

### Vercel (recommended for server-side research API)

[Import the GitHub repository into Vercel](https://vercel.com/new). Select the following configuration:

| Setting | Value |
| --- | --- |
| Project name | `researchai` |
| Framework | Other |
| Root directory | `./` |
| Build command | `npm run build` |
| Output directory | `public` |
| Install command | `npm install` |
| Node.js | 22 or later |
| Production branch | `main` |

The repository includes `vercel.json`. Once the GitHub integration is connected, pushes to the production branch trigger automatic production deployments.

An optional `SEMANTIC_SCHOLAR_API_KEY` can be configured in Vercel's environment variables. Keep it server-side; never commit or embed the key. The default features do not require credentials.

### GitHub Pages (static alternative)

In the repository, open **Settings → Pages** and select **GitHub Actions** as the source. Run **Deploy ResearchAI to GitHub Pages** under Actions, or push to `main`.

GitHub Pages cannot run the Node serverless API. The browser uses direct scholarly API requests instead, which can encounter CORS restrictions or rate limits. The Pages build does not embed private API keys.

## Data sources

| Source | Use |
| --- | --- |
| [Crossref](https://www.crossref.org/) | Bibliographic metadata, DOIs and deposited references |
| [Europe PMC](https://europepmc.org/) | Scholarly discovery, mainly life sciences and biomedical literature |
| [Semantic Scholar](https://www.semanticscholar.org/) | Available incoming citation relationships |
| [DOAJ](https://doaj.org/) | Open-access journal metadata and reported APCs |
| [Hugging Face Hub](https://huggingface.co/datasets) | Dataset metadata |

## Privacy and limitations

- Saved papers, notes, tasks and review records are stored in browser localStorage; export backups to move or retain them.
- PDF.js processes text locally, up to 50 MB and 200 pages. OCR and generative PDF answers are not implemented.
- Search queries and DOI identifiers are sent to the relevant scholarly APIs. Results can be incomplete or limited by third-party availability.
- Gap identification, novelty comparison, evidence extraction and writing are deterministic tools, not a generative AI model. Verify all proposed claims and references.
- Journal metadata, APCs, indexing and conference details require confirmation with official sources.
- Research alerts run on demand. Collaboration is via JSON bundle exchange, not real-time cloud synchronization.
- Verify dataset licensing before reuse. Publishing the application does not publish a user's local workspace contents.

## Testing

```bash
npm test
```

The automated tests cover source normalization, DOI/title lookups, evidence provenance, citation relationships, CSV/LaTeX escaping, PDF page-ranking and statistical calculations using controlled fixtures. Live provider availability is not guaranteed.

## Contributing

Suggestions and bug reports are welcome through GitHub Issues. Include steps to reproduce, browser details and relevant error messages. Do not upload private manuscripts or API keys in public issues.

## License

ResearchAI's original source code is licensed under the [MIT License](LICENSE).

Copyright © 2026 Aman. You may use, modify and distribute the software, including for commercial purposes, subject to the license terms. Third-party dependencies, external data and research papers remain subject to their respective licenses and terms.

## Author

**Aman** — [GitHub](https://github.com/aman13155)

Built for researchers, students and academic developers who want a transparent, evidence-first workflow.
