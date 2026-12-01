# VGL owner approval · corrected mobile navigation

**Local interaction regression passed · Ready for owner review · 27 November 2026 (IST).** The previously failing touch now reaches the contact section. Production publication and privacy containment require separate owner authorization. The last hosted preview is `6b08679bc84c7f6f6fdbd37f`. The production readback matched deploy `6b04eb739b79507df1c0f2f6`, commit `2a0ede8114f598c298c55524c0ee685425c7ea2c`, its publication timestamp and all eight earlier probes. The corrected files have been served only on loopback. [Hosted baseline](final-hosted-release-candidate.md) · [Production readback](../../test-results/targeted-interaction/production-readback.json)

## Candidate archives

| Build | SHA-256 | Previous SHA-256 | Indexing |
| --- | --- | --- | --- |
| [Production ZIP](../../test-results/targeted-interaction/vgl-production.zip) | `b0661182eb5dff13a504cf79b3e63fcc8be263968a894124b4fa85b819252748` | `0b807a71b08c59e9c1c07936678fc76996f1e51d1c0e5d21097f0e9988a543ad` | All 27 canonical pages indexable. The documents and 404 header rules and restaurant demo's noindex meta directive are preserved. |
| [Preview ZIP](../../test-results/targeted-interaction/vgl-preview.zip) | `bdf67bc49b3bae99830a9b8873b9891d97ed80bd459462cb81552095da19f44f` | `c1fca06625fa208bedb4b836872d717d6165a70ec3ed0604c340770933b02e7f` | Global `X-Robots-Tag: noindex` on pages, redirects, assets and errors. |

Each ZIP has 78 unique entries with verified CRCs and per-file SHA-256 hashes. The only difference between configurations is `_headers`. Both builds have GA4 disabled. Keep the ZIP, its manifest and the recorded whole-archive hash together when transferring the candidate. [Production manifest](../../test-results/targeted-interaction/production-manifest.json) · [Preview manifest](../../test-results/targeted-interaction/preview-manifest.json) · [Checksums](../../test-results/targeted-interaction/SHA256SUMS.txt)

## Change from the hosted candidate

Independent production and deploy-preview builds each reproduced all 78 manifest entries. The branch passed lint and the Git whitespace check. Thirty-five HTTP probes on each local origin separately verified the production/preview robots headers and route-level meta directives. [Native build comparison](../../test-results/targeted-interaction/rebuild.json) · [Indexing results](../../test-results/targeted-interaction/indexing.json)

On the old archive at 390×664, the center of Start Project resolved to `#contact`. At 96% width the fixed chat link received the touch and initiated a WhatsApp navigation. Its stacking level of 100 sits above the fixed header at 50. Raising a child of that header cannot move it outside its parent's stacking context. The replay intercepted the external request at the browser context. [Before-fix reproduction](../../test-results/targeted-interaction/before-tap.json)

The navbar now identifies the mounted panel as `mobile-navigation` and connects the expanded toggle to it with `aria-controls`. The floating anchor has a dedicated class. Below the existing desktop breakpoint, the presence of that panel sets the anchor to `display: none`, removing its hit box, focusability and accessibility-tree entry. This holds through the exit animation. Closing the panel restores the original anchor. Crossing the desktop breakpoint also restores it while the mobile panel is hidden. The implementation adds no event listeners or React state. [Exact source and regression-test patch](../../test-results/targeted-interaction/source-changes.patch)

Within each ZIP, 48 entries match the preceding candidate byte for byte. Three hashed assets replace the old homepage JS, entry JS and CSS. The 27 canonical HTML files reference the new asset names. The prerendered homepage anchor also gains its CSS class. Comparing all 29 HTML files after normalizing those differences preserves every other markup, copy and metadata field. The CSS also contains a generated, unused lowercase text utility from the current Tailwind input scan. The complete file-level comparison lists every added, retired, changed and identical path. [Archive diff](../../test-results/targeted-interaction/candidate-diff.json) · [HTML and source parity](../../test-results/targeted-interaction/content-parity.json)

## Interaction evidence

All **30/30** interaction tests passed on desktop Chromium, Pixel 7 Chromium and iPhone 14 WebKit with zero unexpected failures, retries or flaky cases. Each engine ran the menu at 320×568, 375×667, 390×664, 393×852, 430×932, 568×320, 667×375, 844×390 and 932×430. That covered **1,512 coordinate interactions**, including 1,008 trusted touch inputs and 504 mouse clicks. On each of 11 actions the test inspected the DOM hit at center, left, right, top and bottom before delivering native browser input. The four edge points sit two CSS pixels inside the action. The test separately exercised Start Project at 96% on a fresh page at every size. It checked the trusted click target, expected destination and popup/request counts. All 135 intentional Direct WhatsApp requests were intercepted. Other menu actions generated zero WhatsApp requests. No messages were sent. Run the suite locally with `npm run test:menu`. [Playwright results](../../test-results/targeted-interaction/menu-matrix.json) · [Per-gesture CSV](../../test-results/targeted-interaction/menu-hit-results.csv)

At **390×664**, the corrected iPhone hit at **(336.68, 614)** was Start Project and the touch reached **`#contact`**. The floating control stayed hidden and could not take focus during navigation. Internal selections and the toggle closed the panel. Escape returned focus to the toggle. Rotation preserved the open mobile menu. Crossing to the desktop layout restored the floating control. A separate **3/3** lifecycle run exercised both keyboard activation and mouse/touch activation on the restored chat link with requests intercepted. Five additional cold WebKit portrait-to-landscape runs retained the correct viewport width. Native document scrolling moved 280 CSS pixels on Android and 531 on WebKit with zero horizontal displacement. [Lifecycle results](../../test-results/targeted-interaction/lifecycle.json) · [Five rotations](../../test-results/targeted-interaction/iphone-rerun.json) · [Scroll evidence](../../test-results/targeted-interaction/scroll.json)

| 390×664 screenshot | Menu expanded | After Escape |
| --- | --- | --- |
| iPhone WebKit | [Start Project fully exposed](../../test-results/targeted-interaction/screenshots/mobile-iphone-open-menu.png) | [Chat restored and focus returned](../../test-results/targeted-interaction/screenshots/mobile-iphone-closed-menu.png) |
| Android Chromium | [Menu expanded](../../test-results/targeted-interaction/screenshots/mobile-android-open-menu.png) | [Chat restored](../../test-results/targeted-interaction/screenshots/mobile-android-closed-menu.png) |
| Desktop Chromium at mobile width | [Menu expanded](../../test-results/targeted-interaction/screenshots/desktop-chromium-open-menu.png) | [Chat restored](../../test-results/targeted-interaction/screenshots/desktop-chromium-closed-menu.png) |

During test development, the first popup assertion compared the raw link attribute with the browser's serialized URL. Chromium encodes the apostrophe in the prefilled message as `%27`. The final suite compares the serialized destination and retains an exact assertion on the original link attribute.

The project dialog received all five hit points at the floating link's underlying location on each profile. Its Tab and Shift+Tab wrap stayed inside the dialog, Escape closed it and the chat link was available afterward. The startup overlay sits above both controls on fine-pointer devices and is skipped on touch. The custom cursor ignores pointer input. In these shipping builds the optional analytics panel is inactive and Cookie Settings resolves to the policy link. [Dialog hits and focus](../../test-results/targeted-interaction/overlay.json) · [Handoffs, reduced motion and fallback](../../test-results/targeted-interaction/flows.json)

## SEO and approved wording

Each loopback origin served 76 payloads matching its manifest and withheld both Netlify control files. Each crawl checked the 27 canonical and sitemap URLs, title/description uniqueness, H1s, social tags, JSON-LD, redirects, custom 404 and 586 internal links including fragments. The ten policy routes retained their wording. The approved commercial policy Git blob is `5991743ccbc28d6d5fb61230d50594786acbbc8b`. This also preserves the public client and project evidence across the 27 pages. [Production crawl](../../test-results/targeted-interaction/static-production.json) · [Preview crawl](../../test-results/targeted-interaction/static-preview.json)

## Browser regression and accessibility

The established browser, accessibility and SEO suite recorded **86 passes, four device-specific skips, zero failures, retries or flaky cases**. Desktop Chromium passed 28 cases and skipped two mobile-only checks. Android Chromium and iPhone WebKit each passed 29 cases and skipped the mouse-wheel check. Axe ran eight homepage/interactive states and all ten policy pages per profile. The two mobile menu scans each reported the existing brand-wordmark contrast finding, which the suite exempts under WCAG's logotype exception. The raw reports retain both findings. [Browser and accessibility results](../../test-results/targeted-interaction/browser.json)

All **45/45** iPhone viewport observations passed across the nine sizes on the hero, open menu, open project dialog, footer and privacy policy. The layout and visual viewport stayed at scale 1 with zero horizontal offset. Device profiles use browser emulation. Physical Safari, dynamic browser chrome and device orientation sensors remain unmeasured. [Viewport results](../../test-results/targeted-interaction/viewport.json)

## Analytics and customer handoffs

On every profile the POS case study, project dialog and synthetic enquiry reached the expected intercepted WhatsApp destination. The form handoff occurred within the initiating user gesture. Reduced motion and readable prerendered content after a simulated missing app bundle passed. A separate six-context check mapped each intended hostname to its local build and seeded an analytics opt-in. Both builds produced zero external requests, zero GA cookies and no GA runtime globals on all three profiles. [Customer flows](../../test-results/targeted-interaction/flows.json) · [Production and preview analytics results](../../test-results/targeted-interaction/ga-variants.json)

## Privacy and rollback

Both archives exclude PDFs, PDF signatures, the three known Git blobs, source/evidence directories, retired origins and GA loader strings. The 28 private or missing path probes returned real 404s on each local configuration. Independent revalidation of the 70-entry fallback passed. The public historical incident remains open. Current anonymous checks found 46 PDF responses across Netlify surfaces and two binary responses on GitHub raw. The ready deploy inventory (25 IDs) and all 12 advertised Git tips matched the preceding inventory. [Artifact and policy checks](../../test-results/targeted-interaction/privacy-integrity.json) · [Metadata-only public checks](../../test-results/targeted-interaction/anonymous-headers.json) · [Deploy and ref comparison](../../test-results/targeted-interaction/inventory-readback.json)

## Homepage performance

The corrected ZIP had a 28 ms lower median mobile LCP than the previous ZIP under matched local conditions. Both local medians exceeded 2.5 s. The earlier hosted median of 2.224 s and mobile Performance score of 97 remain the last hosted measurements. The corrected artifact has no hosted performance measurement.

| Homepage metric | Previous hosted preview | Previous ZIP on loopback | Corrected ZIP on loopback |
| --- | ---: | ---: | ---: |
| Throttled mobile median LCP | 2.224 s | 2.580 s | **2.552 s** |
| Lighthouse mobile Performance | 97 | 89 | **92** |
| Lighthouse desktop Performance | 96 | 97 | **97** |
| Accessibility, mobile / desktop | 100 / 100 | 100 / 100 | **100 / 100** |
| Best Practices, mobile / desktop | 100 / 100 | 100 / 100 | **100 / 100** |
| Homepage CLS | 0 | 0 | **0** |

The LCP comparison used five alternating pairs of cold Pixel 7 Chromium sessions with cache disabled, 4× CPU slowdown, 150 ms latency, 1.6 Mbps down and 750 kbps up. Each observed through load plus six seconds. Corrected LCP ranged from 2.548 to 2.616 s. Previous ZIP LCP ranged from 2.552 to 2.940 s. All ten samples recorded zero CLS and zero failed requests. Local timings include loopback delivery and local compression. [All ten timing samples](../../test-results/targeted-interaction/perf.json)

The first multi-category Lighthouse 13.6.0 audits scored 88 mobile / 96 desktop on the correction and 94 / 96 on the old archive. Both profiles of both archives scored 100 for Accessibility, Best Practices and production SEO. To check the mobile score difference, five additional performance-only audits per build and profile ran sequentially in alternating order, matching the category scope of the hosted performance audit. Their medians appear in the table. Corrected mobile scores were 86, 95, 92, 92 and 92. Previous mobile scores were 89, 85, 89, 82 and 95. The paired results showed no median regression attributable to the interaction change. The local measurements did not reproduce the absolute hosted mobile values. [Paired scores and raw report index](../../test-results/targeted-interaction/lighthouse-paired.json) · [Initial corrected mobile audit](../../test-results/targeted-interaction/lh-candidate-mobile.json) · [Initial corrected desktop audit](../../test-results/targeted-interaction/lh-candidate-desktop.json) · [Release results](../../test-results/targeted-interaction/release-results.json)

## Owner decisions

- [ ] Accept the local interaction evidence and the artifact hashes above. Owner ______ Date ______
- [ ] If desired, separately authorize a future restricted preview verification of this exact preview hash. A hosted browser or CDN measurement of this correction requires a new upload.
- [ ] Review the independent privacy containment scope, outage tradeoffs and reopening gates. Production and historical files still require action by authorized account owners. [Executable containment checklist](owner-privacy-containment-checklist.md)
- [ ] Any future production publication requires explicit authorization of the production hash, an accepted clean fallback, release window and incident disposition. No deployment, push, merge, visibility change, history rewrite, deletion or analytics activation was performed in this work.
