# VGL SEO 91252cc hosted draft

23 November 2026 · Branch `feat/vgl-technical-seo` · Repository `Vignesh-10032000/vigneshgrowthlab-portfolio`

## Deployment

| Field | Verified value |
| --- | --- |
| Candidate commit | `91252cc972072faa3f8ddebf3e46be94815752da` |
| Protected ZIP SHA-256 | `ee022814b8906c3b4102ffe5b739d9f1d44b3d8c31bcab72e9878bb4fa38b81b` |
| Netlify project ID | `252822fe-8702-4569-8d63-ceb8d24858ec` |
| Draft deploy ID | `6b04610aeafe45f3138c8f31` |
| Draft permalink | [Open the noindexed draft](https://6b04610aeafe45f3138c8f31--vigneshgrowthlab.netlify.app) |
| Production deploy before and after | `6ad607e193ed1839919e7190`, commit `93accc8962dc21d5630ed9f9e7a84e91025ec129` |

Netlify API metadata tied the site ID to `vigneshgrowthlab.dev` and the GitHub repository before the upload. The local and GitHub branch tips matched the requested commit. Both ZIPs and all 51 entries verified. The protected archive adds only `X-Robots-Tag: noindex` to the global `_headers` rule. The isolated publish directory matched the draft manifest.

One Netlify CLI upload of that directory used `--no-build` and the verified site ID. Netlify returned a ready deploy in the `deploy-preview` context. The manual CLI upload has a null Git commit reference in Netlify. The verified Git tree, staged hashes, recorded CLI response, and served bytes establish provenance. Netlify reported the same published production deploy ID after the upload. The permalink is for this release review.

[Preflight](../../test-results/netlify-preview-91252cc/authorized-draft-artifact-verification.json) · [Production baseline](../../test-results/netlify-preview-91252cc/production-before.json) · [CLI response](../../test-results/netlify-preview-91252cc/authorized-deploy-response.txt) · [Verified deployment](../../test-results/netlify-preview-91252cc/hosted-deployment.json)

## Hosted HTTP and SEO

| Check | Hosted result |
| --- | --- |
| Homepage | HTTP 200, exact frozen HTML, one prerendered `VIGNESH GROWTH LAB` H1, effective `X-Robots-Tag: noindex`. |
| Head metadata | Title, description, production canonical, OG and Twitter/X metadata match the archived homepage. |
| Structured data | Organization and LocalBusiness entity, WebSite, and four Service entries. |
| Restaurant | `/restaurant` returns 301 to `/restaurant/`. The slash route returns 200 and the exact noindexed restaurant document. |
| WhatsApp short links | `/hi` and `/hi/` return 302 to the expected WhatsApp path and inquiry text. The HTTP probes leave the redirects unfollowed. |
| Missing routes and assets | Nested missing route and `/assets/missing-vgl-91252cc.js` return the custom 404. `/llms.txt` returns 404. The direct custom 404 document carries `noindex`. |
| PDFs | Both files return `application/pdf` and `X-Robots-Tag: noindex`. |
| Cache policy | All seven hashed assets return `Cache-Control` with `max-age=31536000` and `immutable`. |
| Crawl files | `robots.txt` and `sitemap.xml` match the frozen bytes. The sitemap lists the production homepage. |
| Media transport | Both MP4s return HTTP 206 and `video/mp4` on byte-range probes. |

All 48 served content files matched the frozen bytes. The two routing files were verified in the isolated publish directory. The remaining archive entry is an unreferenced, zero-byte `images/workflow/.gitkeep` marker, which returned the custom 404. The raw HTTP assertion preserves that discrepancy.

[Raw HTTP results](../../test-results/netlify-preview-91252cc/hosted-http.json) · [Metadata and media HTTP results](../../test-results/netlify-preview-91252cc/hosted-seo-and-media-http.json) · [Artifact comparison](../../test-results/netlify-preview-91252cc/hosted-artifact-comparison.json)

## Hosted browser smoke tests

The Playwright suite exercised desktop Chromium, Pixel 7 emulation on Chromium, and iPhone 14 emulation on WebKit. It selected 45 cases. The first pass recorded 40 passes, two expected desktop skips for mobile menu tests, and three connection failures before application assertions. Two started with TLS `ECONNRESET` and one with Chromium `ERR_CONNECTION_CLOSED`. All three cases passed on isolated reruns. The final accounting is 43 passing runnable cases and two skips.

Coverage included the preloader, prerendered content with JavaScript disabled, hydration and console monitoring, mobile menu and viewport fit, Projects anchor, pinned services wheel, marquee, dialog open and close, form validation, and the WhatsApp handoff. Conversion tests used synthetic form data and intercepted navigation. The Projects link landed on the actual preview in all three regular smoke profiles.

[Initial Playwright report](../../test-results/netlify-preview-91252cc/hosted-smoke.json) · [Focused rerun summary](../../test-results/netlify-preview-91252cc/hosted-smoke-rerun-summary.json)

## Hosted accessibility and font fallback

All six accessibility and keyboard cases passed across the three requested profiles. Axe scanned eight states per profile. The raw mobile reports flagged the original VGL wordmark once per device over the services backdrop. The test applies the WCAG logo-text exemption only to that wordmark. Keyboard checks covered menu operation, revealing the pinned service cards, trapping and returning focus in the dialog, and tabbing through contact fields. WebKit exercised link focus programmatically in keyboard modality because the emulation's default Tab behavior skips links.

Manual screenshot review covered the active service CTA and its focus ring, project-dialog focus, Android form errors and selected options, and the mobile menu over the green services background. The moving services cards and opening WebKit menu showed backdrop bleed-through. Settled iPhone navigation labels remained legible in the sampled state. The floating WhatsApp control can overlap the lower menu CTA at the compact iPhone viewport. [Settled WebKit menu](../../test-results/netlify-preview-91252cc/hosted-ios-services-menu-settled.png)

The hosted fallback experiment blocked Google Fonts in desktop Chromium, Android Chromium, iPhone WebKit, and desktop Firefox. In all four profiles the homepage retained one H1, fit the viewport, cleared the preloader and landed on Projects. This covers the simulated font-DNS failure. The cause of the original local anchor miss remains unconfirmed.

[Hosted axe and keyboard results](../../test-results/netlify-preview-91252cc/hosted-axe.json) · [Font fallback and media results](../../test-results/netlify-preview-91252cc/hosted-fallback-and-media.json) · [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum)

## Hosted video playback and captions

| Clip | Hosted result | Release impact |
| --- | --- | --- |
| Rani Sarees testimonial | Playback time advanced and the video dimensions were available on the three requested profiles and Firefox. The 720 × 1280 source was displayed in a 16:9 `object-fit: cover` player. No caption track was present. The matching frozen source frames show a filmed speaker and no open captions in the sampled frames. | Synchronized captions are required for the testimonial. |
| n8n workflow | Desktop and Android Chromium profiles advanced playback with zero decoded video dimensions and zero reported video frames. Firefox timed out with a media-engine error. iPhone WebKit displayed a picture. At 14 seconds, the 356 px-wide player showed the center of the portrait video because `object-fit: cover` crops the frame. That cut off the source's lower captions. No separate caption track was present. | Provide browser-compatible video and readable synchronized captions. |

The two hosted MP4s are byte-identical to the frozen media and support byte ranges. The n8n source uses HEVC. The browser results point to decoding compatibility and player cropping as distinct problems. The current tool session cannot render audio for direct listening. Local speech recognition was unreliable for wording and timing. Human review of speech, meaningful sounds, caption accuracy, and synchronization remains outstanding.

[Hosted video frame at 14 seconds](../../test-results/netlify-preview-91252cc/hosted-mobile-iphone-n8n-14s.png) · [Matching uncropped source frame](../../test-results/netlify-preview-91252cc/media/n8n-workflow-frame-14.png) · [WCAG prerecorded captions](https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html)

## Production decision

**NO-GO for production.** Hosted SEO, routing, artifact verification, and the targeted functional checks meet their gates. The Rani Sarees caption gap and the n8n playback and caption issues remain release blockers. The draft is available for review with the frozen payload. The production deploy still points to the preflight deploy ID. [Production recheck](../../test-results/netlify-preview-91252cc/production-recheck.json)

## Rollback

Production still points to `6ad607e193ed1839919e7190`, so this review requires no production rollback. If a distinct production release is later authorized and fails verification, select the last known-good atomic deploy in Netlify, confirm its deploy ID and commit, and make the switch only under production authorization. Coordinate Git auto-publishing so a subsequent build cannot replace the recovery deploy. Verify the restored homepage, redirects, restaurant, custom 404, PDF headers, robots, sitemap, and intercepted WhatsApp handoff before closing the incident. [Netlify rollback guidance](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#rollbacks)
