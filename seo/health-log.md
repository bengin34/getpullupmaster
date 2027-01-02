# SEO health log

## 2026-11-23 (MEN-1113)
- Crawl: 254 URLs. FATAL 0, REVENUE 0, FLUFF 1 (privacy description 252 chars).
- GSC: no access (sites list empty; service account not added to property). Skipped page-2/CTR analysis.
- Fixed: `/privacy/` meta description trimmed to ~150 chars.
- Left: add agent-ops-ga service account to GSC property for getpullupmaster.app.

## 2026-11-30 (MEN-1517)
- Crawl: 254 URLs. FATAL 0, REVENUE 0, FLUFF 0 (was FLUFF 1; privacy description fix holds). No regressions.
- GSC: no access (sites list empty, second run in a row). Skipped page-2/CTR analysis.
- Fixed: nothing needed.
- Left: add agent-ops-ga service account (Restricted) to the Search Console property for getpullupmaster.app (owner-only UI step).

## 2026-12-12 (MEN-1722)
- Crawl: 279 URLs (+25 from MEN-1708). FATAL 0, REVENUE 0, FLUFF 0. No regressions.
- GSC: skipped, gcloud impersonation token failed (401). Third run without page-2/CTR data.
- Fixed: nothing needed.
- Left: add agent-ops-ga service account (Restricted) to the Search Console property for getpullupmaster.app (owner-only UI step).

## 2026-12-16 (MEN-1795)
- GSC: access OK — sc-domain:getpullupmaster.app, siteRestrictedUser for agent-ops-ga SA (verified 2026-12-16 from main Mac, MEN-1729 plan).

## 2026-12-19 (MEN-4412)
- Crawl: 289 URLs (+10 from MEN-1793). FATAL 0, REVENUE 0, FLUFF 0. No regressions.
- GSC: skipped, worker Mac gcloud has no credentialed account (token empty, API 401). Fix tracked in MEN-4421.
- Fixed: nothing needed.
- Left: page-2/low-CTR analysis (needs MEN-4421).

## 2026-12-26 (MEN-4555)
- Crawl: 324 URLs. FATAL 0 · REVENUE 0 · FLUFF 0
- GSC: 0 clicks · 20 impr
- Fixed: nothing
- Left: none
- Vs 2026-12-19: +35 URLs; FATAL 0 · REVENUE 0 · FLUFF 0 unchanged.
- GSC 2026-11-26..12-23: 0 page/query rows; no page-2 or low-CTR target.

## 2027-01-02 (MEN-4728)
- Crawl: 349 URLs. FATAL 0 · REVENUE 0 · FLUFF 0
- GSC: 0 clicks · 17 impr
- Fixed: 5 home-to-guide links
- Left: none
- GSC 2026-12-02..29: 0 page/query rows; no page-2 or low-CTR target.
