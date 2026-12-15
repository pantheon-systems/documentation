---
title: Next.js Security Release now available
published_date: "2026-12-15"
published_at: "2026-12-15T22:30:00Z"
categories:
  - nextjs
  - action-required
  - security
description: Security updates address six high-severity and two medium-severity vulnerabilities affecting Next.js applications, with fixes in Next.js 16.5.2 and 15.5.31. Pantheon's Global CDN already mitigates one of them.
---

The latest [security update for Next.js](https://nextjs.org/blog/december-2026-security-release) addresses eight vulnerabilities: six high-severity and two medium-severity. Most of them affect applications that use specific features, such as Server Actions, streaming Route Handlers, Image Optimization, or App Router link prefetching.

## Action required

Because this is a security update, we recommend that customers update affected Next.js applications as soon as possible. Customers are responsible for updating their application dependencies and redeploying; Pantheon does not update Next.js sites on customers' behalf.

The Next.js security release announcement lists **16.5.2** (Active LTS) and **15.5.31** (Maintenance LTS) as patched versions:

```bash
npm install next@16.5.2   # for 16.5
npm install next@15.5.31  # for 15.5
```

Pantheon's Global CDN already mitigates the unsafe `distDir` issue (GHSA-rq6j-fh97-5944), so sites on Pantheon have platform-level protection from it. The mitigation does not replace the update, so update your sites as soon as possible.

## Highlights

This update addresses the following upstream security vulnerabilities. Severity labels are from the [Next.js security release announcement](https://nextjs.org/blog/december-2026-security-release).

* **High — Platform credential disclosure through Server Action redirect chains:** A Server Action that redirects to an app-local route, which then redirects to an attacker-controlled origin, can disclose platform credentials to that origin. The impact depends on which sensitive custom headers are available and their credential scope. See [GHSA-4f2j-f7g9-g3gf](https://github.com/vercel/next.js/security/advisories/GHSA-4f2j-f7g9-g3gf).
* **High — Unsafe `distDir` exposes private build artifacts:** A `distDir` configuration that overlaps a served static root can expose private build artifacts, including Server Action encryption keys. The default `.next` output directory isn't affected. Pantheon's Global CDN already mitigates this issue. See [GHSA-rq6j-fh97-5944](https://github.com/vercel/next.js/security/advisories/GHSA-rq6j-fh97-5944).
* **High — Denial of service through HEAD requests to streaming Route Handlers:** An unauthenticated `HEAD` request to a streaming `GET` Route Handler that has no explicit bodyless `HEAD` handler can cause unbounded memory allocation. See [GHSA-88fg-wmqf-r2vf](https://github.com/vercel/next.js/security/advisories/GHSA-88fg-wmqf-r2vf).
* **High — Cross-site scripting through cross-origin link prefetching:** In the App Router, prefetching a cross-origin `Link` target can lead to cross-site scripting when attacker-influenced link targets are rendered with segment-cache prefetch enabled. A visitor only needs to view the page. See [GHSA-v7pf-f7p7-pj9g](https://github.com/vercel/next.js/security/advisories/GHSA-v7pf-f7p7-pj9g).
* **High — Denial of service in Image Optimization with a crafted TIFF image:** A crafted TIFF image from a source the optimizer permits, including same-origin user content, can cause a denial of service. See [GHSA-8887-pcm3-cj28](https://github.com/vercel/next.js/security/advisories/GHSA-8887-pcm3-cj28).
* **High — Denial of service in Image Optimization with an extreme-aspect-ratio PNG:** A small PNG with an extreme aspect ratio can cause large memory allocations during resizing, even when it satisfies the total-pixel limit. See [GHSA-7v27-pfr2-q832](https://github.com/vercel/next.js/security/advisories/GHSA-7v27-pfr2-q832).
* **Medium — Middleware authorization bypass with duplicate query parameters:** Duplicate query parameters can bypass authorization enforced in middleware (proxy) when the authorization depends on query matching and the destination independently reads the first duplicate value. Authorization checks in the destination prevent this. See [GHSA-v3w4-h9c5-whmh](https://github.com/vercel/next.js/security/advisories/GHSA-v3w4-h9c5-whmh).
* **Medium — Turbopack font fetching trusts compromised certificate authorities:** An attacker with the certificate capability and a network position to intercept a font fetch could impersonate a font endpoint and substitute the fetched font content. This isn't an unauthenticated runtime attack against a deployed application. See [GHSA-ccxq-p9j9-rxm5](https://github.com/vercel/next.js/security/advisories/GHSA-ccxq-p9j9-rxm5).

The Next.js announcement lists 16.5.2 and 15.5.31 as the patched versions for this release but doesn't break down fixes by version. Review the linked advisories for affected version ranges.

## Proxy is not an authorization boundary

With this release, the Next.js team no longer classifies proxy (middleware) bypasses as vulnerabilities. They will be treated as bugs and fixed through the regular release process. Perform authorization checks in Server Components, Server Actions, Route Handlers, or a data access layer rather than relying on proxy alone.

For full technical details and affected configurations, review the linked security advisories and the [Next.js security release announcement](https://nextjs.org/blog/december-2026-security-release).
