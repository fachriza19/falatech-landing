# Coolify deployment

## Source and build

1. Create a private or public Git remote under the owner's account. If this directory has no Git metadata, run `git init -b main` here. Inspect the files before committing. Exclude .env, .qa, .next, node_modules and test-results. Push the reviewed branch.
2. On the Oracle VPS, verify Docker, Coolify, free disk space and HTTPS ingress. Use the configured Git integration or a read-only deploy key. In Coolify create an application from that repository and select the release branch.
3. Choose the Dockerfile build pack, repository root as base directory and /Dockerfile as the Dockerfile. Expose internal port 3000. The application listens on 0.0.0.0. Do not add another reverse proxy or publish port 3000 to the internet. Build natively for ARM64 or AMD64 to install matching Next and Sharp binaries. The frozen pnpm lockfile and Node 22 Debian slim stages are shared.
4. When authorized for launch, verify the apex A record resolves to the VPS and configure www as a CNAME to the apex or the equivalent provider record. Only advertise IPv6 where traffic reaches the VPS. Configure HTTPS for falatech.net and www.falatech.net in Coolify, targeting the internal port. Make falatech.net primary and redirect www to the apex preserving path and query. Verify certificate issuance for both names. Leave istanaqurban.com and the planned product domains untouched.

## Public and private configuration

5. Supply the NEXT_PUBLIC variables from .env.example as public build arguments. Use https://falatech.net without a trailing slash for NEXT_PUBLIC_SITE_URL. Production runtime values should match. Do not put secrets in build arguments. A change to public values requires a rebuild.
6. Add CONTACT_EMAIL_FROM, CONTACT_EMAIL_TO and the five SMTP variables to runtime secrets only. Use a verified sender, scoped mailbox credentials, port 465 with SMTP_SECURE=true or port 587 with SMTP_SECURE=false for STARTTLS as supported by your provider. Confirm outbound network rules, SPF and DKIM with your mail administrator. Start staging with DISABLE_SMTP=true. For production delivery set it to false only when ready. Check GET /api/contact for smtp or off. A configured adapter does not confirm mail delivery. Obtain approval before sending any real test message.
7. Leave ANALYTICS_ENABLED and TRUST_PROXY false unless you have reviewed the data policy and proxy configuration. For per-IP rate limiting, ensure only the trusted ingress reaches the container and it overwrites X-Real-IP on every request. Configure request limits at the edge as needed.

## Deploy and validate

8. Configure an HTTP GET health check to /api/health on port 3000 expecting status 200. The image includes a Node-based check every 30 seconds, a five second timeout and a 15 second startup grace period. Allow 30 seconds for SIGTERM. No migrations or volumes are needed.
9. Run the README checks and content review. Deploy from the reviewed revision. Watch build and health status before directing traffic. Confirm the root redirects to English, the www redirect, both locales, assets, product links, contact fallback, sitemap and canonical URLs. Check that no SMTP secrets appear in the browser or build logs.

```sh
curl -fsS https://falatech.net/api/health
curl -I https://www.falatech.net/id/about
curl -I https://falatech.net/
curl -fsS https://falatech.net/sitemap.xml
```

10. Retain the previous healthy image or commit and its environment settings. If the new revision fails checks, select the previous deployment in Coolify's rollback history when available or redeploy its Git revision. Restore the corresponding configuration and repeat health and browser checks. Disable SMTP first if the failure involves delivery. No database rollback is required.

For a local image, run `docker compose config --quiet`, `docker compose up -d --build`, `docker compose ps` and `docker compose down` from this directory. Compose binds only to loopback. The optional .env file requires a recent Compose v2 release.
