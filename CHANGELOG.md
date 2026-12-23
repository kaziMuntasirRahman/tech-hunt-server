# Changelog

## v1.2.0 — 2026-12-23

### Fixed

- `GET /products/:id` now returns `400` for an invalid product id and `404`
  when no product matches, instead of a `500` error or an empty `200`.

### Added

- `GET /reviews` now supports `?limit=` (1–20, default 10) to control how
  many product reviews are returned. The query also only matches products
  whose `reviews` field is a non-empty array, so products without reviews
  cannot cause an error.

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
