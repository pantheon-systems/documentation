---
title: Next-generation Global CDN
subtitle: "Header Modification"
navtitle: Header Modification
description: Set security and CORS response headers for a site environment without changing your site's code.
tags: [cache, cdn]
contributors: [conorbauer]
showtoc: true
reviewed: "2026-12-14"
permalink: docs/guides/nextgen-gcdn/advanced-edge/header-modification
contenttype: [guide]
innav: [false]
categories: [cache, optimize]
cms: [drupal, wordpress]
audience: [development]
product: [cdn]
integration: [--]
---

Set security and CORS response headers for a site environment without changing your site's code. Configure Header Modification in `pantheon-edge.yml`, under `headers.response`.

## Before you begin

For how `pantheon-edge.yml` works and how changes go live, see [Configure features with pantheon-edge.yml](/guides/nextgen-gcdn/advanced-edge#configure-features-with-pantheon-edgeyml). `pantheon-edge.yml` is not supported on Next.js sites yet.

## Supported headers

| Header | Key | Allowed values |
| --- | --- | --- |
| `X-Frame-Options` | `x_frame_options` | `DENY`, `SAMEORIGIN` |
| `X-Content-Type-Options` | `x_content_type_options` | `nosniff` |
| `Referrer-Policy` | `referrer_policy` | `no-referrer`, `no-referrer-when-downgrade`, `origin`, `origin-when-cross-origin`, `same-origin`, `strict-origin`, `strict-origin-when-cross-origin`, `unsafe-url` |
| `X-XSS-Protection` | `x_xss_protection` | `0` (recommended), `1`, `1; mode=block`, `1; report=<uri>` |
| `Content-Security-Policy` | `content_security_policy` | A mapping of directive to list of sources |
| `Content-Security-Policy-Report-Only` | `content_security_policy_report_only` | A mapping of directive to list of sources |
| `Permissions-Policy` | `permissions_policy` | A mapping of feature to allowlist |
| `X-Robots-Tag` | `x_robots_tag` | An object with `user_agent`, `directives`, `max_snippet`, `max_image_preview`, `max_video_preview` and `unavailable_after` |
| `Access-Control-Allow-Origin` | `access_control_allow_origin` | An origin, or `*` |
| `Access-Control-Allow-Methods` | `access_control_allow_methods` | A list of HTTP methods |
| `Access-Control-Allow-Headers` | `access_control_allow_headers` | A list of header names |
| `Access-Control-Allow-Credentials` | `access_control_allow_credentials` | `true`, `false` |

## Configuration

Each header is an object with a required `value` and an optional `override_origin`. Security headers:

```yaml
# pantheon-edge.yml
headers:
  response:
    x_frame_options:
      value: SAMEORIGIN
    x_content_type_options:
      value: nosniff
    referrer_policy:
      value: strict-origin-when-cross-origin
    content_security_policy:
      value:
        default-src: ["'self'"]
        img-src: ["'self'", "data:"]
        upgrade-insecure-requests: []
      override_origin: true
    permissions_policy:
      value:
        geolocation: []
        camera: [self, "https://a.example.com"]
```

CORS for one trusted origin. Name the caller when you allow credentials:

```yaml
headers:
  response:
    access_control_allow_origin:
      value: "https://app.example.com"
      override_origin: true
    access_control_allow_methods:
      value: [GET, POST, OPTIONS]
    access_control_allow_headers:
      value: [Content-Type, Authorization]
    access_control_allow_credentials:
      value: true
```

`X-Robots-Tag` with a structured value:

```yaml
headers:
  response:
    x_robots_tag:
      value:
        user_agent: googlebot
        directives: [noindex, nofollow]
        max_snippet: -1
        max_image_preview: large
        unavailable_after: "2027-04-25"
      override_origin: true
```

## When your site sends the same header

- By default your site's value wins (`override_origin` is `false`). The edge adds a header only when your site's response does not include it.
- To always use the edge value, set `override_origin: true` on that header.
- Example: Drupal sends `X-Frame-Options: SAMEORIGIN` by default. To send `DENY`, set `value: DENY` and `override_origin: true` on `x_frame_options`.

## How it works

- Headers are added to every response from the environment, whether it came from the cache or from your site.
- On platform domains (`*.pantheonsite.io`), `X-Robots-Tag: noindex` is always sent and cannot be overridden.

## Validation

- Values that do not match the allowed values or the header's format are rejected when you push.
- `access_control_allow_origin: "*"` cannot be combined with `access_control_allow_credentials: true`.

## Headers you cannot set

- `Strict-Transport-Security`. Use `enforce_https` in `pantheon.yml`.
- `Surrogate-Control` and `Cache-Control`.
- `Set-Cookie`, `Vary`, `Pragma` and `Expires`.
- `Host`, `X-Forwarded-For`, `X-Forwarded-Host`, and headers that start with `x-pantheon-`, `cf-` or `x-cf-`.

## Not available

- Changing request headers.
- Values that depend on the request, such as reflecting the request's `Origin`.
- Removing headers such as `Server` or `X-Powered-By`.
- Rules for specific paths.

## Scope

One site environment. Each environment uses the `pantheon-edge.yml` in its own code.

## Moving from AGCDN

On AGCDN, headers set at the edge usually replaced your site's value. On Advanced Edge your site's value wins unless you set `override_origin` on that header. Pantheon sets `override_origin: true` on headers it migrates for you, so migrated behavior is unchanged. New headers you add use the origin-wins default. Review the headers your site sends before you migrate.

## More resources

- [Advanced Edge](/guides/nextgen-gcdn/advanced-edge)
- [Advanced Global CDN](/guides/agcdn)
