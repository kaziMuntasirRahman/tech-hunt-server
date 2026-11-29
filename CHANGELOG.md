# Changelog

## v1.1.0 — 2026-11-29

### Added

- `GET /products/approved` now supports query parameters for product discovery:
  - `?search=` — case-insensitive search across product name and description
  - `?tag=` — filter by a single tag, e.g. `?tag=AI`
  - `?featured=true` — only featured products
  - `?sort=newest|oldest|name` — sort order (default: newest first)
  - `?page=&limit=` — pagination (opt-in, max 100 per page; without `limit` all matching products are returned as before)
- `GET /products` (moderator) now supports the same `search`, `tag`, `sort`, `page` and `limit` parameters, plus `?status=` to filter by moderation status, e.g. `?status=pending`. This resolves the filtering TODO on that endpoint.

### Notes

- Search terms are escaped before being used as a regex, so they cannot inject a regex pattern.
- Both endpoints still return a plain JSON array of products, so existing clients keep working unchanged.
