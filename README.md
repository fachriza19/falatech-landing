# FalaTech

Bilingual company and product site for [falatech.net](https://falatech.net). Local simulations cover livestock records, personal shopping and AI research. No database, customer API, LLM credentials or payment gateway is needed.

## Run locally

Use Node 22.23 or a compatible current Node 22 release and pnpm 10.34.9. Install the pinned pnpm version with Corepack or npm. The working directory is the project root.

```sh
pnpm install --frozen-lockfile
cp .env.example .env
pnpm dev
```

Open http://localhost:3200/en or http://localhost:3200/id. An environment file is optional. Keep production credentials out of development. The development server renders an email preview locally in the form.

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm e2e
```

The standard E2E suite launches the production build on 127.0.0.1 port 3476 with SMTP disabled. Do not run a development build in the same directory concurrently. Screenshots go to test-results/screens. To preview a production build locally, run `DISABLE_SMTP=true pnpm start`. In Docker the entrypoint is the standalone Node server. Use the image or copy public and .next/static into the corresponding standalone directories before running that entrypoint.

In environments without TCP listeners, run `PW_STATIC=1 pnpm e2e` after building. This intercepts browser requests with compiled HTML, React Server Component payloads and assets from disk. The contact endpoint is mocked as unavailable. Redirects, proxy behavior and real HTTP delivery require separate validation. Set PW_BIN only for a local Chromium headless shell that needs single-process execution.

## Architecture

- Next.js 16 App Router, React 19 and strict TypeScript. The localized layout and catch-all page under src/app/[locale] statically generate an allowlist of routes. Components for menus, form state and demos hydrate in the browser. The research workspace loads on demand.
- Each locale serves home, products, products/istanaqurban, products/fala-pos, products/fala-ai, open-source, about, contact, privacy and terms. Unprefixed routes redirect to English. Metadata, JSON-LD, sitemap and robots derive from the same configuration.
- src/components contains the header, original brand mark, editorial sections, product dashboards, simulations, assistant, charts and form. Tailwind CSS 4 utilities complement scoped responsive CSS in src/app/global.css. Radix, next-themes, Motion, Lucide and bundled Geist fonts supply the interaction and typography layer.
- src/lib/site.ts pairs EN and ID strings via translator(locale). Add both arguments to every translated string, including validation and metadata. Keep list separators aligned. Localized product content and status live in src/lib/products.ts. See [Product configuration](docs/PRODUCT_CONFIGURATION.md).
- Charts are local SVG and CSS. Translations use typed functions. The offline package cache did not include Recharts or next-intl. No external chart or translation service is called.
- src/lib/data.ts holds fictional sample rows, currency formatting and arithmetic. src/lib/validation.ts is shared by React Hook Form and the API. src/lib/email.ts is the server-side Nodemailer adapter. Request handlers are under src/app/api.
- scripts/brand.mjs and scripts/landscape.mjs regenerate the SVG assets and Apple icon with Node. Keep the mark in Brand.tsx synchronized. The two 1200 × 630 social previews are in public. Fonts and their license live under src/fonts.

## Configuration

Copy .env.example for local overrides. Rebuild after changing any NEXT_PUBLIC value. Use absolute HTTPS URLs. The defaults for the site, operational product and public email are https://falatech.net, https://istanaqurban.com and hello@falatech.net. Optional POS, AI and GitHub URLs are empty. Leave them empty until verified.

Set CONTACT_EMAIL_TO and CONTACT_EMAIL_FROM to plain email addresses. Configure SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD and SMTP_SECURE in runtime secrets. SMTP_SECURE=true uses implicit TLS. False requires STARTTLS. DISABLE_SMTP=true disables the production transport. The API returns a delivery status only after SMTP acceptance. Without valid production settings visitors see a mail link and can check their form locally. There is no saved lead queue.

Keep TRUST_PROXY=false unless a trusted proxy overwrites X-Real-IP and direct traffic is blocked. In-memory limits apply per process, 20 requests per minute shared or five per minute per trusted client address. Requests are JSON-only and capped at 16 KiB. For multiple instances also set limits at the edge. The CSP permits inline scripts and styles for static Next.js rendering and theme initialization. Its external origins are restricted to this site. Review CSP before adding embeds.

ANALYTICS_ENABLED defaults to false. Opting in logs a page key and language for full-document visits to known routes, excluding DNT and GPC requests. It omits search strings, cookies, addresses and user identifiers. Client transitions are not counted. Review proxy logs separately.

## Deployment and troubleshooting

Use `docker compose up -d --build` for a local container. Check `curl -fsS http://127.0.0.1:3200/api/health`. Follow [Deployment](docs/DEPLOYMENT.md) for Coolify and rollback.

- If the development server reports a stale output tree, stop all Next processes and remove only the generated .next directory before rebuilding.
- If email is disabled, inspect /api/contact for the mode and check all runtime settings. Never paste credentials or message contents into logs. Check outbound SMTP restrictions, TLS mode and verified sender address.
- If a product link is missing, check visibility, URL, release status and external-link flags. Rebuild after changes.
- If Playwright lacks its browser, install Chromium with the project version of Playwright. The tests expect the default product catalog.
- If installation fails offline, use a registry-connected environment with the pinned lockfile. The override for get-tsconfig pins a cached compatible version.

Review the [design system](docs/DESIGN_SYSTEM.md) and [content checklist](docs/CONTENT_CHECKLIST.md) before launch.

See the [verification record](docs/QA.md) for the test environment, results and screenshots.
