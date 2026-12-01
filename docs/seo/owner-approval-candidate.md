# VGL owner-approved local candidate

26 November 2026 · IST

## Source and implemented decisions

Work is in the existing `codex/vgl-seo-latest` working tree at `91252cc972072faa3f8ddebf3e46be94815752da`. The earlier [implementation and evidence register](owner-handover-implementation.md) records the technical baseline. This phase supersedes its commercial-policy approval and POS-link gates. Netlify still reports published deploy `6b04eb739b79507df1c0f2f6` from production merge `2a0ede8114f598c298c55524c0ee685425c7ea2c`. Refresh the Git refs and deploy details just before any release.

- Implemented terms and conditions, refund and cancellation, warranty and support, software licensing and ownership, and website/service disclaimer. The contract, project-specific scope, statutory rights, delayed payment, confidentiality, hosting, IP, dispute and liability clauses follow master handover sections 10.4 and 10.7–10.19. Agreement-specific milestones, warranty eligibility, refund timing, renewals and licence scope follow the accepted quotation or agreement. The owner's approval covers implementation. Applicable legal review and actual policy publication dates remain release checks.
- Verified the supplied certificate against each owner-confirmed field. The original matches the earlier private copy. The MSME page includes the seven approved public values and gives the Organization an Udyam identifier in that page’s structured data. The certificate, address fields and unrelated sensitive fields stay outside the build. VGL’s own invoices remain GST-unregistered and use ordinary invoices or receipts. [MSMED Act](https://www.indiacode.nic.in/bitstream/123456789/19412/1/msme_act_2006.pdf) · [CGST Act](https://cbic-gst.gov.in/hindi/CGST-bill-e.html)
- The VGL POS product case study and modal offer a WhatsApp demo request. The retired billing host is absent from marketing pages and client JavaScript. The approved enquiry points at the verified VGL WhatsApp number. The direct HackerRank certificate URL returned HTTP 200 with browser headers and replaced the iframe link. LinkedIn returned 999 to automated clients and remains an owner-supplied link with manual verification pending.
- The final inventory covers 27 canonical pages. The shared page inventory generates sitemap entries, HTML metadata, breadcrumbs, and footer links. Legal pages link to related policies. The restaurant concept remains a separate noindexed page. The hosted edge must still be checked after authorised preview upload.
- Reviewed all 12 public WebP proof variants. The workspace displays are obscured. The POS derivative shows menu tiles and excludes order and transaction details. Storefront crops exclude browser controls. The NextGen screenshot includes a historical product offer as visual evidence. All derivatives were checked for EXIF, XMP and ICC payloads. [Historical PDF remediation plan](historical-pdf-remediation.md)

## Account and release checks

The owner will complete GBP, WhatsApp Business, Bing Webmaster Tools and GA4 account configuration. The default production and review artifacts keep GA4 disabled. QA uses a separate enabled local build mapped to a simulated production origin with outbound Google requests intercepted and synthetic test values. Before enabling collection on the custom domain, confirm the existing stream ID, automatic form/outbound/history measurements, advertising settings, key events, retention, redaction, Tag Assistant, Realtime and DebugView. Verify the actual provider and client-data practices and applicable consent, retention, and grievance duties. Insert the actual effective dates when the policies go live. [GA4 runbook](ga4-measurement.md) · [MeitY rules and commencement notifications](https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa)

The preview ZIP is a local handoff for explicit non-production upload approval. It contains a global `X-Robots-Tag: noindex` rule. After approved upload, check the header on the immutable preview URL and inspect homepage, policies, assets, demo, sitemap, redirects and blocked document paths. Netlify noindex controls indexing. The account currently reports no password or SSO protection. Any access-control changes require separate approval.

For an approved release, review the clean Git diff and intended commit, verify the Git-built production tree, confirm preview-wide noindex is absent in production, and smoke test the custom domain. The currently published deploy still exposes both PDFs. Select a clean fallback before approving historical deletion and avoid restoring an exposed build as normal rollback. [Netlify release checklist](final-production-release-gate.md) · [Netlify deploy management](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/)


## Review artifacts

Both archives contain 70 files and passed archive integrity and SHA-256 manifest checks. They share the same site payload. Only `_headers` differs in the preview overlay. The production header lacks the preview-wide directive. The two archives are under the ignored local `test-results/owner-phase-artifacts/` directory.

| Archive | SHA-256 |
| --- | --- |
| `production.zip` | `ea63a9e5e323350e91469b46fc3e9950eead28fb7016a1ac465764a0dbc0807b` |
| `deploy-preview.zip` | `1c4017fe66cf9a5da20ece7c969b0ffd2a9029e0bcb6c099e3a02d78c962b889` |

The package checks verified 27 canonical sitemap URLs, absence of the retired POS origin, absence of the GA4 loader in the disabled build, and exclusion of source files, PDFs, original JPEGs, video and nested archives. The archive content hashes were also compared with the private evidence hashes. The local source manifest fingerprints the exact build inputs.


## Final performance phase

The entry bundle now loads the homepage animation code only on the homepage. The prerender adds home-only JS and CSS preload links. Service, project and policy pages keep their existing interactive consent code and omit the animation bundle. In the local cold-load comparison with Google Fonts stubbed, the median pricing page JS transfer went from 197,633 bytes to 78,489 bytes and resource transfer went from 300,254 bytes to 178,977 bytes. These figures compare the pre-phase lab run with the GA4-enabled code-split lab build. Homepage transfer varied slightly and the observed lab paint timings did not establish a homepage speed gain.

A desktop audit with real Google Fonts exposed a late wrap in the hero and navigation. The local desktop Lighthouse CLS measurement was 0.685 before the change and 0 on the final packaged candidate. Mobile also measured 0. Google Fonts now uses optional rendering, so on a cold or slow request the initial visit may use the fallback font. Local desktop and mobile Lighthouse each reported 100 for accessibility, best practices and SEO. The DevTools audit excludes the overall Performance category. The historical production PSI snapshot and local results are separate measurements. Hosted PSI and field data still require public candidate access.

## Validation

- Clean locked install, build, lint and whitespace checks passed. The npm dependency audit returned zero advisories.
- The full run against the exact final production package passed 281 regression and SEO checks, with 16 expected skips, zero failures and zero retries across 11 profiles. Report at `test-results/owner-phase-final-regression.json`. A separate simulated homepage bundle failure preserved readable content and the Cookie Settings policy link.
- The three-profile GA4-enabled test build passed 21 accessibility and consent checks with zero skips, failures or retries. The run covered axe across all ten policy pages plus synthetic GA4 acceptance, refusal, withdrawal, preview isolation and event payloads. This build preceded the final font display parameter change. Final desktop and mobile Lighthouse checks ran against the exact packaged build. Consent report at `test-results/owner-phase-consent-and-accessibility.json`.
