# Klyftan
Independent noncommercial consumer information project about disclosed pay ratios in Swedish retail. Swedish and English; static website. Run `python -m http.server 8000` and visit `http://localhost:8000`.

## Editorial principles

- Public benefit comes before personal recognition, revenue or growth. Klyftan is free, noncommercial and independent.
- Apply the same evidentiary standard to every company, including companies whose results support our values.
- Keep facts, company-reported definitions, and editorial judgments distinct. Never infer misconduct from a high ratio, missing disclosure or a methodology change.
- Use only publicly accessible sources for published figures and claims. Use original issuer reports or official filings for remuneration ratios. AI and automation may assist discovery and interpretation, but the human maintainer must manually check the original disclosure and approve the figure, period, scope and unit before publication of a new or changed ratio. Verify consistent remuneration components on both sides; flag missing definitions. No project-calculated company ratios.
- Respect independent retailers, privacy and third-party rights. Do not retain or redistribute report copies.
- Welcome corrections, document material changes and withdraw unsupported figures. Community submissions are reviewed by the maintainer before publication.
- Treat the project as an evolving consumer resource, not a comprehensive ethical assessment or payroll audit.

## Data and evidence policy
- `data.js` contains 55 listings, 8 company-reported median ratios, 1 company-reported mean ratio and 46 other unclassified companies. No project-calculated remuneration estimates are published. On 2026-12-18 all eight published median ratios matched the issuer-report text. The human maintainer subsequently confirmed manually checking all eight current median figures on the same date. AI PDF image access was limited; this does not verify underlying payroll, all historical values or the separately reported mean. See [source review](SOURCE-REVIEW.md). Other records and ownership links remain subject to review.
- The official scale uses reported median remuneration ratios only. ≤5 equitable, >5 to ≤10 acceptable, >10 to <20 borderline, 20 to <50 high, ≥50 extreme. Company-reported mean ratios remain grey and are labelled separately. Averages of subsidiary ratios and ambiguous units are not accepted as group ratios. Explicit non-materiality decisions are attributed to the company; incomplete research is labelled under review. A method break is not an improvement arrow.
- Store facts, original source URLs, period, report location, methodology and historical figures. Record verification dates and document fingerprints when actually available; never invent them. A missing link is not evidence that the underlying figure is wrong. Seek replacement public sources, mark broken sources, and withdraw a current rating if it cannot be adequately substantiated. Keep corrections transparent.
- No permanent report copies and no private archive. The monitor reads public source bytes in memory and stores hashes and link metadata only, not report contents. Respect applicable access and copying restrictions; no circumvention. Never commit or attach full reports, screenshots, personal information, confidential material or credentials. Public Git history and forks can retain deleted content. The ignore rules are a convenience, not a security guarantee.
- Corrections and new public source links can be submitted via public GitHub Issues or pull requests. A GitHub account is required. Review before changing data; update `correction-log.js` for material corrections. Do not submit personal information or confidential documents. GitHub is a third-party service; a separate private channel may be needed for privacy or legal requests.

## Human verification
- Every new or changed numerical ratio needs manual verification against the public original before publication. Current median ratings must match a maintainer approval record (period, figure and reviewed source) in `data.js`; the deployment validator checks that record. Automation cannot establish that a real human performed the check, so approvals remain the maintainer's responsibility.
- Existing historical ratios and the separate mean figure were researched from report text but are not covered by the maintainer's confirmation of the eight current median figures. They are explicitly labelled as awaiting separate manual verification.
- Check that the remuneration definitions used for both sides of the reported ratio are consistent. Flag unclear definitions and withhold a rating where a known material inconsistency makes it incomparable. Do not recalculate company ratios.

## Coverage policy
- Include relevant Swedish retail ABs or operating groups with annual net sales of at least SEK 100 million OR at least 50 employees. Smaller businesses with a verified median remuneration ratio can qualify as exceptions. Prioritize companies above SEK 1 billion in annual sales.
- Size is an inclusion criterion, not a rating criterion. Verify group-level size where relevant; review existing entries progressively. Do not assume a small subsidiary means a small group.
- Initial cleanup: remove standalone Wassén Livs, Ha-Ges Radio TV and Y. Carlstedt entries (below both thresholds at entity level, no verified median ratios). Ha-Ges and Y. Carlstedt can be reconsidered at group level if the group meets the criteria. Alewalds remains eligible (2025 net sales SEK 180.4m, 66 employees). Size checks used public individual company financial summaries as discovery evidence, not pay-ratio sources.
- For independent store networks, make clear that the local employer's ratio is not established by the group's ratio. Commercial affiliation can still benefit the group. Encourage checking the receipt, company registration number or asking the store.

## Coverage expansion (2026-12-18)
- Swedish AB retail entities, groups and direct-to-consumer businesses are included, including privately owned businesses and Swedish subsidiaries of foreign groups. A group ratio never becomes a local subsidiary ratio by implication.
- New source links include report archives, issuer announcements, PDFs and official company information. These are research leads unless a comparable ratio is verified. Legal-entity details and source availability remain subject to ongoing review.
- Ambiguous units, averages of subsidiary ratios and non-median measures are explicitly described and remain unclassified. No green rating is assigned solely from such figures.

## Sources and brand relationships
- Use only publicly accessible sources. For pay ratios, use issuer websites, official regulatory filings or issuer-authorized report distribution services. Public source links do not imply permission to redistribute documents. Do not rely on commercial filing aggregators for routine monitoring.
- Brand relationships have separately cited sources and distinguish group businesses, private labels, affiliated stores and partial ownership. A group ratio describes the reporting entity and its disclosed workforce, not a separate brand, store, country or independent retailer ratio. Do not infer employee coverage from a brand connection alone. The initial brand list is selective and checked on 2026-12-18.
- Source migration does not change ratings or constitute a fresh audit of every report. Some PDF files could not be opened during this review; the issuer's publication pages are included as alternate access points.

## Deployment
1. Review the dataset, publication responsibilities, copyright and privacy policy. The project is not exempt from law because it is noncommercial. The repository is public even if Pages is off.
2. Set `launchApproved` to true in `site-config.js` after review. Run `node sync-sources.js`, `node validate-launch.js --publish` and `python -m unittest test_monitor.py`.
3. Extract into a clean directory, stage only reviewed files, review the staged diff and push to `https://github.com/Eyzic/klyftan`. Never use a blanket add from a directory containing reports or private files.
4. Settings → Pages → Build and deployment → Source → GitHub Actions. Run **Publish Klyftan** manually if necessary. Only site assets enter the Pages artifact.
5. Run **Weekly public source check** manually for a baseline. It runs Monday 06:17 UTC. The review queue contains source metadata only; no automatic ratings changes. It detects known source changes and failures, not all new reports. Inspect report index pages for newly published reports. GitHub may disable inactive scheduled workflows.

Expected site URL after successful deployment: https://eyzic.github.io/klyftan/.

Public submissions require only an explanation and an openly accessible source link. The maintainer reviews each submission; no automated changes to published ratings. The fictional median demonstration is available in `median.html`.

## Rendering regression checks
Run `node build-site.js` and `node smoke-test.js` (requires Chrome; set `CHROME_BIN` if needed). The Pages build inlines local scripts so cached HTML cannot load a mismatched data schema. The deployment checks that the directory, legend, profile, contribution form and median demo render in both languages before publishing.

## Licence

Klyftan is licensed under the GNU Affero General Public License, version 3 only (AGPL-3.0-only). See [LICENSE](LICENSE). This applies to the project's original work in this repository to the extent that the contributors hold the relevant rights. Third-party reports, trademarks and other third-party material are not relicensed, and no exclusive rights are claimed over underlying public facts. Klyftan itself is noncommercial; the licence permits commercial reuse subject to its terms.

Copyright 2026 Klyftan contributors.
