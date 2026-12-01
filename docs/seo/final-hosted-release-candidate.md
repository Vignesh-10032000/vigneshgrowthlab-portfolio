# VGL final hosted release candidate

The 27 November follow-up covers the corrected local mobile menu, replacement ZIPs and the separate privacy authorization procedure. This report records the preceding hosted bytes. [Local owner approval report](targeted-interaction-owner-approval.md) · [Containment checklist](owner-privacy-containment-checklist.md)

**Release decision — NO-GO for production.** The approved archive is ready for owner review as a Netlify draft. The hosted WebKit viewport regression passed. A separate iPhone menu hit-target conflict prevents sign-off against the zero-unexpected-failures requirement. The two legacy PDFs are still public on historical and production surfaces. The owner checklist below covers containment independently of a release decision.

| Release identity | Verified value |
| --- | --- |
| Candidate | [Immutable preview](https://6b08679bc84c7f6f6fdbd37f--vigneshgrowthlab.netlify.app/) · [Netlify deploy details](https://app.netlify.com/projects/vigneshgrowthlab/deploys/6b08679bc84c7f6f6fdbd37f) |
| Deploy | `6b08679bc84c7f6f6fdbd37f` · ready · `deploy-preview` · null publication time |
| Approved ZIP SHA-256 | `c1fca06625fa208bedb4b836872d717d6165a70ec3ed0604c340770933b02e7f` |
| Archive | 2,662,809 bytes · 78 unique entries · 78 CRC checks and 78 SHA-256 manifest comparisons passed |
| Previous preview | [Immutable comparison deploy 6b0793f2f5fcd22ab37ba839](https://6b0793f2f5fcd22ab37ba839--vigneshgrowthlab.netlify.app/) |
| Production | `6b04eb739b79507df1c0f2f6` · commit `2a0ede8114f598c298c55524c0ee685425c7ea2c` · published 24 November 2026 at 07:12:28 IST |
| Verification completed | 26 November 2026, 22:55 IST |

Netlify's digest API received the exact contents of the approved ZIP with the draft flag. Integrity verification preceded the upload. Before upload, immediately afterward and at closeout, the production deploy, commit and published timestamp matched. Across all eight production probes, response status, MIME and robots headers matched the baseline. Body SHA-256 matched for the six non-PDF probes. Both legacy downloads were checked with HEAD only. [Before](../../test-results/final-hosted-rc/before.json) · [After](../../test-results/final-hosted-rc/after.json) · [Closeout](../../test-results/final-hosted-rc/final.json) · [Draft identity](../../test-results/final-hosted-rc/draft.json)

## Hosted regression results

| Check | Result |
| --- | --- |
| Crawl and metadata | 27/27 canonical pages returned 200. The sitemap contains exactly 27 unique production-domain canonicals. Titles and descriptions are unique. H1s, social metadata, robots directives, canonical URLs, JSON-LD, entity relationships and breadcrumbs passed the route checks. The restaurant concept remains outside the sitemap. |
| Content and links | All 586 internal anchor occurrences resolved, including fragment targets. Visible prerendered body text and JSON-LD across all 27 pages matched the recorded earlier HTML. All ten legal pages retained their wording and passed accessible legal-navigation checks on three profiles. |
| Exact served bytes | All 76 publicly served entries returned 200. Each response matched the SHA-256 of its corresponding ZIP entry. Netlify’s file inventory also matched all 78 SHA-1 digests after accounting for its lowercase path representation. Netlify processed the two control files. Direct requests to both returned 404. Hashed assets retained immutable caching. |
| Preview indexing and routing | All 100 distinct paths in the hosted verifier returned `X-Robots-Tag: noindex`, including redirects, assets and errors. Both WhatsApp short routes returned 302 to the configured destination without following it. The restaurant slash redirect returned 301. Unknown pages returned a real 404 with the exact custom error body. The default-site-domain redirect also returned 301 from the default site alias to the custom domain with the path preserved. |
| Evidence exclusion | The original 15 evidence/retired paths and five other negative probes returned 404. A broader HEAD check covered 28 missing or private paths including duplicate Git source locations. The archive scan also checked file types, signatures, known private paths, the retired POS origin and GA loader strings. |
| Browser regression | Desktop Chromium **28 passed / 2 skipped**. Pixel 7 Chromium **29 / 1**. iPhone 14 WebKit **29 / 1**. Across 90 cases there were **86 passes, 4 device-specific skips, zero failures, retries or flaky cases**. Desktop skipped two mobile-menu tests. Each touch profile skipped the desktop modal mouse-wheel test. |
| Accessibility and keyboard | Axe ran in eight homepage/interactive states per profile and on ten policies per profile. The two mobile-menu scans each flagged the brand wordmark. The existing rule exempts that logotype from text contrast. Keyboard tests covered visible focus, mobile navigation, service cards, dialog focus and return, Escape and form choices. Coverage is limited to these automated rules and interactions. |
| Customer handoffs | Three intercepted enquiry navigations and six intercepted POS demo navigations reached the expected WhatsApp destination with the expected synthetic text. Both the POS case study and project dialog passed on each profile. The suite also checked that the form opened within the initiating user gesture. No messages were sent. |
| GA4 and fallback | On all three profiles a saved analytics opt-in, tested with candidate bytes under an intercepted production origin, generated zero GA requests, zero GA cookies and no GA runtime globals. Reduced-motion behavior and readable content with the homepage app chunk deliberately unavailable passed. |

[Per-page, link and metadata results](../../test-results/final-hosted-rc/static-preview.json) · [HTTP status, hashes and headers](../../test-results/final-hosted-rc/responses.json) · [Provider inventory](../../test-results/final-hosted-rc/provider-files.json) · [Production alias redirect](../../test-results/final-hosted-rc/production-alias.json) · [Browser case results](../../test-results/final-hosted-rc/browser.json) · [Intercepted handoffs and GA checks](../../test-results/final-hosted-rc/flows.json)

### iPhone viewport and scrolling

All **45/45** WebKit measurements passed across nine dimensions (320×568, 375×667, 390×664, 393×852, 430×932, 568×320, 667×375, 844×390 and 932×430). Each tested the hero, open menu, open POS dialog, scrolled footer and privacy policy. At scale 1, the document scroll width, layout client width and visual viewport width equaled the configured width. Horizontal offset and visual page-left were zero after attempting to scroll sideways. Five fresh iPhone sessions also passed portrait at 390 px and simulated rotation to 844 px with the menu open. Menu toggling, section navigation and dialog open/close passed. [45 measurements](../../test-results/final-hosted-rc/viewport.json) · [Five cold rotations](../../test-results/final-hosted-rc/iphone-rerun.json)

Both mobile engines reported the HTML document as the scrolling element, with the fine-pointer custom scrollbar condition inactive. An Android touch drag moved the document 280 CSS px. WebKit Page Down moved it 531 CSS px. Both held the horizontal offset at zero. These are browser-emulation results. Physical iPhone Safari, finger momentum, orientation sensors and dynamic browser chrome remain untested. [Native document scroll evidence](../../test-results/final-hosted-rc/scroll.json)

### Visual inspection and outstanding menu issue

The desktop and iPhone images show the VGL wordmark, hero, service card, portfolio filters, pricing copy, contact details/form and privacy policy. The desktop navigation is always visible at the tested width. The mobile capture shows the expanded menu. The wording comparison covered all ten legal pages. The screenshots show the privacy policy. [Desktop overview](../../test-results/final-hosted-rc/screenshots/desktop-overview.jpg) · [iPhone overview](../../test-results/final-hosted-rc/screenshots/iphone-overview.jpg)

| View | Desktop Chromium | iPhone WebKit |
| --- | --- | --- |
| Homepage | [Desktop](../../test-results/final-hosted-rc/screenshots/desktop-home.png) | [iPhone](../../test-results/final-hosted-rc/screenshots/iphone-home.png) |
| Navigation menu | [Desktop](../../test-results/final-hosted-rc/screenshots/desktop-menu.png) | [iPhone](../../test-results/final-hosted-rc/screenshots/iphone-menu.png) |
| Services | [Desktop](../../test-results/final-hosted-rc/screenshots/desktop-services.png) | [iPhone](../../test-results/final-hosted-rc/screenshots/iphone-services.png) |
| Portfolio | [Desktop](../../test-results/final-hosted-rc/screenshots/desktop-portfolio.png) | [iPhone](../../test-results/final-hosted-rc/screenshots/iphone-portfolio.png) |
| Pricing | [Desktop](../../test-results/final-hosted-rc/screenshots/desktop-pricing.png) | [iPhone](../../test-results/final-hosted-rc/screenshots/iphone-pricing.png) |
| Contact section | [Desktop](../../test-results/final-hosted-rc/screenshots/desktop-contact.png) | [iPhone](../../test-results/final-hosted-rc/screenshots/iphone-contact.png) · [Form](../../test-results/final-hosted-rc/screenshots/iphone-contact-form.png) |
| Privacy policy | [Desktop](../../test-results/final-hosted-rc/screenshots/desktop-legal.png) | [iPhone](../../test-results/final-hosted-rc/screenshots/iphone-legal.png) |

**Unexpected finding.** With the menu open at 390×664, the floating WhatsApp control overlaps the right side of **Start Project**. The candidate’s center and 80% hit points resolve to Start Project. At 96% of its width the same action resolves to the floating WhatsApp link. The prior preview also exhibits the conflict. A user can reach the wrong destination despite a passing center-point navigation test. In a separately approved change, hide or disable the floating control while the menu is open, then retest the center and edge of each menu action in portrait and landscape. [Menu hit-test results](../../test-results/final-hosted-rc/menu-hit.json) · [Open menu screenshot](../../test-results/final-hosted-rc/screenshots/iphone-menu.png)

A follow-up touch at the overlapping point initiated a WhatsApp navigation. The context intercepted the request before it left the browser. [Touch-event confirmation](../../test-results/final-hosted-rc/menu-tap.json)

## Hosted performance

The throttled mobile homepage median LCP was **2.224 s** on the candidate and **2.696 s** on the prior preview in this comparison. The candidate met the 2.5 s target in **4/5** sessions. Median first-party transfer fell from 490,220 to 304,278 bytes. Median post-FCP blocking was 628 ms on the candidate and 694 ms on the comparison deploy.

Both immutable previews were measured on the same machine using Playwright Chromium 156.0.8078.4. Five rounds each covered the homepage and pricing on both profiles and both hosts. Preview order reversed on alternate rounds. Each navigation used a new context with the browser cache disabled and real font requests. Desktop used 1366×768 without added CPU or network throttling. Pixel 7 emulation used 4× CPU slowdown, 150 ms latency, 1.6 Mbps download and 750 kbps upload. Every session observed through load plus six seconds. TTFB is navigation start to response start. CLS sums layout shifts without recent input in this window. Observed blocking sums duration beyond 50 ms for each long task starting after FCP. First-party transfer uses Resource Timing transferSize for the navigation and same-origin resources. JS is the same-origin .js subset. Failed counts include failed requests and HTTP 4xx/5xx responses.

The earlier hosted report used three contexts per row. The paired rerun below uses five and supplies the comparison baseline. Browser contexts were cold. CDN caches and connection conditions were outside the runner’s control. All timings here are synthetic. Field LCP, INP and real-user distributions remain unmeasured.

| Page and profile | Preview | TTFB ms | FCP ms | LCP ms | CLS | Blocking ms | JS B | First-party B | Failed |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home · desktop | Previous | 495.9 | 1,204 | 1,204 | 0 | 1 | 193,057 | 721,753 | 0 |
| Home · desktop | Candidate | 207 | 784 | 784 | 0 | 0 | 188,751 | 674,967 | 0 |
| Pricing · desktop | Previous | 414 | 824 | 824 | 0 | 0 | 74,499 | 176,502 | 0 |
| Pricing · desktop | Candidate | 416.3 | 716 | 716 | 0 | 0 | 74,435 | 121,723 | 0 |
| Home · mobile | Previous | 405 | 2,696 | 2,696 | 0 | 694 | 193,092 | 490,220 | 0 |
| Home · mobile | Candidate | 191.4 | 2,124 | 2,224 | 0 | 628 | 182,806 | 304,278 | 0 |
| Pricing · mobile | Previous | 404.3 | 1,228 | 1,228 | 0 | 56 | 74,499 | 176,516 | 0 |
| Pricing · mobile | Candidate | 408.3 | 1,208 | 1,208 | 0 | 9 | 74,397 | 121,704 | 0 |

[All 40 individual samples](#individual-navigation-samples) · [Raw timings, resource lists and errors](../../test-results/final-hosted-rc/perf.json) · [Earlier hosted methodology and results](hosted-draft-6b0793f2.md)

### Full Lighthouse Performance audits

Lighthouse CLI measured the homepage in separate navigation sessions with its desktop and mobile presets. These scores use Lighthouse’s own model and throttling settings. The five-run medians above use directly observed browser timings.

| Preview | Preset | Score / 100 | FCP ms | LCP ms | Speed Index ms | TBT ms | CLS | Report |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Previous | desktop | 87 | 1,255.2 | 1,255.2 | 2,852.1 | 0 | 0 | [CLI 13.6.0](../../test-results/final-hosted-rc/lh-previous-desktop.json) |
| Previous | mobile | 93 | 2,111.4 | 2,111.4 | 5,343.7 | 76.5 | 0 | [CLI 13.6.0](../../test-results/final-hosted-rc/lh-previous-mobile.json) |
| Candidate | desktop | 96 | 390.1 | 390.1 | 1,972.8 | 0 | 0 | [CLI 13.6.0](../../test-results/final-hosted-rc/lh-candidate-desktop.json) |
| Candidate | mobile | 97 | 1,250.5 | 2,311.5 | 1,814.7 | 111.5 | 0 | [CLI 13.6.0](../../test-results/final-hosted-rc/lh-candidate-mobile.json) |

Desktop and mobile DevTools navigation audits each scored **100 Accessibility, 100 Best Practices, 100 Agentic Browsing and 69 SEO**. Each passed 50 audits. The sole failed audit was crawlability, as expected for this draft's noindex header. [Desktop report](../../test-results/final-hosted-rc/devtools-desktop.json) · [Mobile report](../../test-results/final-hosted-rc/devtools-mobile.json)

**Performance follow-up for a future candidate.** The mobile target was met at the median. The slowest candidate mobile homepage LCP sample was 2.504 s. In the single mobile Lighthouse audit, candidate LCP increased from 2.111 s to 2.311 s and TBT increased from 76.5 ms to 111.5 ms even as the overall score rose. The five-session median of 628 ms observed blocking and the separate mobile Lighthouse main-thread breakdown leave room for improvement. Lighthouse attributed about 1.31 s to style and layout, estimated 76 KiB of unused JavaScript on initial load, and flagged the founder image for delivery savings. Profile homepage hydration and below-fold animation initialization first. Test deferring that work until its section approaches the viewport and serving an intermediate portrait size on mobile. Preserve focus, first-fold rendering and menu behavior, then rerun the same paired measurements. TTFB also varied between hosts, so the entire LCP difference cannot be attributed to frontend changes. The approved candidate bytes were preserved. [Mobile Lighthouse diagnostics](../../test-results/final-hosted-rc/lh-candidate-mobile.json)

## Remaining release gates

- Resolve the menu hit-target conflict on a separately approved candidate and verify the full tap area on both mobile orientations. Obtain a physical iPhone Safari smoke test for hardware-specific behavior.
- Obtain owner/legal sign-off on policy wording and effective dates. GA4 stays disabled.
- Decide on immediate PDF containment and the rollback disposition in the checklist below. A broad history rewrite or deploy deletion needs its own itemized authorization.
- A production release requires a separately verified production-indexable archive and explicit owner authorization. The current archive carries global preview noindex.

## Urgent owner approval checklist for the two legacy PDF downloads

**Decision requested first.** Authorize temporary access restrictions on the affected Netlify project and public GitHub repository if the business can accept the availability impact. These two actions can proceed together while a production-ready replacement is reviewed. If continuous website access is essential, request a targeted provider block on both document paths across every host and verify its coverage immediately. A custom-domain-only rule leaves immutable and alias URLs reachable. Check plan eligibility and obtain a named operator, approval timestamp, duration and reopening criteria for each restriction. [Netlify protection scopes](https://docs.netlify.com/manage/security/secure-access-to-sites/password-protection/) · [GitHub visibility consequences](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility)

Anonymous HEAD requests reconfirmed both the legacy registration-certificate PDF and the résumé PDF at the custom production domain, the default Netlify alias, 18 of 25 ready immutable deploys, both PR aliases (3 and 4), and the `main` branch alias. Each returned 200 with PDF MIME after following applicable redirects. The seven other immutable deploys returned 404 for both paths. Both public raw download URLs on GitHub `main` returned 200 with binary MIME. All exposure checks on the documents used headers only. Exact inventory URLs belong in the restricted incident record. [Original remediation plan](historical-pdf-remediation.md) · [Current deploy and Git inventory](../../test-results/final-hosted-rc/privacy.json) · [Additional aliases and paths](../../test-results/final-hosted-rc/additional-paths.json)

| Order | Owner approval and action | Consequence and acceptance evidence |
| --- | --- | --- |
| 1 | ☐ Name an incident owner, Netlify administrator and GitHub administrator. Privately capture current IDs, aliases, ref tips, known blob IDs and timestamps. Agree to a short deployment and repository write freeze. | Prevents reintroduction from PR builds or stale branches. The freeze delays other releases. Retain only necessary metadata and access-controlled recovery material. |
| 2a | ☐ Approve project-scoped Netlify access restriction, or obtain provider-assisted path blocking if eligible. Immediately retest both downloads anonymously on the custom domain, site alias, every exposed permalink, PRs 3 and 4 and the main branch alias. | All-deploy protection can interrupt public pages, enquiries and preview access. Record actual responses from every host. Keep any uncovered route open as an incident item. |
| 2b | ☐ Approve temporary GitHub repository restriction if operationally acceptable. Retest both raw URLs, commit-addressed URLs and anonymous access. Contact provider support for persistent cached views. | Public access and integrations can be interrupted. Visibility changes can erase stars/watchers and detach public forks. Previously downloaded copies survive. Record the approval and impact before applying. |
| 3 | ☐ Reserve the independent clean rollback archive below and record who can retrieve it. Obtain separate approval to stage or exercise its production configuration on a non-production destination. | A permitted fallback must pass privacy, availability and an owner-accepted mobile check. Reject the exposed production deploy as a fallback. |
| 4 | ☐ Separately approve a production-specific scrubbed artifact and a release window. Verify intended production indexing, redirects, pages and true 404s through the custom domain immediately after the approved switch. | Switching production changes the live customer experience. Publishing the verified draft with its global noindex would direct crawlers to exclude public pages. A production switch alone leaves historical URLs accessible. |
| 5 | ☐ Select a disposition for **each** exposed ID below. Replace the published deploy first. Repoint or restrict PR 3, PR 4 and main, and check their targets after each change. Request Netlify Support for ineligible deploys or stale content. | Deletion permanently loses that deploy and its rollback capability. A context alias can fall back to an older exposed deploy or return 404. Preserve approved clean rollback and audit evidence before deletion. [Netlify deploy deletion and context behavior](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#manual-deploy-deletion-through-the-netlify-ui) |
| 6 | ☐ Authorize Git cleanup separately. Review branches, tags, PR heads, root copies, public files, source extras and design-reference directories. Prepare an isolated rewrite, review ref mappings and verify all three known blob IDs and renamed copies. Approve force-updating the specific refs, any temporary protection changes and the collaborator recovery plan. | Rewriting changes commit IDs, can invalidate signatures, disrupt PR diffs and SHA-pinned builds, and discard concurrent work. Restore protections. Arrange clean reclones or reviewed rebases. Escalate retained PR refs, archives, caches and garbage collection to GitHub Support. [GitHub sensitive-data procedure](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository) |
| 7 | ☐ Approve exact-URL temporary search removals for verified owned properties and record indexing status and request IDs privately. Check other engines separately. Request third-party outdated-content refreshes after removal at source. | Temporary suppression affects discoverability and can expire. Leave permanently removed URLs crawlable with 404/410 where appropriate. Verify after recrawl and again before Google's roughly six-month suppression expires. Search indexing and prior downloads remain unknown. [Google Search Console removals](https://support.google.com/webmasters/answer/9689846) |
| 8 | ☐ Verify from a fresh anonymous network session after each provider action and again before reopening public access. Review forks, clones, mirrors, CI artifacts, cached copies, recipient downloads and backups with their custodians. | Test both names and all discovered duplicate paths across the custom domain, site, branch and PR aliases and immutable IDs. Use a fresh remote clone/ref scan and check raw, commit, PR and archive endpoints. Confirm denial or 404/410, correct MIME and absence of PDF bytes if status is ambiguous. Record support cases, residual copies, owner, deadline and follow-up date. Reopen only when verified public routes are clean and unresolved exceptions have an explicit disposition. |

**Independent rollback artifact.** The earlier production-configured ZIP has SHA-256 `ea63a9e5e323350e91469b46fc3e9950eead28fb7016a1ac465764a0dbc0807b`. All 70 archive entries passed CRC and manifest comparison. A scan excluded PDF signatures, PDF filenames and all three known Git blobs. Its 68 publicly served payloads matched the earlier immutable preview byte for byte. Its redirect file also matched. Only the header file differs from the earlier preview archive, as expected for production indexing. All 28 tested missing or private paths returned 404 on that earlier preview. This independently verifies a privacy-clean recovery artifact. A production-configured restore drill and owner acceptance remain pending. Its earlier UI has the documented iPhone scrollbar defect and higher mobile LCP. [Rollback evidence](../../test-results/final-hosted-rc/rollback.json) · [Recovery ZIP](../../test-results/owner-phase-artifacts/production.zip) · [Earlier UI findings](hosted-draft-6b0793f2.md)

**Git inventory.** Nine of 12 advertised branch/PR tips contained matching files, across ten distinct repository paths. Reachable history can retain copies at clean tips. The local scan found three historical PDF blobs. GitHub reported a public repository and zero current forks. Deleted or detached forks, private clones and third-party downloads fall outside that count. [Ref-level evidence](../../test-results/final-hosted-rc/privacy.json)

### Individual Netlify dispositions

Record the operator, exact action, approval time and subsequent anonymous result for each ID. Include both downloads in every result. The last published deploy requires a clean replacement before deletion. Production-context entries include previous releases.

| Context | Immutable deploy ID | Decision pending |
| --- | --- | --- |
| Current production | `6b04eb739b79507df1c0f2f6` | ☐ Restrict / delete when eligible / escalate |
| deploy-preview | `6b04eb301b295e899029434c` | ☐ Restrict / delete when eligible / escalate |
| deploy-preview | `6b04610aeafe45f3138c8f31` | ☐ Restrict / delete when eligible / escalate |
| production | `6ad607e193ed1839919e7190` | ☐ Restrict / delete when eligible / escalate |
| production | `6ac9f8df6af9a70008fc8172` | ☐ Restrict / delete when eligible / escalate |
| deploy-preview | `6ac9f83ee93cea00086daa36` | ☐ Restrict / delete when eligible / escalate |
| deploy-preview | `6ac9f6e04c1283000869a8f0` | ☐ Restrict / delete when eligible / escalate |
| production | `6abb5ce688642b0008352c50` | ☐ Restrict / delete when eligible / escalate |
| production | `6abb5961fd52970008a44762` | ☐ Restrict / delete when eligible / escalate |
| production | `6ab6434f21f9fe00081be705` | ☐ Restrict / delete when eligible / escalate |
| production | `6ab63ebce3b5a70008233ff5` | ☐ Restrict / delete when eligible / escalate |
| production | `6aac0d652d2b2b0008ae9819` | ☐ Restrict / delete when eligible / escalate |
| production | `6aac0d2ef57ff800085ce86b` | ☐ Restrict / delete when eligible / escalate |
| production | `6aac0c4d01fa0600085f8e1b` | ☐ Restrict / delete when eligible / escalate |
| production | `6aac07484850760008c16c92` | ☐ Restrict / delete when eligible / escalate |
| production | `6a816a30fd413200094be5ee` | ☐ Restrict / delete when eligible / escalate |
| production | `6a81622e937f8b000808fe95` | ☐ Restrict / delete when eligible / escalate |
| production | `6a647a837ef59600084c8526` | ☐ Restrict / delete when eligible / escalate |

The draft upload was the only hosted write in this review. The checklist is an authorization request for subsequent work.

## Individual navigation samples

Within each round the rows appear in execution order. Bytes and timing definitions are the same as in the median table.

| Round | Profile | Page | Preview | TTFB ms | FCP ms | LCP ms | CLS | Blocking ms | JS B | First-party B | Failed |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | desktop | / | previous | 741.8 | 2,012 | 2,012 | 0 | 10 | 193,057 | 721,702 | 0 |
| 1 | desktop | / | candidate | 224.9 | 712 | 712 | 0 | 1 | 188,672 | 674,826 | 0 |
| 1 | desktop | /pricing/ | previous | 421.4 | 1,004 | 1,004 | 0 | 0 | 74,512 | 176,516 | 0 |
| 1 | desktop | /pricing/ | candidate | 416.3 | 716 | 716 | 0 | 0 | 74,435 | 121,750 | 0 |
| 1 | mobile | / | previous | 405 | 2,920 | 2,920 | 0 | 632 | 193,111 | 490,220 | 0 |
| 1 | mobile | / | candidate | 230.4 | 2,104 | 2,224 | 0 | 887 | 182,806 | 304,278 | 0 |
| 1 | mobile | /pricing/ | previous | 432.1 | 1,364 | 1,364 | 0 | 41 | 74,483 | 176,531 | 0 |
| 1 | mobile | /pricing/ | candidate | 417 | 1,260 | 1,260 | 0 | 0 | 74,397 | 121,683 | 0 |
| 2 | desktop | / | candidate | 405.6 | 1,056 | 1,056 | 0 | 3 | 188,734 | 674,896 | 0 |
| 2 | desktop | / | previous | 579.2 | 1,304 | 1,304 | 0 | 0 | 193,092 | 721,753 | 0 |
| 2 | desktop | /pricing/ | candidate | 187.3 | 480 | 480 | 0 | 0 | 74,435 | 121,723 | 0 |
| 2 | desktop | /pricing/ | previous | 409.9 | 824 | 824 | 0.00611 | 0 | 74,445 | 176,449 | 0 |
| 2 | mobile | / | candidate | 199.2 | 2,268 | 2,304 | 0 | 628 | 183,048 | 304,561 | 0 |
| 2 | mobile | / | previous | 592.5 | 3,508 | 3,508 | 0 | 694 | 193,057 | 490,229 | 0 |
| 2 | mobile | /pricing/ | candidate | 408.3 | 1,264 | 1,264 | 0 | 63 | 74,467 | 121,755 | 0 |
| 2 | mobile | /pricing/ | previous | 438.5 | 1,252 | 1,252 | 0 | 67 | 74,499 | 176,503 | 0 |
| 3 | desktop | / | previous | 495.9 | 1,176 | 1,176 | 0 | 1 | 192,993 | 721,684 | 0 |
| 3 | desktop | / | candidate | 206 | 596 | 596 | 0 | 0 | 188,751 | 674,967 | 0 |
| 3 | desktop | /pricing/ | previous | 414 | 640 | 640 | 0.00611 | 0 | 74,499 | 176,492 | 0 |
| 3 | desktop | /pricing/ | candidate | 488.7 | 900 | 900 | 0 | 0 | 74,435 | 121,723 | 0 |
| 3 | mobile | / | previous | 349.7 | 2,696 | 2,696 | 0 | 872 | 193,111 | 490,220 | 0 |
| 3 | mobile | / | candidate | 191.4 | 2,124 | 2,172 | 0 | 529 | 182,894 | 304,391 | 0 |
| 3 | mobile | /pricing/ | previous | 404.3 | 1,228 | 1,228 | 0 | 56 | 74,520 | 176,530 | 0 |
| 3 | mobile | /pricing/ | candidate | 200.2 | 1,124 | 1,124 | 0 | 9 | 74,439 | 121,734 | 0 |
| 4 | desktop | / | candidate | 203.8 | 784 | 784 | 0 | 0 | 188,868 | 675,375 | 0 |
| 4 | desktop | / | previous | 411.3 | 984 | 984 | 0 | 5 | 193,037 | 721,756 | 0 |
| 4 | desktop | /pricing/ | candidate | 552.3 | 920 | 920 | 0 | 0 | 74,397 | 121,757 | 0 |
| 4 | desktop | /pricing/ | previous | 432 | 980 | 980 | 0 | 0 | 74,499 | 176,502 | 0 |
| 4 | mobile | / | candidate | 181.6 | 1,908 | 1,980 | 0 | 521 | 182,752 | 304,224 | 0 |
| 4 | mobile | / | previous | 427.7 | 2,452 | 2,452 | 0 | 640 | 193,091 | 490,210 | 0 |
| 4 | mobile | /pricing/ | candidate | 433.7 | 1,208 | 1,208 | 0 | 58 | 74,397 | 121,704 | 0 |
| 4 | mobile | /pricing/ | previous | 184.5 | 1,056 | 1,056 | 0 | 42 | 74,499 | 176,503 | 0 |
| 5 | desktop | / | previous | 407.5 | 1,204 | 1,204 | 0 | 0 | 193,097 | 721,822 | 0 |
| 5 | desktop | / | candidate | 207 | 792 | 792 | 0 | 0 | 188,913 | 675,100 | 0 |
| 5 | desktop | /pricing/ | previous | 187.4 | 516 | 516 | 0 | 0 | 74,483 | 176,531 | 0 |
| 5 | desktop | /pricing/ | candidate | 190.4 | 392 | 392 | 0.00611 | 0 | 74,397 | 121,683 | 0 |
| 5 | mobile | / | previous | 245.9 | 2,296 | 2,296 | 0 | 815 | 193,092 | 490,203 | 0 |
| 5 | mobile | / | candidate | 191.1 | 2,420 | 2,504 | 0 | 842 | 182,748 | 304,212 | 0 |
| 5 | mobile | /pricing/ | previous | 191 | 1,176 | 1,176 | 0 | 82 | 74,512 | 176,516 | 0 |
| 5 | mobile | /pricing/ | candidate | 226.8 | 1,196 | 1,196 | 0 | 0 | 74,361 | 121,680 | 0 |
