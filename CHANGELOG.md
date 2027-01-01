# The changelog records each implementation iteration.

## The initial implementation began at 2026-11-10T13:44:26+01:00.

The plan is to build a shared offline TypeScript package, a static GitHub Pages website, and a Raycast extension with bundled metadata. The initial source snapshots contain 1,349 venue identities and 1,671 assessments. The importer retains provenance and separates known identity collisions. Search, filtering, source details, package distribution, and publication workflows have been implemented. Validation is in progress, and no public publication has occurred.

## The first local release was verified at 2026-11-10T13:59:40+01:00.

The final snapshot contains 1,347 venue identities and 1,666 assessments. Reviewed historical aliases were unified, while conflicting explicit DBLP references and ambiguous Inscrypt/ICISC records were kept separate. The final checks passed all 28 tests, lint, TypeScript, website builds, isolated npm consumer checks, and workspace and standalone Raycast distribution builds. Browser checks verified search, filters, copying, share links, pagination, keyboard interaction, and mobile and desktop layouts. Preview screenshots and the verification report were saved. Public publication and native Raycast interaction remain outstanding because publication identities require confirmation and the native client has not been exercised.

## The minimal website revision began at 2026-11-10T14:06:49+01:00.

The plan is to preserve the existing logo and palette while removing the hero, promotional copy, snapshot sidebar, example chips, footer, and decorative row labels. The implementation now places search, compact filters, and assessments first. Source context remains available in dialogs, and source notes in venue details are collapsed by default. The grade selector is shown only after a reference list is selected. Lint, TypeScript, production build, and browser verification are pending.

## The system appearance revision began at 2026-11-10T14:09:18+01:00.

The user refined the visual direction to neutral black, white, and gray with automatic system light and dark appearance. The website now uses semantic color tokens and prefers-color-scheme rather than a stored theme choice. The logo shape is retained with monochrome colors, all assessment badges use neutral gray, and the favicon and browser theme color follow the same system preference. The previous green palette is superseded for the website. Appearance and responsive browser verification are pending.

## The dark appearance was softened at 2026-11-10T14:13:10+01:00.

The user requested a gentler dark appearance after inspecting the first monochrome preview. The revised palette uses a #27282b base, a #2e2f33 elevated surface, #dddde2 primary text, and #a5a5ae secondary text. This follows the layered surface and adaptive foreground principles described in Apple's Dark Mode guidance at https://developer.apple.com/design/human-interface-guidelines/dark-mode. Neutral assessment badges and the adaptive logo are retained. Final appearance verification is pending.

## The minimal adaptive website was verified at 2026-11-10T14:16:29+01:00.

The final website uses a minimal search-first layout and automatically follows system appearance. The dark palette was softened to layered charcoal surfaces and gray text after user feedback. The adaptive monochrome logo and source-neutral assessment badges are in place. Lint, the website TypeScript check, and the production build passed. All 28 existing tests passed during this revision. Browser checks verified conditional grade filters, source details, collapsed provenance notes, reference copying, and the data dialog. The light and dark layouts were checked at desktop and 390-pixel mobile widths without page-wide horizontal overflow. The dark colors were previewed with a temporary CSS media condition, after which the actual prefers-color-scheme rule was restored. No OS appearance setting was changed. The user's existing development server was reused and remains running. Preview images are saved in docs/screenshots/clean-light.jpg and clean-dark.jpg, with mobile counterparts.

## Two lettermark directions were drafted at 2026-11-10T14:27:15+01:00.

The user requested original v. and vr designs and delegated the choice after comparison. Both monochrome SVG drafts use custom paths and retain the existing bold venue and regular rank wordmark. The local study compares light and charcoal appearances and 16, 24, and 32 pixel marks. Small-size inspection and final selection are pending.

## The v. lettermark was selected at 2026-11-10T14:29:13+01:00.

Both designs were inspected with the unchanged wordmark and at 16, 24, and 32 pixel sizes on light and charcoal surfaces. The selected v. has a clearer small-size silhouette and a separate terminal dot. The vr ligature is retained as an alternative, but its central strokes are denser at 16 pixels. The website now uses the unframed currentColor SVG, and its adaptive favicon uses the same paths. A neutral rounded-square application icon source is saved for Raycast. Final builds and integration verification are pending.

## The vr ligature was opened and smoothed at 2026-11-10T14:32:36+01:00.

The user requested a smoother connection and less crowding before a final choice. The revised vr uses a continuous curved transition into the r stem, a rounded shoulder, and more internal space in a wider optical canvas. The original compact vr is preserved as vr-compact.svg. The comparison page now places the revised version against v. for reassessment.

## The revised vr became the current brand selection at 2026-11-10T14:34:47+01:00.

The smoother vr was compared again with v. in both appearances and at 16, 24, and 32 pixels. The revised connection retains a clearer interior and provides a direct link to both Venue Rank initials. This revised vr is now the current selection, superseding the initial v. choice. The website, adaptive favicon, and neutral application icon source use the same geometry. The wordmark remains bold venue with regular rank. Final integration verification is pending.

## The revised vr integration was verified at 2026-11-10T14:38:48+01:00.

The final vr was inspected in the actual website and alongside v. in light and charcoal panels. The comparison preserves actual 16, 24, and 32 pixel samples. The website wordmark retains font weights 700 and 400, and the new icon has a transparent background in the page header. A 390 pixel mobile check showed no page-wide horizontal overflow. SIGCOMM search still returns its CCF A and ICORE A* assessments, and the inspected console had no errors. Lint, website TypeScript, the static build, and the Raycast distribution build passed. All 28 existing tests passed during this design iteration. All vector exports parse as SVG, and the Raycast PNG is exactly 512 by 512 pixels. The final comparison and desktop and mobile screenshots are saved in docs/branding.

## The vr identity was approved at 2026-11-10T14:43:37+01:00.

The user confirmed the smooth vr design as the final identity. The website header, adaptive favicon, and Raycast source icon already use this geometry. The standalone Raycast release still contained an older icon and is being regenerated to match the approved assets. The README and branding guide now record the user-approved choice.

## The approved vr assets were synchronized at 2026-11-10T14:44:38+01:00.

The website SVG and favicon match the approved vr master geometry. The built website contains the same favicon as the source. The Raycast source icon, branding export, and freshly regenerated standalone release icon are byte-identical. Lint and all 28 existing tests passed, and both the static website and standalone Raycast distribution built successfully.

## Local Raycast testing began at 2026-11-10T14:49:26+01:00.

The user requested a running local extension for manual testing. The workspace development command compiled successfully, and Venue Rank appeared in Raycast's Development list. The Search Venues command was opened in the native application and displayed the local venue list and source details. The development process is left running for the user's testing and live updates. Native startup and rendering are now verified, while broader interactive testing remains in progress.

## The Raycast interface revision began at 2026-11-10T14:55:56+01:00.

The user reported that the split layout looked crowded and the default detail view contained excessive prose. The plan is to give the result list its full width, replace large accessories with compact neutral text, and show grades in native metadata rows. The implementation adds concise detail navigation and an optional preview that removes repeated row subtitles and accessories. Detailed provenance is available through Data & Sources rather than the main panel. Checks and native visual verification are pending.

## The redesigned Raycast views were verified at 2026-11-10T15:03:42+01:00.

The native app displayed the full-width result list with compact CCF and ICORE text. The SIGCOMM detail view displayed its full name, CCF 2026 A, ICORE 2026 A*, venue type, and DBLP link without source prose in the primary view. Command-I opened the separate source-information view, and Command-D displayed the optional preview with uncluttered list items and native metadata. The detail action context was corrected so the standalone detail view defaults to copying assessments instead of offering another nested detail action. Lint, TypeScript, the existing 28 tests, and the workspace Raycast build passed. Actual list, detail, and preview screenshots are saved in docs/screenshots. The local development process remains running.

## The redesigned standalone extension was synchronized at 2026-11-10T15:05:11+01:00.

The independent export now contains the same revised interface source as the development extension and passed its distribution build. The verified native UI remains available through the running development process.

## The Raycast Store submission was prepared at 2026-11-10T15:34:34+01:00.

The independent export bundles shared catalog source and metadata without an unpublished npm dependency. Its verified author is ViGeng, and its Store slug is venue-rank. Official lint, the distribution build, and all 28 existing tests against the standalone catalog passed. The native app displayed search, details, preview, and source information from the independent build. The exporter and release instructions now describe this packaging.

## The Raycast PR was created at 2026-11-10T15:36:36+01:00.

The formal submission is https://github.com/raycast/extensions/pull/33381. Commit 69e3cf2276 on ViGeng/extensions branch codex/venue-rank contains only the new extension. The generated standalone export matches the submitted files byte for byte, including its public-registry lockfile. Local official lint, distribution build, 28 existing catalog tests, and native distribution interactions passed. The PR is open, allows maintainer edits, and has started official CI checks.

## The GitHub Pages release was prepared at 2026-11-10T15:41:10+01:00.

The requested release will publish the shared project to ViGeng/venue-rank and deploy apps/web/dist through the existing manual GitHub Pages workflow. The artifact upload action was aligned with the current GitHub Pages documentation. Full local checks will run before the initial public commit.

## The clean CI package check was repaired at 2026-11-10T15:43:57+01:00.

The first Pages workflow passed data validation, lint, TypeScript, all 28 tests, and the website build. The isolated package installation then failed because strict offline mode required registry metadata absent from the new runner cache. The consumer install now prefers cached dependencies while allowing missing npm metadata to be downloaded. Runtime catalog checks still make no network requests. The clean-cache package check will run before redeployment.

## The website domain preference was updated at 2026-11-10T15:47:22+01:00.

Wei requested an independent github.io hostname instead of the personal domain. The in-progress personal-account Pages deployment was cancelled, and the newly created project Pages configuration and repository homepage link were removed. The personal homepage configuration was not changed. GitHub inherits the user-site domain for project sites, so a separate account or organization is required for the requested branded github.io hostname. The organization name is awaiting confirmation.

## Personal-domain website hosting was selected at 2026-11-10T15:55:38+01:00.

Wei chose to use the existing personal domain instead of creating a VenueRank organization. The project Pages configuration will be restored for ViGeng/venue-rank, with the target https://wgeng.site/venue-rank/. The existing personal homepage configuration remains unchanged. The latest complete GitHub project checks passed before this documentation-only update.

## The website was published at 2026-11-10T16:00:30+01:00.

GitHub Pages successfully published https://wgeng.site/venue-rank/ from commit 230c5dc. The deployment workflow is https://github.com/ViGeng/venue-rank/actions/runs/42839101983. The hosted page loaded over HTTPS and a misspelled sigcom search returned SIGCOMM with CCF A and ICORE A*. Venue details displayed the original source links and dataset version 2026.11.10. The live screenshot is docs/screenshots/published-site.jpg. The personal homepage configuration was not changed.

## SEO and Store review fixes were prepared at 2026-11-10T16:23:35+01:00.

The website build now emits its initial catalog as HTML, descriptive metadata, a canonical URL, structured WebSite and WebApplication data, a sitemap, and a sharing icon. Production-artifact checks validate these outputs, and the existing 28 tests passed. A production browser check verified typo search and venue details. Valid Store findings were applied to the shared source and standalone exporter: the README is user-facing, the root navigation title is left to Raycast, Prettier uses width 120, and NOTICE.md retains attribution without a duplicate LICENSE file. Native Store captures and the requested pre-submission privacy review are still in progress.

## The native Store capture was reviewed at 2026-11-10T16:30:05+01:00.

The user saved a Capture Window screenshot into apps/raycast/metadata. It is a 2000 by 1250 PNG showing public venue data and the action panel, with no visible personal paths, account information, or unrelated application content. The exporter now includes this native metadata capture in the submission. The user replaced the temporary capture shortcut with a different shortcut, so the user's current setting was preserved.

## Store screenshot validation passed at 2026-11-10T16:32:23+01:00.

The native metadata image passed the official repository validator. Its dimensions and padding meet the current Store checks. The shared export includes the capture without image modification, and the reviewed README links to the published website. The submission is ready for the final independent checks and push.

## SEO publication and Store review were verified at 2026-11-10T16:41:25+01:00.

The SEO build deployed successfully in GitHub Actions run 42845394010. The live HTTPS response includes 24 catalog rows, the descriptive title, canonical URL, valid structured data, sitemap.xml, and the sharing icon. Raycast PR 33381 was updated at commit 9eb7ec6aad with the native metadata screenshot and all five review fixes. The screenshot validator, extension checks, and Greptile re-review passed, and the five original review threads are resolved. The native PNG contains only image dimensions in EXIF and a generic Display color profile. The final privacy review found no personal content or credential-like text in the changed submission.

## The latest Raycast interface was prepared for PR synchronization at 2026-11-17T15:48:02+01:00.

The synchronization carries the UI changes from f4ae75c, including venue-type icons, explicit-grade colors, result counts, action groups, and dataset metadata. Three current native screenshots were reviewed and are exported as Store metadata and separate README media. The README no longer links into metadata or describes the new captures as outdated. Automated validation and submission synchronization will run before the existing PR is updated.

## The independent Raycast synchronization passed validation at 2026-11-17T15:52:51+01:00.

The generated extension passed npm ci with the existing PR lockfile, official Raycast lint, the dist build, and the existing 28 catalog tests. All three author-provided native captures passed the official image validator and a visual, text, and metadata privacy review. The submission matches the generated export, and the ranking data and dependency lockfile are unchanged. The latest UI remains ready for Wei's manual interaction checks before Store acceptance.

## Raycast ownership was separated at 2026-11-17T16:28:09+01:00.

The plan is to maintain Raycast only in the extensions repository and let it consume the published core package. The tracked Raycast workspace, exporter, and build commands have been removed from this repository. The extension preserves the latest Store-side UI. The README and release documentation now describe the library and website boundary. Historical branding assets and validation records are preserved. Validation is pending, and npm publication remains necessary for public dependency installation.

## The repository separation passed local checks at 2026-11-17T16:31:38+01:00.

The complete project check passed dataset reproduction, lint, TypeScript, all 28 tests, the production website build, and isolated npm package installation. The separate extension passed official lint, TypeScript, and the distribution build using the tested local package. Generated Raycast directories were archived outside the repository, and AGENTS.md records the ownership boundary. npm publication was attempted with authorization but failed, and npm whoami returned 401. Public package installation remains pending npm authentication and publication.

## The core package was published and verified at 2026-11-17T16:39:41+01:00.

The authorized publication of venue-rank@0.1.0 succeeded after npm login and browser confirmation. An anonymous registry request verified public availability and matched the tested archive integrity. The separate extension installed its dependencies from the public registry with a fresh npm cache and passed official lint, TypeScript, and the distribution build. The README and release guide now describe the published package.

## The release privacy workflow was corrected at 2026-11-17T16:43:41+01:00.

The plan is to review sensitive and private information before every public release without requiring another user reminder. The published 0.1.0 archive received a retrospective privacy review, and no findings were reported within the documented checks. The README, release guide, and validation record describe the scope and timing. A global release privacy skill was installed, and the Raycast skill now references it. No new package was published during this correction.

## Package source metadata was added at 2026-11-19T16:34:33+01:00.

The core package manifest now declares the public Git repository and packages/core monorepo directory. The package README links to its source, tests, dataset, and project repository. The package version remains 0.1.0, and the published npm artifact has not been replaced. The generated archive will be checked before this source update is completed.

Lint, the core build, and isolated ESM, CommonJS, JSON, and TypeScript package-consumer checks passed. The generated archive contains the repository URL, packages/core directory, and README source links. The outgoing source diff passed the privacy review. No npm publication was performed.

## The 0.1.1 release was prepared at 2026-11-19T16:39:54+01:00.

The plan is to publish the source repository metadata and README links as venue-rank@0.1.1, verify the exact public archive, rebuild the website against 0.1.1, and update the Raycast PR dependency and lockfile. The shared search logic and dataset are unchanged. The website workspace dependency was prepared at the same version. Validation and artifact privacy review will precede publication.

## The 0.1.1 candidate passed checks at 2026-11-19T16:42:08+01:00.

The complete project check passed dataset reproduction, lint, TypeScript, all 28 tests, the production website build, and isolated npm package installation. The exact candidate archive and website build are now ready for prepublication privacy review. npm authentication was renewed through the official browser flow.

## npm accepted the 0.1.1 release at 2026-11-19T16:47:08+01:00.

The final 17-file npm archive, four source maps and their embedded source content, the six-file website output, and the outgoing source diff passed the prepublication privacy review. The website image contains only the public logo. npm accepted the exact reviewed archive after browser publication authorization. Anonymous registry availability and downstream updates are still pending while npm processes the package.

## Public 0.1.1 installation passed at 2026-11-19T16:48:58+01:00.

Anonymous registry metadata and archive verification passed, and a fresh-cache consumer installed venue-rank@0.1.1 successfully. The published archive matches the prepublication review. Only package metadata and README differ from 0.1.0. The website dependency is pinned to 0.1.1, and its Pages deployment is running. The separate Raycast dependency update is in progress.

## The 0.1.1 downstreams were updated at 2026-11-19T16:51:40+01:00.

The Pages workflow completed successfully, and all six public website files match the reviewed build. The separate Raycast extension was upgraded to the same published package, passed clean installation, official lint, and distribution build, and was pushed to the existing PR in commit 59e02ed891. The PR description provides package and immutable source links. Native Raycast testing remains with the author.

## The local 0.1.2 build added Tsinghua TH-CPL at 2027-01-01T22:42:41+01:00.

The plan for [issue #7](https://github.com/ViGeng/venue-rank/issues/7) was to verify the Tsinghua edition and show its grades alongside CCF and ICORE. Dataset 2027.01.01 maps 406 TH-CPL 2019 rows to 408 assessments across 407 venues. The website preserves both IJIS page references and the ICWS research track restriction. All previous assessments remain unchanged.

The full project check passed, including 32 tests and an isolated installation of the local archive. Headless Chrome verified filters, shared links and reference text at desktop and mobile widths using a simulated clipboard. Vite reported a 544 kB JavaScript bundle that compresses to 72 kB. No npm publication, deployment or Raycast update occurred.

## The TH-CPL release was integrated with the public catalog at 2027-01-01T22:48:25+01:00.

The plan was to bring issue #7 onto the latest main branch and release the website and package. The website and local MCP preview now use the same 0.1.2 workspace package. All 35 tests passed after a clean install, and the production check validated 1,372 permanent HTML and JSON record pairs. Headless Chrome also verified that copied IJIS references preserve the permanent link and both TH-CPL pages. The reviewed package candidate has SHA-256 `bdb109633d21b513aeaaafd0b8eec2af292002d1fbbebe5594214a6f99030374`.
