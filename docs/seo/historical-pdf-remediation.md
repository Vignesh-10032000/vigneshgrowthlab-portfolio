# Remediation plan for historical VGL PDF exposure

26 November 2026 · IST

The initial review sampled the current website and three known immutable Netlify deploy URLs. All four surfaces returned HTTP 200 with `application/pdf` for both legacy downloads. These checks inspected response headers. The files contain private information. The supplied Udyam certificate stays in private storage. The clean candidate serves the verified registration fields as HTML and excludes both PDFs.

| Surface | Verified scope |
| --- | --- |
| Current production domain | Both legacy PDF routes respond at `vigneshgrowthlab.dev`. |
| Current published deploy permalink | `6b04eb739b79507df1c0f2f6` exposes both PDFs. |
| Previous production permalink | `6ad607e193ed1839919e7190` exposes both PDFs. |
| Earlier preview permalink | `6b04610aeafe45f3138c8f31` exposes both PDFs. |
| Git history | Public copies were committed under `public/documents/`. Source copies were committed under `source-extras/`. Path history identifies commits `0685511` and `b26d117`. Confirm all reachable refs and duplicate blobs before treating this inventory as complete. |

## Refreshed read-only inventory · 26 November 2026 IST

The production routes are `/documents/udyam-certificate.pdf` and `/documents/vgl-resume.pdf` on `vigneshgrowthlab.dev`. The Netlify site API listed 24 ready deploys. Unauthenticated HEAD requests checked both legacy routes under the custom domain, the Netlify site alias, every returned immutable deploy and the two discovered PR aliases. Only response status, MIME type and host were recorded. The final published ID matched the initial check. The per-URL results and Git ref inventory are in [the local evidence](../../test-results/final-local-rc/privacy.json).

| Surface | Result for the two legacy routes |
| --- | --- |
| Production custom domain and Netlify site alias | Both returned 200 with PDF MIME, including after alias redirects. |
| 24 immutable deploys | Both PDFs returned 200 on 18 deploys. Both returned 404 on six, including the verified draft. |
| PR aliases | Both PDFs returned 200 on the deploy-preview aliases for PRs 3 and 4. |
| GitHub | Public repository, zero forks reported. Both public raw URLs on main returned 200. Nine of 12 advertised branch and PR-head tips contained matching PDFs. The remaining tips can still have reachable historical copies. |
| Git objects | Three distinct historical PDF blob IDs across local refs. The remote tree scan found duplicate copies at repository root as well as the known public and source directories. The longest affected tip had six matching paths. The included ref-by-ref tree inventory is for administrator review. |

Exposed immutable deploy IDs follow in API order. Each row requires an individual disposition before any host action.

| Context | Deploy ID |
| --- | --- |
| production | `6b04eb739b79507df1c0f2f6` |
| deploy-preview | `6b04eb301b295e899029434c` |
| deploy-preview | `6b04610aeafe45f3138c8f31` |
| production | `6ad607e193ed1839919e7190` |
| production | `6ac9f8df6af9a70008fc8172` |
| deploy-preview | `6ac9f83ee93cea00086daa36` |
| deploy-preview | `6ac9f6e04c1283000869a8f0` |
| production | `6abb5ce688642b0008352c50` |
| production | `6abb5961fd52970008a44762` |
| production | `6ab6434f21f9fe00081be705` |
| production | `6ab63ebce3b5a70008233ff5` |
| production | `6aac0d652d2b2b0008ae9819` |
| production | `6aac0d2ef57ff800085ce86b` |
| production | `6aac0c4d01fa0600085f8e1b` |
| production | `6aac07484850760008c16c92` |
| production | `6a816a30fd413200094be5ee` |
| production | `6a81622e937f8b000808fe95` |
| production | `6a647a837ef59600084c8526` |

The site API and advertised Git refs bound this inventory. Provider-retained PR refs or caches, third-party copies, deleted forks, past downloads and unadvertised aliases require separate investigation. Search indexing was not confirmed.

## Search removal and closure after owner approval

1. Assign a privacy owner and record affected exact URLs privately. Check Search Console ownership and URL Inspection for the custom domain. Record evidence of indexing or cached results without copying document text. Treat the Netlify and GitHub hosts as separate ownership scopes.
2. Obtain separate approval for a scrubbed production publication and a second clean rollback artifact. Before enabling public traffic, verify the candidate on the deployment surface and prove both legacy downloads and original source paths return 404. If a release fails, restore a separately verified clean deploy. The currently published deploy and the exposed historical builds are unsafe rollback choices.
3. Obtain separate, itemized approval for host deletion or restrictions and separate repository-administrator approval for a history rewrite. Use the host and Git work plans below. Re-inventory immediately beforehand because aliases, publish locks, branches and PR refs can change.
4. For owned indexed URLs, the owner may request temporary exact-URL removals while permanent source removal proceeds. Keep removed URLs crawlable so engines can observe 404/410. Use the outdated-content refresh process for eligible third-party results once their source has changed, and contact the host where it remains accessible. Track requests and recheck after recrawl and before temporary suppression expires. [Google Search Console removals](https://support.google.com/webmasters/answer/9689846)
5. Verify both downloads anonymously on every inventoried host and alias, from a fresh network session. Verify all rewritten remote refs with a fresh clone and provider-side raw, PR and archive checks. Record exceptions, owner, timestamp and next review date. Close only after source containment, clean rollback, search follow-up and residual-copy review.

## Netlify cleanup after approval

1. Inventory production, locked rollback, branch and deploy-preview builds in the Netlify dashboard. Test the document paths and any discovered aliases with unauthenticated requests. Retain the deploy ID, status, branch or PR, and header result in the incident record. Minimise copying.
2. Establish a clean rollback option before removing historical builds. Review the scrubbed production candidate and verify the live custom domain after an authorised release. Confirm the two paths and raw source paths return 404. Confirm site functionality and headers through the custom domain. Netlify excludes the most recently published deploy from manual deletion, so the current exposed deploy requires a clean replacement first. [Netlify deploy deletion requirements](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#deploy-deletion-requirements)
3. If temporary access restriction is needed, review the effect of Netlify protection settings on the custom domain and deploy contexts. Apply it only under separate authorization. After separate deletion approval, remove the specifically inventoried exposed deploys eligible for deletion. Record each decision, its timestamp and the relevant audit log entry. Seek Netlify Support assistance for protected or unresolved exposure. [Netlify access protection](https://docs.netlify.com/manage/security/secure-access-to-sites/password-protection/) · [Netlify manual deletion](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#manual-deploy-deletion-through-the-netlify-ui)
4. Repeat unauthenticated checks on the custom domain, immutable URLs and context aliases. Affected old downloads should return an inaccessible response. Monitor logs and ask the host to address any still-accessible immutable or cached copy. Use any search-removal tooling only after the source is contained. Noindex affects indexing while downloads can still be publicly accessible.

## Git and GitHub cleanup after approval

1. Inventory refs, tags, PR references, forks and renamed or duplicate blobs. Identify the exact four currently known paths and any variants. Examine matching object IDs and provenance without redistributing file contents. Preserve a private encrypted recovery copy as agreed.
2. Agree on a short write freeze, repository administrator, ref and branch-protection changes, clean Netlify state and affected collaborators before approving a history rewrite. Prepare and verify the proposed rewrite in a fresh isolated clone, using GitHub’s sensitive-data procedure and the complete removal paths. Validate all rewritten branches and tags, check the intended site tree, and review the rewrite and force-update blast radius without touching the remote.
3. Carry out any force-updated refs only after explicit authorization for that irreversibility. Coordinate collaborators’ clean reclones or careful rebases and avoid merging old history back in. Coordinate forks and PRs and ask GitHub Support to evaluate cached views, PR references and garbage collection where applicable. Copies already in others’ clones or downloads require separate handling. [GitHub sensitive-data removal procedure](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
4. Verify an unauthenticated fresh clone and hosted raw or archive paths. Recheck any known historic hashes, cache and PR paths with the provider. Record residual exposure and dates. Keep sensitive documents in private storage and include a release artifact scan before public publication.

This is a read-only inventory and plan. Approval for a clean preview is distinct from approval to publish a clean production deploy, delete historical deploys or force-update Git history.
