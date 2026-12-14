---
title: Next-generation Global CDN
subtitle: "Edge Redirects"
navtitle: Edge Redirects
description: Redirect visitors at the edge, before the request reaches your site.
tags: [cache, cdn]
contributors: [conorbauer]
showtoc: true
reviewed: "2026-12-14"
permalink: docs/guides/nextgen-gcdn/advanced-edge/edge-redirects
contenttype: [guide]
innav: [false]
categories: [cache, optimize]
cms: [drupal, wordpress]
audience: [development]
product: [cdn]
integration: [--]
---

Redirect visitors at the edge, before the request reaches your site. Configure redirects in `pantheon-edge.yml` under `redirects`.

## Before you begin

For how `pantheon-edge.yml` works and how changes go live, see [Configure features with pantheon-edge.yml](/guides/nextgen-gcdn/advanced-edge#configure-features-with-pantheon-edgeyml). `pantheon-edge.yml` is not supported on Next.js sites yet.

## Configuration

Every rule needs `match`, `status` and `target`.

```yaml
# pantheon-edge.yml
redirects:
  rules:
    # Exact path on one hostname.
    - match: { host: www.example.com, path: /old-page }
      status: 301
      target: /new-page

    # Wildcard: /blog/2024/post goes to /articles/2024/post.
    - match: { host: www.example.com, path: /blog/* }
      status: 301
      target: /articles$wildcard

    # Whole hostname to a new domain, keeping the full request path.
    - match: { host: old.example.com }
      status: 308
      target: https://www.example.com$path

    # Path only: applies on every hostname of this environment.
    - match: { path: /legacy-page }
      status: 301
      target: /modern-page
```

If you use `canonical_hosts`, a path-only rule applies only to those hosts. Use `host: "*"` to cover every hostname.

## Redirect by visitor location or language

Country and region codes are upper case. Language codes are lower case. A region requires a country. The key is `lang`, not `language`.

```yaml
redirects:
  rules:
    - match: { host: www.example.com, path: /, geo: { country: US } }
      status: 302
      target: /us/
    - match: { host: www.example.com, path: /, geo: { country: US, region: CA } }
      status: 302
      target: /us/ca/
    - match: { host: www.example.com, path: /, geo: { lang: de } }
      status: 302
      target: /de/
```

## Set a cookie, and ignore case

`host: "*"` matches every hostname and requires a `path`. `set_cookie` adds `Set-Cookie` headers to the redirect response. `case_insensitive` applies to every rule. Paths match in any case. Rules whose paths differ only in case count as the same rule, and the first one is used.

```yaml
redirects:
  case_insensitive: true
  rules:
    - match: { host: "*", path: /promo }
      status: 302
      target: /sale?ref=promo
      set_cookie:
        - "promo=1; Path=/; Max-Age=604800"
        - "campaign=spring; Path=/; Secure"
```

## Rule fields

| Field | Required | Notes |
| --- | --- | --- |
| `match.host` | One of `host`, `path` or `geo` | A hostname, or `"*"` (requires `path`). Without `canonical_hosts`, a rule needs `host` or `path`. Geo alone is not enough. |
| `match.path` | One of `host`, `path` or `geo` | Starts with `/`. A literal path, or a wildcard ending in `/*`. |
| `match.geo` | No | `country` (two characters, upper case), `region` (requires country), `lang` (lower case). At least one. |
| `status` | Yes | `301`, `302`, `307` or `308`. There is no default. |
| `target` | Yes | A path starting with `/`, or a full http(s) URL. Up to 2048 characters. A target that starts with `//` is rejected. |
| `set_cookie` | No | 1 to 10 `name=value` entries with optional attributes. |

Target tokens: `$path` is the full request path. `$wildcard` is what the `/*` matched. `$prefix` is the part before the `/*`. Use `$wildcard` and `$prefix` only when `match.path` ends in `/*`. `$wildcard` includes its leading slash.

The visitor's query string is kept and added to the target URL.

## How rules are chosen

- When several rules could match, the most specific one wins, whatever the order in the file.
- If two rules would match exactly the same requests, the first one is used. Exact duplicate rules are rejected.
- A redirect is final. The request does not continue to your site.
- Use `canonical_hosts` to treat alias hostnames as one host. See below.

## Limits

- Up to 10,000 rules.
- `match.path` is at most 512 characters, with at most four segments before `/*`. It must also follow these rules:
  - Use upper-case percent-escapes, such as `%C3%A9`.
  - Do not use `?`, `#`, `|`, `\`, spaces, or `*` anywhere except a final `/*`.
  - Percent-encode `"`, `<`, `>`, `^`, `` ` ``, `{` and `}`.
  - Do not percent-encode letters, digits, `-`, `.`, `_` or `~`.
  - Do not use empty, `.` or `..` segments.
- Rules are not checked for loops. Test a new rule before you rely on it.

## canonical_hosts

`canonical_hosts` is a top-level key shared by Edge Redirects and Domain Masking. It folds alias hostnames onto a canonical host before matching, so a rule written for `www.example.com` also applies to `example.com`. A rule without `match.host` is applied once per canonical host. Up to 100 entries, and up to 100 aliases for each.

```yaml
canonical_hosts:
  - host: www.example.com
    aliases: [example.com, example.net]

redirects:
  rules:
    - match: { path: /about-us }
      status: 301
      target: /about
    - match: { host: example.com, path: /contact.html }
      status: 301
      target: /contact
```

## Not available

- Status `303`, or `4xx` blocking responses.
- Matching on query strings or request headers.
- Tokens other than `$path`, `$wildcard` and `$prefix`.

## Scope

One site environment. Each environment uses the `pantheon-edge.yml` in its own code.

## Moving from AGCDN

Pantheon migrates your existing redirects for you. Review the result: some AGCDN behaviors, such as 303 responses and query-string replacement, are not available.

## More resources

- [Advanced Edge](/guides/nextgen-gcdn/advanced-edge)
- [Domain Masking](/guides/nextgen-gcdn/advanced-edge/domain-masking)
- [Advanced Global CDN](/guides/agcdn)
