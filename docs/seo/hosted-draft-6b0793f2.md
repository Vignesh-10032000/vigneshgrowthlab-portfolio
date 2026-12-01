# Hosted review of the VGL owner-approved draft

26 November 2026 · IST

[Open the immutable preview](https://6b0793f2f5fcd22ab37ba839--vigneshgrowthlab.netlify.app/) · [Netlify deploy details](https://app.netlify.com/projects/vigneshgrowthlab/deploys/6b0793f2f5fcd22ab37ba839)

| Item | Verified value |
| --- | --- |
| Draft deploy | `6b0793f2f5fcd22ab37ba839`, ready, context `deploy-preview`, publication timestamp null |
| Site | `vigneshgrowthlab`, project `252822fe-8702-4569-8d63-ceb8d24858ec` |
| Approved archive SHA-256 | `1c4017fe66cf9a5da20ece7c969b0ffd2a9029e0bcb6c099e3a02d78c962b889` |
| Production before and after | `6b04eb739b79507df1c0f2f6`, merge `2a0ede8114f598c298c55524c0ee685425c7ea2c`, original publication timestamp and eight matching HTTP probes |

The upload used the verified ZIP contents through Netlify's file-digest API with `draft: true`. All 70 entries were checked against the archive manifest. Netlify requested transfer of 45 file digests. The ZIP was neither rebuilt nor modified. [Netlify draft deploys](https://docs.netlify.com/api-and-cli-guides/api-guides/get-started-with-api/#draft-deploys)

## Hosted checks

- **27 of 27 canonical pages passed.** The sitemap lists all 27 production-domain canonicals, including all 10 legal pages. Each page returned 200 and exposed a unique title, description, H1, social metadata and parseable JSON-LD in its initial HTML. Entity IDs and breadcrumbs passed the structural checks. Service pages include a Service entity.
- **68 of 68 served files matched SHA-256 and returned `X-Robots-Tag: noindex`.** This includes HTML, robots, sitemap, hashed assets, images and a zero-byte marker. Netlify processed the two remaining archive entries, `_headers` and `_redirects`. Direct requests to both returned 404. The custom 404, slash redirect, both WhatsApp short-link redirects and immutable cache headers passed.
- **586 internal link occurrences passed**, including footer links to all 10 legal pages and referenced fragment targets. All 15 tested original evidence, PDF and retired-media URLs returned 404 on the candidate. Served content contains no reference to the retired POS origin or GA4 loader. The preview is publicly accessible by URL with noindex.
- **70 of 75 browser cases passed**, with 4 expected device skips and 1 failure. Desktop Chromium passed 23 and skipped 2. Android Chromium passed 24 and skipped 1. iPhone WebKit passed 23, skipped 1 and failed the horizontal-overflow assertion. The suite includes homepage and legal-page axe checks and keyboard navigation. The iPhone assertion failed on all 5 isolated repeats.
- **Three of three synthetic enquiry handoffs passed** in the regression suite. On those same profiles, both the VGL POS case study and the homepage modal sent the demo request to the expected WhatsApp destination in **6 of 6 intercepted checks**. No message was sent. All three sessions saw zero GA4 requests and no `_ga` cookies.

The iPhone WebKit failure reproduced at a 390 px layout width and 382 px visual viewport with 8 px of horizontal scroll. Font blocking made no difference. In a reversible browser-only isolation check, disabling the custom 8 px scrollbar width restored the 390 px visual viewport and reduced horizontal offset to zero. Reinstating the style reproduced the discrepancy. The production homepage measured 390 px for both viewports in the same emulator. The candidate retains the original artifact bytes, so the iPhone issue remains open.

## Lighthouse and hosted performance

Hosted Lighthouse gave both desktop and mobile **100 Accessibility, 100 Best Practices, 100 Agentic Browsing and 69 SEO**. Both runs passed 50 audits and flagged the intended preview noindex directive as the sole failed audit. Homepage CLS was zero in both Lighthouse runs. This DevTools Lighthouse audit omits the Performance category. [Lighthouse crawlability audit](https://developer.chrome.com/docs/lighthouse/seo/is-crawlable/)

Separate hosted Chromium navigation measurements used three fresh contexts per row with the browser cache disabled and real font requests. The mobile profile used Pixel 7 emulation, 4× CPU throttle, 150 ms network latency and 1.6 Mbps download. An isolated run after regression testing yielded the following medians. Observed long-task blocking sums time beyond 50 ms per task after FCP in the measured window.

| Page and profile | TTFB | FCP | LCP | CLS | Observed blocking | First-party transfer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Home · Desktop | 203 ms | 808 ms | 808 ms | 0 | 36 ms | 721,854 B |
| Pricing · Desktop | 422 ms | 680 ms | 680 ms | 0.0061 | 0 ms | 176,488 B |
| Home · Throttled mobile | 222 ms | 4,416 ms | 4,416 ms | 0 | 2,014 ms | 490,243 B |
| Pricing · Throttled mobile | 213 ms | 1,528 ms | 1,528 ms | 0 | 245 ms | 176,502 B |

Pricing loaded about 74.5 KB of first-party JS and excluded the homepage animation chunk. Home loaded about 193 KB of first-party JS. The throttled homepage LCP and blocking warrant release review. The measurements are synthetic, with no field INP or production Core Web Vitals conclusion.

## Production approval gates

- The reproducible iPhone viewport issue remains open. Review the throttled mobile homepage result as part of candidate sign-off.
- Complete applicable legal review and record actual policy effective dates. GA4 stays disabled pending owner account configuration.
- The current production deployment and known historical deployments still expose the legacy PDFs. The [historical PDF remediation plan](historical-pdf-remediation.md) remains separately authorized work.
- Production publication requires explicit approval and a production build without the preview-wide indexing header. The current production deployment was preserved.

Raw browser reports are at `test-results/hosted-draft-6b0793f2-regression.json` and `test-results/hosted-draft-6b0793f2-overflow-rerun.json`. The local ignored `test-results/hosted-draft-6b0793f2-evidence/` directory contains matching production probes, per-page HTTP evidence, audited browser profiles, Lighthouse JSON, performance samples and the iPhone isolation run.
