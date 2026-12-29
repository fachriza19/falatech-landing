# Verification record

The production build generated 20 localized pages plus service and metadata routes. Lint and strict TypeScript checks passed. All 15 Node tests passed, including health and contact route handler tests. No mail was sent.

All three Playwright scenarios passed using a local single-process Chromium headless shell. The sandbox blocked binding a TCP port. The test fixture served the compiled Next.js HTML, CSS, JavaScript, fonts, images and RSC payloads through request interception. Browser runs used the unavailable email adapter fixture. Redirect configuration was checked separately with a unit test. No running HTTP server or reverse proxy was tested.

- The interaction suite covers keyboard and mobile menus, theme persistence, language, tabs, search, animal details, scanning, staged invoice payments, AI responses, research pause and resume, sources, report export and contact validation.
- The additional 320px Indonesian touch layout exercises all three dashboards. The layout sweep checks all 20 paths at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px. No horizontal page overflow, unexpected app console errors, uncaught exceptions or invalid internal route links were observed in these tests.
- axe-core found no violations for the tested WCAG 2.0 and 2.1 A and AA rule tags on 20 routes in dark mode at 390px and light mode at 1440px. These automated checks do not certify accessibility.
- Visual review covered both languages and themes. The first pass adjusted hero and dashboard spacing, dark artwork and typography. The second pass refined the English mobile headline, illustrations and controls. See the [16 captured views](screenshots/).
- A single unthrottled, file-backed English home run with motion enabled measured 112ms LCP and zero CLS at 1440px, and 68ms LCP and 0.00003 CLS at 390px via PerformanceObserver. Tab click event durations ranged from 16 to 40ms. These figures exclude the production network and server. Lighthouse, real-user INP and deployed Core Web Vitals remain unmeasured.
- Docker Compose configuration validated. The Docker daemon was unavailable for the image build and health check. Live SMTP, TLS, DNS, external product availability and Coolify rollback remain deployment checks.
