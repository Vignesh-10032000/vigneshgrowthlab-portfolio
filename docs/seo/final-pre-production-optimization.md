# VGL final pre-production optimization and owner review

26 November 2026 IST · Local candidate

## Candidate provenance

The comparison artifact is the owner-approved draft `6b0793f2f5fcd22ab37ba839`. Its ZIP SHA-256 is `1c4017fe66cf9a5da20ece7c969b0ffd2a9029e0bcb6c099e3a02d78c962b889`. The requested local `codex/vgl-seo-latest` branch originally pointed at `91252cc`, an ancestor that still included the retired PDFs. Its local ref was fast-forwarded to the checked-out owner-approved source at `fcc683f` before editing. The optimization changes are in the working tree. The remote branch was untouched. The archive hashes below identify the release bytes. [Hosted comparison report](hosted-draft-6b0793f2.md)

## iPhone viewport

The prior iPhone 14 WebKit result was 390 CSS pixels for the layout viewport, 382 for the visual viewport and 8 pixels of unintended horizontal travel. Removing the global scrollbar width in the prior isolation experiment eliminated the discrepancy. The new stylesheet applies the custom 8 px scrollbar, track and thumb only for a primary fine pointer with hover. Touch devices use their native scrollbar. The change adds no global overflow clipping.

## Homepage changes

| Area | Change and rationale |
| --- | --- |
| First paint | On touch and reduced-motion profiles, CSS makes the prerendered hero available immediately. Hydration removes the unused intro. Fine-pointer desktop visitors retain the branded intro. Its completion state now belongs to the intro component, avoiding another render of the whole homepage. |
| Hero and cards | Touch and reduced-motion profiles skip hero blur, parallax, glare and hover-tilt initialization. The portrait retains its responsive WebP sources and gets high fetch priority. The first on-screen LCP candidate can therefore differ from the historical intro lettering. |
| Branding and fonts | The header, footer and marketing header use a 120 px lossless WebP derived from the approved logo. The footer loads it lazily. The original brand files remain available at their existing URLs. The same three typefaces are served locally using Latin WOFF2 subsets, optional font display and the included SIL licenses. Font fallback covers characters outside the shipped subsets. |
| Scrolling and rendering | The homepage loads Lenis only for a fine pointer with hover and normal motion preference. Touch scrolls natively. On fine pointers, IntersectionObserver implements the existing one-time reveal directions and delays and handles newly filtered cards. On touch screens, section text is immediately readable at its final contrast. This replaces AOS scroll polling, whole-page refreshes and its standalone stylesheet. The homepage chunk preload has low fetch priority. |
| Below the fold | The skills rows derive their loop distance from their three equal sets and the flex gap in CSS. This removes resize measurements and forced reflow. On compact screens the browser can skip initial layout and paint of the skills, process, benefits, FAQ and contact sections. Intrinsic fallback heights reserve space until their first render. Fragment navigation uses fully laid-out sections so the browser can resolve the destination against actual heights. |
| Keyboard and motion | Keyboard focus uses instant scrolling. Reduced-motion visitors get static service cards, accessible in document order, and abbreviated CSS motion. Framer Motion follows the user preference. The normal services wheel retains its established ScrollTrigger pin and keyboard stops. |

A trial that deferred services-wheel pin creation produced focus and scroll regressions. That trial was discarded before the final packaging checks. The 27 pages retain the prior candidate’s visible text and JSON-LD. The private handover, original evidence images and commercial policy text received no edits.

The settled first-fold comparison preserved the headline and portrait positions on both profiles. Their top coordinates were 210 px and 221 px on desktop, and 218 px and 648 px on mobile for both archives. [Side-by-side screenshots](../../test-results/final-local-rc/fold-review.jpg) · [Element measurements](../../test-results/final-local-rc/fold-comparison.json)

## Performance measurements

| Local median | TTFB | FCP | LCP | Blocking | CLS | First-party JS | First-party transfer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Frozen homepage · mobile | 6 ms | 2,396 ms | 2,396 ms | 811 ms | 0.0000 | 173,198 B | 465,255 B |
| Candidate homepage · mobile | 3 ms | 2,116 ms | 2,204 ms | 647 ms | 0.0000 | 164,569 B | 281,056 B |
| Frozen homepage · desktop | 4 ms | 520 ms | 520 ms | 0 ms | 0.0000 | 173,198 B | 696,805 B |
| Candidate homepage · desktop | 3 ms | 356 ms | 356 ms | 0 ms | 0.0000 | 170,013 B | 651,174 B |
| Candidate pricing · mobile | 6 ms | 920 ms | 920 ms | 62 ms | 0.0000 | 66,365 B | 111,952 B |
| Candidate pricing · desktop | 3 ms | 104 ms | 104 ms | 0 ms | 0.0000 | 66,365 B | 111,952 B |

The local candidate’s median mobile LCP was **2.204 s**, 8.0% lower than the frozen ZIP in this environment. Observed blocking was **647 ms**, 20.2% lower than the local control. The individual candidate mobile LCP samples were 2,228 ms, 2,204 ms, 2,136 ms.

The previous Netlify measurements were 808 ms desktop LCP and 4,416 ms mobile LCP, with 2,014 ms mobile blocking, 193,090 B mobile first-party JavaScript and zero CLS. Origin, compression, server latency and observation conditions can affect the comparison. The controlled old/new percentages above use only local runs.

The Pixel 7 profile used 4× CPU throttling, 150 ms network latency, 1.6 Mbps downlink and 750 kbps uplink. The desktop profile used an unthrottled 1366 × 768 viewport. Each timed row uses three fresh Chromium contexts with the browser cache disabled. Old and new bytes were served by the same loopback server with Brotli for compressible responses. The server response cache was primed. The traces were collected in separate profiling runs. Each timed run observed the page through load plus six seconds. Observed blocking sums the portion beyond 50 ms of each long task starting after FCP. Resource transfer uses browser-reported bytes. [Raw samples and summary](../../test-results/final-local-rc/performance-summary.json) · [Measurement harness](../../test-results/final-local-rc/profile.mjs)

All three candidate mobile runs completed without failed requests and met the 2.5-second local target. The old ZIP also met that target on two of its three local runs. The measured transfer saving was 184,199 first-party bytes per mobile homepage load at the median. In separate diagnostic traces, renderer layout occupied 2,317 ms on the frozen page and 923 ms on the candidate. Module evaluation occupied 263 ms and 135 ms respectively. These individual trace durations include instrumentation overhead and are independent of the navigation medians. Layer construction remained substantial in both traces.

The baseline trace identified a fullscreen intro text node as LCP and showed expensive initial style and layout work. The original network waterfall showed a 219,560-byte high-density logo response and a separate render-blocking Google Fonts stylesheet. In the new bundle, React DOM dominates the entry, while GSAP and Framer Motion still account for much of the homepage chunk. Those libraries support the desktop effects, project dialogs and service wheel. First-party fonts and responsive proof images appear in the new waterfall. [Old trace](../../test-results/final-local-rc/before-trace.json.gz) · [Final trace](../../test-results/final-local-rc/final-mobile-profile-trace.json.gz) · [Bundle breakdown](../../test-results/final-local-rc/bundle.json)

## Verification and artifacts

| Gate | Final local evidence |
| --- | --- |
| Browser regression, keyboard and axe | 86 passes, 4 device-specific skips, zero failures or retries across desktop Chromium, Pixel 7 Chromium and iPhone 14 WebKit. All ten legal pages were exercised on each profile. [Chromium](../../test-results/final-local-rc/release-chromium.json) · [WebKit](../../test-results/final-local-rc/release-webkit.json) |
| Viewport and scrolling | 45 measurements at nine sizes, from 320 px portrait through 932 px landscape. Each tested the hero, open menu, open dialog, scrolled footer and a legal page. At scale 1 the document, layout and visual viewport widths matched and both horizontal offsets were zero. Five further cold iPhone sessions checked 390 px portrait and rotation to 844 px with the menu open. Three isolated WebKit navigation runs verified section targets. [Dimensions](../../test-results/final-local-rc/viewport.json) · [Rotation](../../test-results/final-local-rc/iphone-rerun.json) · [Anchor reruns](../../test-results/final-local-rc/navigation-confirmation.json) |
| SEO, links and release files | Both trees passed 27 canonical-page checks, 586 internal link occurrences and 20 expected missing routes, including the previous 15 privacy and retired-media probes. All 78 file entries were validated, including both routing files. The ten legal pages retained their visible wording and metadata. [Production](../../test-results/final-local-rc/static-production.json) · [Preview](../../test-results/final-local-rc/static-preview.json) |
| Enquiry and POS | Three synthetic form handoffs captured the WhatsApp destination within the user gesture. Six case-study and modal demo navigations were intercepted before leaving the browser. All three profiles passed reduced-motion, disabled-analytics and homepage chunk-failure checks. [Workflow evidence](../../test-results/final-local-rc/flows.json) |
| Consent | 12 mocked consent tests passed. The disposable fixture exercised acceptance, decline, withdrawal, allowed events, blocked tags and origin restrictions. It was served on loopback with vendor traffic intercepted. The shipping bytes were also tested with previously stored consent under an intercepted production origin. All three profiles recorded zero GA requests and cookies. [Consent fixture](../../test-results/final-local-rc/release-consent.json) |
| Build and supply chain | Production Vite build, SSR prerender, ESLint and Git whitespace checks passed. Both the full lockfile audit and runtime-only audit returned zero advisories. [Full audit](../../test-results/final-local-rc/audit.json) · [Runtime audit](../../test-results/final-local-rc/audit-runtime.json) · [Working-tree file hashes](../../test-results/final-local-rc/source-integrity.json) |

Desktop and mobile Lighthouse each passed 52 audits on the local production tree and scored 100 for accessibility, best practices, SEO and agentic browsing. On the protected preview, both passed 51 audits. The intended noindex rule was the single failed audit and produced an SEO score of 69. These Lighthouse reports exclude the performance category. [Production desktop](../../test-results/final-local-rc/lighthouse-production-desktop.json) · [Production mobile](../../test-results/final-local-rc/lighthouse-production-mobile.json) · [Preview desktop](../../test-results/final-local-rc/lighthouse-desktop.json) · [Preview mobile](../../test-results/final-local-rc/lighthouse-mobile.json)

The local server applied the archive’s header and redirect files. Sitemap URLs, entity IDs, canonical URLs, social metadata, breadcrumbs, service schema, internal fragment targets, 404s, redirect destinations, cache headers and exact served bytes were checked against the approved reference or the new manifest. The custom-domain redirect was checked against both configuration files. Local audits cannot establish new Netlify edge behavior. The two archives contain the same site bytes except for the preview-wide indexing header. Production retains narrowly scoped noindex rules for the 404 and documents routes. The public concept demo retains its own noindex metadata.

The scans compared files against the prior approved inventory, validated new asset classes, checked forbidden paths and binary signatures, and searched published text and scripts for private paths, the retired POS host and analytics loader markers. Public proof media retained their prior hashes. Sensitive file contents were never copied into the report.

| ZIP | Files | Size | SHA-256 |
| --- | ---: | ---: | --- |
| [vgl-production.zip](../../test-results/final-local-rc/vgl-production.zip) | 78 | 2,662,805 B | `0b807a71b08c59e9c1c07936678fc76996f1e51d1c0e5d21097f0e9988a543ad` |
| [vgl-preview.zip](../../test-results/final-local-rc/vgl-preview.zip) | 78 | 2,662,809 B | `c1fca06625fa208bedb4b836872d717d6165a70ec3ed0604c340770933b02e7f` |

Against the previous production archive, 12 paths were added, 4 removed, 27 changed in place and 39 kept identical bytes. Most changed HTML files reference the new shared CSS and JavaScript. The file comparison lists each path in both variants. ZIP CRC checks, extracted-member SHA-256 checks and the exact production/preview difference passed. [Production manifest](../../test-results/final-local-rc/production-manifest.json) · [Preview manifest](../../test-results/final-local-rc/preview-manifest.json) · [Archive comparisons](../../test-results/final-local-rc/candidate-diff.json) · [SHA-256 sums](../../test-results/final-local-rc/SHA256SUMS.txt)

## Owner decision

The local candidate is prepared for owner review. Production publication, any new hosted verification, account configuration and destructive privacy work each require their own authorization. Production deploy `6b04eb739b79507df1c0f2f6` still exposes both legacy downloads. Eighteen immutable deploys, two PR aliases and public Git history are affected. Establish a separately verified clean rollback before changing production. An exposed historical build is unsuitable as a privacy-safe rollback. [Updated inventory and remediation sequence](historical-pdf-remediation.md)

A read-only check confirmed production deploy ID, commit and all eight historical production probes. Only public HTML, robots and sitemap bodies were compared by hash. The remaining probes used headers. [Production readback](../../test-results/final-local-rc/production-readback.json)

The release also carries the existing owner/legal review and policy effective-date gates. GA4 collection stays disabled. The device checks use emulation, and the local performance measurements provide no field INP or production Core Web Vitals verdict. Full WCAG conformance, physical iPhone Safari and this candidate’s behavior at the Netlify edge remain unverified.
