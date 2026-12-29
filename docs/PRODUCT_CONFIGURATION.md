# Product configuration

Use src/lib/products.ts. The catalog function builds typed Product records with translated labels and feature lists. Public surfaces use products(locale) and routes(locale). Rebuild after changes to refresh navigation, localized pages, contact choices, metadata and sitemap.

| Product | Public status | Feature boundaries |
| --- | --- | --- |
| IstanaQurban | Available | Existing operations and public site. External subscriptions planned. AI summaries unverified. |
| Fala POS | In development | Personal shopping and payments are previews. Production access unverified. |
| Fala AI | In development | Open release, providers, infrastructure and deployments planned. |
| Fala Finance | Hidden | Reserved configuration only. No public demo or route. |

Keep id, icon and slug stable. The first three IDs select their dashboard, assistant and interactive example. Use visible to remove a product from the portfolio. For a new product implement its localized UI, status, demo routing, form intent and assistant before enabling visibility. Do not publish the reserved entry by simply flipping the flag.

Set status to available, beta, development, early-access or planned. integrationStatus tracks AI readiness separately using available, beta, planned or unverified. Move feature text between plannedFeatures and availableFeatures only after owner verification. Update corresponding product paragraphs and integration disclosures when changing scope. allowEarlyAccess selects the early interest CTA. The form uses a product slug and inquiry key, for example /id/contact?product=istanaqurban&inquiry=early.

Website links require websiteUrl and allowExternalLink. The only enabled default is https://istanaqurban.com. Configuring a verified POS or AI URL enables that destination. Set NEXT_PUBLIC_FALA_AI_GITHUB_URL to a verified public repository URL to replace the planned-release message. Leave unconfirmed values empty. Public URLs are validated syntactically, not checked for uptime. No social profiles are configured.

The simulated records in src/lib/data.ts are a subset of dashboard totals. The chart series in Charts.tsx and sample answers in Assistant.tsx should be reviewed together when updating data. Prices and costs use integer Rupiah. Margin uses unrounded profit divided by sales price with a zero guard. Update tests/core.test.ts and tests/site.spec.ts with any change to fixtures.
