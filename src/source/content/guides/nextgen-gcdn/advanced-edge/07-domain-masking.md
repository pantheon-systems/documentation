---
title: Next-generation Global CDN
subtitle: "Domain Masking"
navtitle: Domain Masking
description: Serve content from another origin under your own hostname or path, without redirecting the visitor.
tags: [cache, cdn]
contributors: [conorbauer]
showtoc: true
reviewed: "2026-12-14"
permalink: docs/guides/nextgen-gcdn/advanced-edge/domain-masking
contenttype: [guide]
innav: [false]
categories: [cache, optimize]
cms: [drupal, wordpress]
audience: [development]
product: [cdn]
integration: [--]
---

Serve content from another origin under your own hostname or path, without redirecting the visitor. The browser address bar does not change. Configure masking in `pantheon-edge.yml` under `masking`.

## Before you begin

For how `pantheon-edge.yml` works and how changes go live, see [Configure features with pantheon-edge.yml](/guides/nextgen-gcdn/advanced-edge#configure-features-with-pantheon-edgeyml). `pantheon-edge.yml` is not supported on Next.js sites yet.

## Configuration

```yaml
# pantheon-edge.yml
masking:
  rules:
    # Whole hostname served from an external origin.
    - match: { host: media.example.com }
      origin_host: assets.example-cdn.com
      origin: external

    # One exact path served from another site.
    - match: { host: www.example.com, path: /status }
      origin_host: status.example.net
      origin: external

    # Prefix: /docs/guide is fetched as /guide from the origin.
    - match: { host: www.example.com, path: /docs/* }
      origin_host: docs.example.net
      origin: external
      mode: prefix-strip

    # An external front end, with a rewrite and no query string.
    - match: { host: www.example.com, path: /legacy/* }
      origin_host: cdn.example.net
      origin: external
      rewrite: /v2$wildcard
      drop_query: true

    # A WordPress site under /news, including wp-admin and trailing-slash handling.
    - match: { host: www.example.com, path: /news/* }
      origin_host: news.example.net
      origin: external
      mode: conditional-prefix-strip
      wp_admin: true
      trailing_slash: true
```

Every rule must set `origin: external`. A rule that omits `mode` passes the request path through unchanged.

## Rule options

| Field | Required | Notes |
| --- | --- | --- |
| `match.host` | Yes, unless `canonical_hosts` is set | A hostname. `"*"` is rejected. |
| `match.path` | No | A literal path, or a wildcard ending in `/*`. Omit it to mask the whole hostname. |
| `origin_host` | Yes | A public hostname to fetch content from. IP addresses and internal names (for example ending in `.local`, `.internal` or `.test`) are rejected. |
| `origin` | Yes | Set to `external`. |
| `mode` | No | `passthrough` (default), `prefix-strip` or `conditional-prefix-strip`. |
| `rewrite` | No | A path template using `$path`, `$wildcard` or `$prefix`. Overrides `mode`, `wp_admin` and `trailing_slash`. |
| `wp_admin` | No | WordPress admin path handling. |
| `trailing_slash` | No | Trailing-slash handling for Drupal-style sites. |
| `drop_query` | No | Strip the query string. Requires `rewrite`. |

## canonical_hosts with masking

```yaml
canonical_hosts:
  - host: www.example.com
    aliases: [example.com]

masking:
  rules:
    - match: { path: /shop/* }
      origin_host: shop.example.net
      origin: external
      mode: prefix-strip
```

## How it works

- When several rules could match, an exact match beats a wildcard, and the longest prefix wins.
- Wildcard rules pass the path through unchanged unless you set `mode` or `rewrite`.
- Redirects are checked first. A redirected request is never masked.
- A masked response still goes through your custom error pages and header rules.
- If the rule can't be applied (the configuration doesn't parse, the origin points back at your own site, or the origin hostname can't be resolved), the request is served by your site instead.
- Free-plan sandbox sites are not masked.

## Limits

- Up to 10,000 rules.
- Loops and overlapping rules are not checked. Test before you rely on a rule.

## Not available

- Matching on visitor location.
- Visitor location. Masked sites don't receive the `Pantheon-Geo` header, so they can't vary content by country or region.

## Scope

One site environment.

## Moving from AGCDN

Pantheon maps AGCDN presets for you:

| AGCDN preset | Becomes |
| --- | --- |
| wordpress | `conditional-prefix-strip` with `wp_admin: true` |
| drupal8 | `conditional-prefix-strip` with `trailing_slash: true` |
| drupal7 | `prefix-strip` |
| reverse-proxy | `passthrough` with `origin: external` |

## More resources

- [Advanced Edge](/guides/nextgen-gcdn/advanced-edge)
- [Edge Redirects](/guides/nextgen-gcdn/advanced-edge/edge-redirects)
- [Advanced Global CDN](/guides/agcdn)
