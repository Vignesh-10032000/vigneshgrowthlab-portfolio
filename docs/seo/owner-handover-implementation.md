# VGL SEO implementation and release plan

25–26 November 2026 · IST · Initial local candidate

The [owner-approved follow-up](owner-approval-candidate.md) records the additional implementation and supersedes this report’s earlier approval statuses.

## Phase 0 · Reconcile the source and production

Read the owner handover and all four archived reports. The standalone handover and ZIP copy are byte-identical. The hosted draft's video findings remain valuable historical evidence. The owner's later decision to replace both embeds controls this implementation.

- Local branch `codex/vgl-seo-latest` starts at `91252cc972072faa3f8ddebf3e46be94815752da` plus unfinished GA4 and reporting work. Current GitHub `main` is merge `2a0ede8114f598c298c55524c0ee685425c7ea2c`. Both have tree `a04341598ae3cc963610ffc090f6a6bb5583176c`. [GitHub main](https://github.com/Vignesh-10032000/vigneshgrowthlab-portfolio/commit/2a0ede8114f598c298c55524c0ee685425c7ea2c)
- Netlify confirms published production deploy `6b04eb739b79507df1c0f2f6` for that merge. The live custom domain serves the prerendered homepage, one H1, one JSON-LD graph, robots and a homepage-only sitemap. It returns a true unknown-route 404, normalises the restaurant slash path, redirects both business card URLs to WhatsApp, and redirects the Netlify site alias. The restaurant remains a noindexed concept. The live homepage still has two embedded videos. Its initial HTML and linked application JS contain no GA4 tag markers. The HTML references Google Fonts. Pricing and privacy currently return 404. [Production site](https://vigneshgrowthlab.dev/) · [Published deploy](https://app.netlify.com/projects/vigneshgrowthlab/deploys/6b04eb739b79507df1c0f2f6)
- Both legacy PDFs were live as noindexed downloads. The Udyam source PDF includes private address fields. This candidate removes the downloads and the public and source copies from its working tree. Existing Git history and Netlify deploys still contain them. Treat any repository-history or old-deploy remediation as a distinct owner decision. The production and historical PDFs should be included in the privacy acceptance check.
- The live VGL POS origin and `/login` both returned HTTP 404 on repeated checks. Confirm the intended application deployment and working endpoint in a real browser before approving the portfolio link.
- Historical GSC evidence covers 21–23 November, with 32 impressions, 0 clicks, CTR 0% and average position 5.1. Google indexed the homepage and accepted a recrawl request in the owner session. SearchFit showed zero accessible brands, and the original export was unavailable in the supplied material and Downloads search. Obtain owner export for current usage or grant authorised read access. The tiny historical sample supports baseline reporting only.

## Phase 1 · Consent and measurement

Continue the existing analytics adapter and `vgl:conversion` seam. The Vite opt-in flag is off by default. The site allows only the exact HTTPS production origin and routes in the public page inventory. It sends one manual view per consented document from the known canonical path with a blank referrer. It sends contact action names and allowlisted service, project and filter IDs. The WhatsApp link and form handoff remain distinct from measured sales and completed messages. Withdrawing consent disables collection, expires accessible host cookies and reloads the page to unload the running tag. The footer settings and consent policy are available across marketing pages. [Google Consent Mode](https://developers.google.com/tag-platform/security/concepts/consent-mode)

The form builds the message in the browser and passes it to WhatsApp when activated. Netlify serves the site. Google Fonts receives font requests independently of analytics consent. The privacy notice describes these flows and the optional GA4 path. Verify server/vendor processing, retention, client applications, grievance handling, and any separate support or backup practices before putting the notice into effect. Confirm the actual analytics cookie suffixes and duration under the chosen configuration during authorized production measurement verification.

The local suite intercepts the tag and uses synthetic interactions. Validate actual Google tag traffic after authorization. In the existing GA4 stream, verify the ID, disable Enhanced Measurement and automatic form, outbound and history events, keep Google Signals and advertising features off, check linked destinations and redaction, review the proposed two-month event retention, and enable `VITE_GA4_ENABLED=true` only in the approved Netlify production build. Use Tag Assistant, Realtime and DebugView to inspect the first view, reject/accept/withdraw paths, reload, preview isolation and event payloads. Mark selected enquiry events as intent key events after verification. Link the existing GSC property to GA4. See [the analytics runbook](ga4-measurement.md).

## Phase 2 · Search research, IA, Local SEO, AEO and GEO

Public competitor pages show three useful intent patterns. THE SANJ publishes separate billing, retail and ERP feature content. Afat Tech focuses on Pollachi websites and hosting. RYZO places nearby delivery and business workflows in its service narrative. These are competitor descriptions. VGL pages focus on directly evidenced local installations, actual product scope, and customer questions. [THE SANJ](https://www.thesanj.com/) · [Afat Tech](https://www.afattech.com/) · [RYZO](https://ryzotechnologies.com/areas-we-serve.html)

| Route | Seed intent | Questions and supporting links |
| --- | --- | --- |
| `/` | Vignesh Growth Lab, business software Pollachi | Local identity, pricing, projects, service categories, direct contact |
| `/services/pos-billing-software/` | POS billing software Pollachi, restaurant POS Pollachi, Coimbatore billing software | Stock, offline billing, receipts, device compatibility, retail starting price and Android restaurant case |
| `/services/website-development/` | Business website Pollachi, website development Coimbatore | Landing page vs catalogue, scope, pricing, Rani example |
| `/services/custom-software/` | Custom software Pollachi, inventory and quotation software | Approvals, stock movements, requirements and KMS Vision |
| `/services/erp-development/` | ERP development Tamil Nadu | Modules, approvals, migration and acceptance |
| `/services/crm-development/` | CRM developer Tamil Nadu | Follow-up, CRM vs ERP, permissions and export |
| `/services/whatsapp-automation/` | WhatsApp business automation, Instagram enquiry workflows | Consent, templates, approvals, handoff and operating costs |
| `/services/android-app-development/` | Native Android business apps | Offline data, printer and device testing |
| `/services/e-commerce-development/` | E-commerce website developer Coimbatore | Catalogue vs checkout, payment and fulfilment, NextGen Toys and VELNIRAI |
| `/services/ai-workflow-automation/` | AI business workflow automation | Data boundaries, human review, operating costs |
| `/projects/` and six case studies | VGL project evidence and project name | Classification, project scope, approved images and related service |

Seed terms have no measured volume in this report. Before expanding local content, map fresh GSC queries to routes by click, impression, CTR, position, device and geography. Compare public results and business listings for Pollachi and Coimbatore. Validate service availability and search intent before adding Tamil-language material, additional specialties or any geographic landing page.

The route inventory is shared by sitemap generation, prerendering and analytics. Initial HTML has visible content, one H1, own canonical, title, description, social metadata and linked JSON-LD. Use the shared Organization, founder Person and WebSite IDs, with Service nodes and BreadcrumbList where relevant. Published service-area copy supports Pollachi without a physical public address. The prior LocalBusiness node represented Pollachi as an address. The candidate uses Organization with areaServed for this service-area business. Preserve footer and in-page links to real source material. The current crawl policy is permissive. Owner review of search and training crawler preferences precedes changes to that policy. [Google AI features and websites](https://developers.google.com/search/docs/appearance/ai-features) · [GBP service-area guidance](https://support.google.com/business/answer/9157481)

## Phase 3 · Portfolio and redaction

Client project publication permission is owner-confirmed. The working candidate uses static proof and case studies. Client sites for Rani Sarees, NextGen Toys and VELNIRAI returned HTTP 200 and matching titles. VELNIRAI is designated family-owned and VGL POS is a VGL product. Rani's case covers the catalogue and WhatsApp enquiries. Keep the restaurant listing generic until preferred Latin spelling is established. The supplied photograph shows the installed screen and Tamil signage. The second printer request remains outside delivered scope until completion is confirmed. KMS Vision is described in prose while its login screenshot stays private. Existing unsubstantiated statistics, testimonial wording, operational commitments, workplace cases and unsupported project claims were removed from marketing copy.

| Public derivative | Treatment | Gate |
| --- | --- | --- |
| Founder portrait | Fresh WebP encodes and metadata stripped | Review composition |
| Workstation | Cropped, monitor/phone/tablet content blocked, metadata stripped | Review redaction at actual dimensions |
| Restaurant counter | Crop limited to menu tiles, excludes status bars, order pane and gallery UI | Keep bill, login, printer and transaction frames private |
| Rani catalogue | Browser chrome and shop header excluded, metadata stripped | Confirm no stale advertised offer is presented as current |
| NextGen Toys and VELNIRAI storefronts | Crop to visible site content, remove browser chrome and device details, strip metadata | Treat pricing within captured UI as historical visual evidence |
| Old videos, testimonial captures, original PDFs and sensitive screen captures | Byte-verified copies outside the checkout before removal | Check the artifact, prior deploys and Git history independently |
| GBP and WhatsApp management screenshots | Remain in the supplied private ZIP | Use their values to reconcile profiles only |

Use exact testimonial wording with rights confirmation and a verified reel link if supplied. The public site uses brand profiles where identity is verified. Third-party studio, profile management and private app screens stay outside the public build.

## Phase 4 · Legal and business trust approval register

| Handover clauses | Candidate and approval status |
| --- | --- |
| 10.1 business identity and 10.7 MSME | Repository certificate matched enterprise name, registration number and Micro classification for 2026–27. Publish registration details as text after confirming current status and applicable engagement eligibility. Preserve payment protection in agreed terms and invoices. Residential data stays private. |
| 10.2 privacy, 10.3 cookies, 10.18 updates and 10.19 grievance | Owner approved principles. Local policies cover observed website flows. Before release, confirm actual vendor practices, retained records, operational safeguards, grievance handling and any address or officer obligation. Set effective date to the actual authorized publication date. |
| 10.5 pricing and 10.6 GST | Owner-approved starting prices, custom quotations, ordinary invoices and unregistered GST status appear in pricing. Confirm any change of registration status before publication. Review agreed milestones and additional costs in the quotation. |
| 10.4 terms, 10.8 refund, 10.9 warranty and support, 10.10 licensing, 10.11 client confidentiality, 10.12 hosting | The full drafts remain in the private handover under the cited clause numbers. Owner and legal review is required for the scope and acceptance terms, misuse remedies, refund amounts and timing, eligible warranty/AMC, licences and transfer, NDA/DPA, backup and hosting/export/termination model. Enable `/terms-and-conditions/`, `/refund-policy/`, `/support-policy/` and `/software-licensing/` once accepted. |
| 10.13 project rights, 10.14 disclaimer, 10.15 liability and 10.16 disputes | Project permission and separate media rights apply as above. Owner and adviser approval remains required for `/disclaimer/`, AI/accounting notices, enforceable exclusions, governing law and jurisdiction. Preserve mandatory and MSME remedies. |
| 10.17 accessibility | Candidate includes an accessibility feedback page and scoped keyboard/automated checks. Owner review required before publishing any formal statement or commitment. |

Check the MSMED Act sections 15–18, CGST registration and collection rules, DPDP Act and phased rules, IT Act, Contract Act, Copyright Act, Consumer Protection Act and applicable rules with an Indian adviser. MeitY publishes Act commencement and enforcement notifications separately. Rule 1 of G.S.R. 846(E) lists immediate, one-year and eighteen-month commencement groups from Gazette publication. Review the applicable groups and subsequent notifications before release. Match the policy to the effective dates and actual practices at release. Confirm agreement facts before making entity-specific liability, retention, jurisdiction or remedies claims. [India Code](https://www.indiacode.nic.in/) · [MeitY rules and enforcement timeline](https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa) · [CBIC CGST Act](https://cbic-gst.gov.in/pdf/CGST-Act-2017-amended-01012022.pdf) · [Gazette notification G.S.R. 846(E)](https://egazette.gov.in/WriteReadData/2025/267650.pdf) · [Udyam](https://udyamregistration.gov.in/) · [MSME Samadhaan](https://samadhaan.msme.gov.in/)

## Phase 5 · Owner-managed accounts and measurement

- GBP. Open the existing profile and confirm eligibility for scheduled in-person service. Verify true service areas and hours, hide the residential address, check category availability, add the approved phone and custom domain, review the proposed description in the handover, add genuine service proof, and capture the stable public listing URL. The supplied share link resolved to Google Search during this audit. Confirm the actual listing and review link before adding them. Request honest reviews only.
- WhatsApp Business. Update the existing website to the custom domain and use true software, website and automation categories. Confirm contact information and hours with the owner.
- GSC. Preserve the verified domain property and the accepted historical request. After release, submit the current sitemap and request indexing selectively for important new pages. Review page indexing, errors, links and field data when available.
- Bing. Verify or import the existing GSC property after owner authorization, submit the sitemap and review crawl and index reports. Optional IndexNow applies to changed canonical public URLs. Decide separately whether to enable it.
- Maintain a weekly and monthly view of impressions, clicks, CTR and position by landing page and query. Compare device and territory, contact-intent events after consent, and independently confirmed enquiries. Annotate release dates. Plan educational content grounded in billing, inventory, websites and automation buyer needs, authentic mentions and owner-approved outreach.

## Final implementation phase · Performance

Start after the content, privacy, account decisions and release scope are resolved. Historical PSI showed mobile 87 with LCP 2.6 s and CLS 0. Desktop measured score 77, LCP 0.4 s and CLS 0.345. The owner session recorded about 12,027 KiB transferred and limited field data. Preserve that snapshot, then gather a current baseline and repeated like-for-like mobile and desktop lab runs. Profile layout shifts and resource transfer, the preloader, GSAP, font loading, media sizing, unused scripts and cache. Compare LCP, TBT, CLS and bytes with matched conditions. Report field LCP, INP and CLS when available. Re-run interaction, consent and accessible navigation checks after changes. Current work removes the approved video embeds and crops assets for privacy. General performance optimization is pending.

## QA and controlled release

Run locked install, lint, build, full dependency audit and `git diff --check`. Verify all canonical routes without JS, validate the graph and sitemap, scan built files and compare local render with hosted responses. Exercise the desktop, tablet and mobile Playwright matrix, keyboard, axe, synthetic WhatsApp handoff, GA4 consent and sanitisation, real 404, redirects, demo exclusion, removed sensitive downloads, preview noindex and hashed asset cache. Check the POS link in its actual application and inspect all candidate asset derivatives. Record exact outcomes by test and isolate network retries.

For an approved publish, refresh Git refs and Netlify state, capture the current immutable rollback deploy and exact candidate commit/tree. Verify branch rules, preserve the existing live deploy with approved auto-publishing controls, and use the Git-built Netlify production candidate. Check the build log, artifact, cache and headers, preview protections and lack of homepage noindex on the custom domain. Publish only after explicit approval, complete desktop/mobile and HTTP smoke checks and record the new commit/deploy IDs. If critical checks fail, request rollback authorization, restore the confirmed-good immutable deploy, repeat smoke, and reconcile Git using a reviewed revert. A prior rollback may restore the sensitive PDF exposures. [Existing release procedure](final-production-release-gate.md) · [Netlify deploy locks](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#locked-deploys)

### Local verification results

- A clean locked install succeeded in an isolated directory. Build, lint and worktree whitespace checks passed. Updating the Vite 6 lock to 6.4.6 cleared the dev advisory. The full npm audit returned zero advisories. The client bundle still exceeds Vite’s chunk-size warning threshold.
- The artifact scan found 22 canonical marketing pages with one H1 and one parseable JSON-LD graph with unique node IDs each. The restaurant concept is an additional file with its own noindex. Production and preview flag checks passed. The 12 public evidence derivatives have stripped metadata. The production build contains zero PDFs, JPEG originals or MP4s.
- All 44 SEO cases across the 11 configured profiles passed. A separate desktop Chromium, Android Chromium and iPhone WebKit batch passed 22 consent, project, axe and keyboard checks with two expected touch skips. Playwright printed the pass summaries. Writing absolute-path JSON to the D drive root failed after both completed batches, so use console counts for those runs.
- The final Playwright matrix passed 270 cases with 16 expected skips, zero failures and zero retries across all 11 profiles. The ignored evidence file is `test-results/vgl-handover-complete.json`. Separate Chromium checks at widths of 320 px and 1366 px passed the axe, horizontal overflow, hydration and initial keyboard-focus checks on representative service, project and privacy routes.
- The Netlify edge for the candidate, actual GA4 stream settings, Tag Assistant, Realtime and DebugView remain owner-authorized release checks.
