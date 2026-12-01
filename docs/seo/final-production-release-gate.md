# VGL final production release gate

23 November 2026 · India Standard Time

**CONDITIONAL GO for the verified candidate.** The frozen production package passes the SEO and integrity checks. The owner must authorize the release, verify the Git-built Netlify production deploy while publishing is paused, and pass the custom-domain smoke checks after publishing. The owner has deferred the two previously documented video issues. Full WCAG conformance remains unverified.

## Release inputs

| Input | Verified value |
| --- | --- |
| GitHub repository | [Vignesh-10032000/vigneshgrowthlab-portfolio](https://github.com/Vignesh-10032000/vigneshgrowthlab-portfolio) |
| Candidate branch and commit | `feat/vgl-technical-seo` at `91252cc972072faa3f8ddebf3e46be94815752da`, verified against the remote tip |
| Candidate Git tree | `a04341598ae3cc963610ffc090f6a6bb5583176c` |
| Current GitHub `main` and candidate parent | `93accc8962dc21d5630ed9f9e7a84e91025ec129` |
| Frozen production ZIP SHA-256 | `20c7e7d8aa47b3e476d85c952476c9ca864084268094306a9c7dab54280c30a9` |
| Protected draft ZIP SHA-256 | `ee022814b8906c3b4102ffe5b739d9f1d44b3d8c31bcab72e9878bb4fa38b81b` |
| Netlify project and draft | Project `252822fe-8702-4569-8d63-ceb8d24858ec`, [draft `6b04610aeafe45f3138c8f31`](https://6b04610aeafe45f3138c8f31--vigneshgrowthlab.netlify.app/) |
| Current published production and rollback target | [Deploy `6ad607e193ed1839919e7190`](https://app.netlify.com/projects/vigneshgrowthlab/deploys/6ad607e193ed1839919e7190), commit `93accc8962dc21d5630ed9f9e7a84e91025ec129`, status `ready`, branch `main`, context `production` |

The tracked index and worktree were clean at the start, and the candidate diff passed `git diff --check`. The workspace had untracked `.serena/` files and the existing hosted QA report. This gate adds one local Markdown file. GitHub releases the committed tree, so use the remote branch and keep all local untracked files out of this release. GitHub's public branch and effective-rules endpoints reported `protected: false` and no active branch rules for `main`. No open candidate-to-`main` PR was visible. The restricted classic protection endpoint returned HTTP 401. Recheck the live merge box and repository rules with owner access before merging. [GitHub branch rules API](https://docs.github.com/en/rest/repos/rules#get-rules-for-a-branch)

Both ZIP digests and all 51 entries in each manifest matched. The protected manifest records the exact candidate commit, Git tree, and original archive digest. The frozen headers, redirects, robots, sitemap, 404 and restaurant HTML match the candidate's Git blobs after normalizing Windows CRLF. The draft ZIP differs only in `_headers`, where it adds one `X-Robots-Tag: noindex` beneath `/*`. Netlify identifies the hosted draft as a CLI `deploy-preview` with no Git commit ref and no publish timestamp. Its homepage still serves the frozen HTML with `X-Robots-Tag: noindex`. The recorded comparison matched 48 served content files and two staged routing files. The remaining ZIP member is an unserved, zero-byte `.gitkeep`. [Frozen manifest](../../test-results/contrast-rc/deployment-artifact.json) · [Protected manifest](../../test-results/netlify-preview-91252cc/preview-manifest.json) · [Hosted comparison](../../test-results/netlify-preview-91252cc/hosted-artifact-comparison.json)

## Netlify configuration and freshness

| Check | Result |
| --- | --- |
| Git source and trigger | GitHub repo and production branch `main` confirmed in the authenticated site API. Builds are active. The API reports no skip-automatic-build flag, no ignore filter and no active lock on the published deploy. A new commit on `main` is expected to trigger a production-context build and, with auto-publishing active, publish it on success. Review contributor permissions and check for `[skip ci]` or `[skip netlify]` on the release commit. |
| Deploy contexts | Allowed branch list contains `main` only. The protected CLI draft bypassed the Git build. A PR Deploy Preview, if created, can provide feedback before merge. Use the separately built production-context deploy for release approval. |
| Effective command and output | Netlify API shows repository root, no custom config file path, a blank UI build command and UI publish path `.`. The candidate root `netlify.toml` overrides those defaults with `npm run build` and `dist`. The npm script builds with Vite and runs the SSR prerender. There are no production context overrides or preview overlays in Git. |
| Build environment | Netlify reports the Noble build image, active Node major `22` and image default `24`. The production/build environment endpoint returned no keys, and Git has no Node version file. The build needs dev dependencies. The locked ESLint requires Node 22.13+ on the active Node line. Verify the exact patch version, dependency installation, build command and publish directory in the new Netlify log. |
| Rollback availability | The Netlify project and deploy APIs reported the ready published deploy above. Its immutable permalink returned the same 3,164-byte homepage as the production domain, SHA-256 `7cd7d7901df3c663402ccc870f9ecf7e15e8bc9eeef8883999d1e6a36250b264`. The permalink carries a noindex header while the live homepage has none. Capture the current ID immediately before release and use the custom domain for indexability checks. |

[Netlify project deploys](https://app.netlify.com/projects/vigneshgrowthlab/deploys) · [File-based build settings](https://docs.netlify.com/build/configure-builds/file-based-configuration/) · [Node and dependency selection](https://docs.netlify.com/build/configure-builds/manage-dependencies/) · [Production deploy behavior](https://docs.netlify.com/deploy/deploy-types/production-deploy/)

## Production candidate SEO and functionality

| Check | Evidence |
| --- | --- |
| Homepage and branding | The frozen 293,284-byte HTML has prerendered VGL content, the `#work` Projects anchor and exactly one `VIGNESH GROWTH LAB` H1. SHA-256 `7b86ae4dfd31522e6021656cc482d2b699983ffe2dca31f82cdaa119878feacc` matches the current hosted draft body. The prior hosted review covers hydration, branding, navigation and visual states. |
| Metadata and identity | Title `Vignesh Growth Lab \| POS, Websites & Business Automation`, description, and one canonical for `https://vigneshgrowthlab.dev/`. Open Graph and Twitter/X titles, descriptions and share image agree. JSON-LD parses with one combined Organization/LocalBusiness entity, a WebSite and four Service entities. The address identifies Pollachi, Tamil Nadu, India. Visible copy identifies Pollachi in Coimbatore district. |
| Crawl and index directives | The original homepage has no robots restriction in the HTML or the matching header rules. `robots.txt` allows all user agents and lists the sitemap. The valid sitemap lists the canonical homepage only. The restaurant uses a `noindex, follow` meta tag, both PDFs have path-specific `X-Robots-Tag: noindex`, and the custom 404 has its own noindex meta and a direct-path header rule. The current live homepage returned 200 with the Googlebot, GPTBot, OAI-SearchBot, PerplexityBot and Claude-SearchBot user-agent strings. Those requests exercise user-agent handling from this network. |
| Routing, cache and PDF policy | The three redirects agree in `netlify.toml` and `_redirects`. The Netlify alias redirects to the custom domain with path and query preserved. `/hi` and `/hi/` redirect to the existing WhatsApp business-card destination. Removal of the SPA catch-all enables real custom 404s. The hosted candidate verified restaurant slash normalization, custom 404s for missing paths and assets, both PDF MIME and indexing headers, and `immutable` one-year caching on all seven hashed assets. Verify these outcomes on the new production deploy. |
| Measurement | The archived HTML and JavaScript scan found no analytics vendor markers or placeholder measurement IDs. The homepage loads one local application script. The restaurant has existing Tailwind, Lucide and confetti dependencies. The VGL conversion event remains local and carries an action string. Netlify's site metadata shows no analytics instance. |
| Existing hosted QA | The hosted report records 43 passing runnable smoke cases after three connection-failure reruns, two expected skips, and six passing accessibility and keyboard cases. The current release review rechecked the key archive and live HTTP properties without running the full browser matrix. |

The current production baseline serves the homepage, robots, sitemap, restaurant and both PDFs. The alias and both WhatsApp short links return the expected redirects. On this baseline, a random missing URL and `/404.html` return the old homepage with HTTP 200, and the PDFs have no robots header. These are expected baseline differences to use when verifying a rollback. [Hosted QA](hosted-netlify-draft-91252cc.md) · [Frozen candidate and offline HTTP results](homepage-contrast-release-candidate.md)

An isolated build exported the candidate tree with Git's original line endings and ran on Linux with Node 22.23.5 and npm 11.6.2. The locked dependency install, Vite client build, SSR prerender and ESLint passed. All 51 output paths matched the frozen manifest, including all seven hashed assets by exact bytes. Forty-two files matched byte for byte. Eight static text files differed only by CRLF versus LF. The ninth, `index.html`, has the same ordered HTML tokens, attributes, and nonblank text as the frozen homepage. Its byte differences are CRLF and one extra carriage return before the closing body line in the frozen copy. The Linux homepage SHA-256 is `c2636bd9f14acb548ebd8ba2d3a4f4e0d5dee61efaf676af6ae6988e3405a675`. The existing Vite warning for a bundle larger than 500 kB persists. This local build reproduced the Git release output. The Netlify build and custom-domain checks remain release steps.

## Release risks and deferred work

| Classification | Disposition |
| --- | --- |
| Confirmed production blockers | No defect was confirmed in the frozen source or SEO rules. Production authorization and a verified Git-built deploy are mandatory release gates. Hold publication for any source, output, or routing mismatch. |
| SEO release risks | Publishing the CLI draft would make the homepage noindex. A changed merge tree, wrong build directory, skipped dev dependencies, or unexpected branch policy could invalidate the hosted evidence. The custom 404 now replaces the prior SPA fallback on unrecognized routes. Check advertised links and inputs after publishing. |
| Existing limitations | The Rani Sarees caption gap and the n8n playback and caption limitations remain deferred by owner decision. The earlier hosted report treated them as blockers before that decision and documents the evidence. The compact mobile menu overlap also remains documented. Full WCAG conformance remains unverified. |
| Deferred operations | DNS and registrar changes, Google Search Console and Bing verification or submissions, and GA4/GTM instrumentation are separate authorized work. [Deferred domain and measurement tasks](deferred-domain-and-analytics-tasks.md) |

## Release procedure after owner authorization

### Before merge

1. Open [Netlify Deploys](https://app.netlify.com/projects/vigneshgrowthlab/deploys) and confirm the expected site, production branch, currently published deploy ID and available rollback deploy. Recheck GitHub branch rules and permissions. Coordinate an exclusive release window for `main`. If any ref or setting has changed, revisit its effect before merging.
2. From the repository, verify the live refs and original ZIP. The three Git commands use local refs populated from GitHub. Keep the release PR scoped to the candidate commit and its tested tree.

   ```powershell
   git fetch origin --prune
   git rev-parse origin/main origin/feat/vgl-technical-seo "origin/feat/vgl-technical-seo^{tree}"
   git rev-list --left-right --count origin/main...origin/feat/vgl-technical-seo
   git diff --check origin/main...origin/feat/vgl-technical-seo
   Get-FileHash -Algorithm SHA256 -LiteralPath 'test-results/contrast-rc/vgl-deploy-preview.zip'
   ```

   Expected values are `93accc8962dc21d5630ed9f9e7a84e91025ec129`, `91252cc972072faa3f8ddebf3e46be94815752da`, and `a04341598ae3cc963610ffc090f6a6bb5583176c`, respectively. The divergence count is `0 1`. Use the production archive digest in the release inputs table.

3. Open a GitHub PR from the existing `feat/vgl-technical-seo` branch into `main`. Review the diff and available status checks. If GitHub exposes the test merge ref, fetch it with `git fetch origin refs/pull/PR_NUMBER/merge` and verify `git rev-parse "FETCH_HEAD^{tree}"` equals the candidate tree. Replace `PR_NUMBER` with the actual PR number. The merge operator should use a merge commit so the verified candidate remains in the ancestry. Confirm that neither the release commit nor the PR title has a deploy-skip marker. [GitHub protected branch rules](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
4. With the owner's authorization for a controlled publish, use **Lock to stop auto publishing** in Netlify and verify the existing production deploy remains live. Keep builds active. Merge the reviewed PR through GitHub and capture the resulting `main` SHA. Immediately fetch `main` and verify its tree and candidate ancestry.

   ```powershell
   git fetch origin main
   git rev-parse origin/main "origin/main^{tree}"
   git merge-base --is-ancestor 91252cc972072faa3f8ddebf3e46be94815752da origin/main
   ```

   The tree must be `a04341598ae3cc963610ffc090f6a6bb5583176c` and the ancestry check must exit 0. [Netlify deploy locks](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#locked-deploys)

### Before publish

5. Wait for the Git-triggered deploy of that exact merge SHA to reach `ready` on `main` in context `production`. Capture its ID. Verify the Netlify log shows the expected Git checkout, supported Node 22 patch, dev dependencies, `npm run build`, successful SSR prerender, and publish directory `dist`. If a build is missing, inspect deployment permissions and trigger settings before any retry. Keep the current release live while resolving a failed build or mismatched tree.
6. Verify the ready deploy contents from the Netlify deploy file browser or download against the frozen manifest and pinned Git tree. The hashed assets must match the frozen digests. Compare the generated homepage to the Linux digest above and verify its HTML if the digest differs. Accept only verified line-ending differences. Verify the packaged header and routing directives where available. Netlify processes `_headers` and `_redirects` as configuration, so also review the deploy summary for processed rules and warnings. Check the candidate permalink for the homepage, restaurant, missing URL, PDFs and asset cache headers. The custom domain is authoritative for homepage indexability. Confirm the selected deploy ID differs from `6b04610aeafe45f3138c8f31`, then select **Publish Deploy** on the verified production-context deploy.

### Immediately after publish

7. Confirm the site API or dashboard names the new deploy as published for the expected `main` SHA. Check the public custom domain with a fresh GET, inspecting headers and raw HTML. For smoke checks, these commands leave redirects unfollowed.

   ```powershell
   $base = 'https://vigneshgrowthlab.dev'
   $homeHeaders = [IO.Path]::GetTempFileName()
   $homeHtml = [IO.Path]::GetTempFileName()
   curl.exe -fsS -D $homeHeaders -o $homeHtml "$base/"
   if ($LASTEXITCODE -ne 0) { throw 'Homepage request failed' }
   Select-String -LiteralPath $homeHeaders -Pattern '^X-Robots-Tag:'
   Get-FileHash -Algorithm SHA256 -LiteralPath $homeHtml
   foreach ($route in @('/robots.txt','/sitemap.xml','/restaurant','/restaurant/','/hi','/hi/','/404.html','/missing-vgl-release-gate/a','/assets/missing-vgl-release-gate.js','/documents/vgl-resume.pdf','/documents/udyam-certificate.pdf','/assets/index-Cx_Lt8co.js','/brand/vgl-logo.png')) {
       curl.exe -sS -D - -o NUL "$base$route"
   }
   curl.exe -sS -D - -o NUL 'https://vigneshgrowthlab.netlify.app/proof?q=release-gate'
   ```

   - Homepage returns 200 with the branded prerendered H1, correct title, description, production canonical, social metadata and JSON-LD. Read both the response header and the HTML robots meta tags to confirm indexability. `robots.txt` allows crawling and lists the sitemap, which returns 200 and contains only the canonical homepage. The share image returns 200.
   - `/restaurant` redirects to `/restaurant/`. The slash route returns 200 with its noindex meta. Both PDFs return 200 as `application/pdf` with `X-Robots-Tag: noindex`. `/404.html` returns the custom document with noindex. A missing path and missing asset return HTTP 404 with that body. The hashed asset returns a one-year `immutable` cache policy.
   - The Netlify alias returns 301 preserving the path and query. `/hi` and `/hi/` return 302 to `wa.me/918220034139` with the existing inquiry text. In one desktop profile and one mobile viewport, check hydration and preloader completion, navigation to Projects, a project dialog, services and contact, a restaurant demo interaction, and the VGL POS link to `https://billing.vigneshgrowthlab.dev/login`. Exercise form validation and intercept the WhatsApp handoff using synthetic data.
8. Record the new published ID, merge SHA, and smoke results. Resume auto-publishing under the owner's authority after confirming there is no newer queued candidate that would replace this release.

## Rollback after owner authorization

1. If the published candidate fails any release-critical check, freeze merges to `main` and keep **Lock to stop auto publishing** active. If it was resumed, activate the lock immediately and check for in-flight production deploys before switching.
2. Open [rollback deploy `6ad607e193ed1839919e7190`](https://app.netlify.com/projects/vigneshgrowthlab/deploys/6ad607e193ed1839919e7190), verify its ready state and commit `93accc8962dc21d5630ed9f9e7a84e91025ec129`, then choose **Publish Deploy**. Confirm the site again reports that exact ID as published and auto-publishing remains locked. [Netlify rollback and lock behavior](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#rollbacks)
3. Repeat the live baseline probes through the custom domain. Check the homepage revision, alias redirect, restaurant, both WhatsApp short links and intercepted contact handoff, PDFs, robots and sitemap. Compare missing-route and PDF headers to the recorded baseline because rollback restores the prior SPA behavior.
4. Keep the lock in place while GitHub still points at the rejected release. If restoration must persist, prepare and review a revert PR using `git revert -m 1 RELEASE_MERGE_SHA` on a new branch from current `main`. Verify the reverted tree against the rollback revision or explicitly review intervening changes. Confirm the reconciled Git production deploy, review pending deploys, then resume auto-publishing under the owner's authority. A later Git production deploy can overwrite a rollback if publishing resumes too early.

This review performed read-only GitHub, Netlify, and public HTTP checks. The only repository deliverable is this local report.
