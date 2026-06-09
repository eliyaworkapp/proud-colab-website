# ADR 0001: Locale-prefixed URLs for multi-language support

## Status

Accepted

## Context

The public website needs English and French support. Visitors must be able to share links in a specific language, and search engines must index each locale separately.

## Decision

Use locale prefixes in URLs (`/en/...`, `/fr/...`) with `next-intl` for routing and middleware. When a visitor hits `/` with no prefix, the middleware negotiates from `Accept-Language` and falls back to English.

Marketing copy lives in typed TypeScript modules under `src/content/{locale}/`, loaded via `getContent(locale)`.

## Consequences

- Every internal link must use locale-aware navigation (`@/i18n/navigation`).
- Phase 1 ships with French routes falling back to English content until `src/content/fr/` modules are added in Phase 2.
- Changing to cookie-based or subdomain routing later would require redirects and SEO updates.

## Alternatives considered

- **Same URL, cookie-based locale** — rejected: poor SEO and unreliable shared links.
- **Subdomain (`fr.proudcolab.com`)** — rejected: extra DNS/infra for a marketing site with two locales.
