---
title: Next-generation Global CDN
subtitle: "Pantheon Advanced Edge Features"
navtitle: Advanced Edge
description: Learn how to configure Pantheon's Advanced Edge, block certain IPs or regions, turn on the Enterprise WAF, optimize images, or use pantheon-edge.yml to set up rate limiting, geolocation, header changes, redirects, domain masking, and device detection.
tags: [cache, cdn, security]
contributors: [conorbauer, jazzsequence]
showtoc: true
reviewed: "2026-12-14"
permalink: docs/guides/nextgen-gcdn/advanced-edge
contenttype: [guide]
innav: [false]
categories: [cache, optimize]
cms: [drupal, wordpress]
audience: [development]
product: [cdn]
integration: [--]
---

## What is Advanced Edge? 
The Advanced Edge (formerly [Advanced Global CDN](/guides/agcdn)) is a set of workspace-level and site-level edge configuration tools that let customers self-serve CDN-layer changes that previously required a support ticket.

Dashboard features apply to every site in the workspace. Features configured in `pantheon-edge.yml` apply to one site environment.

| Feature | Where to configure it | Applies to | Page |
| --- | --- | --- | --- |
| IP, ASN, and Geo Blocking | Dashboard: **Edge** | All sites in the workspace | [This page](#ip-blocking) |
| Custom Error Pages | Dashboard: **Edge** > **Custom Error Pages** | All sites in the workspace | [Custom Error Pages](/guides/nextgen-gcdn/advanced-edge/custom-error-pages) |
| Enterprise WAF, Image Optimization | Dashboard: **Edge** (on or off) | All sites in the workspace | [This page](#enterprise-waf) |
| Rate Limiting, Geolocation | `pantheon-edge.yml` | One site environment | [Rate Limiting](/guides/nextgen-gcdn/advanced-edge/rate-limiting), [Geolocation](/guides/nextgen-gcdn/advanced-edge/geolocation) |
| Header Modification | `pantheon-edge.yml` | One site environment | [Header Modification](/guides/nextgen-gcdn/advanced-edge/header-modification) |
| Edge Redirects | `pantheon-edge.yml` | One site environment | [Edge Redirects](/guides/nextgen-gcdn/advanced-edge/edge-redirects) |
| Domain Masking | `pantheon-edge.yml` | One site environment | [Domain Masking](/guides/nextgen-gcdn/advanced-edge/domain-masking) |
| Device Detection | `pantheon-edge.yml` | One site environment | [Device Detection](/guides/nextgen-gcdn/advanced-edge/device-detection) |
| Edge Log Streaming | Set up by Pantheon Professional Services | Workspace | [Edge Log Streaming](/guides/nextgen-gcdn/advanced-edge/edge-log-streaming) |

### How blocking rules work

* **What a blocked visitor sees**: A blocked request receives an HTTP 403 response. By default the body is the plain text “Forbidden.” If the workspace has a [Custom Error Pages](/guides/nextgen-gcdn/advanced-edge/custom-error-pages) configuration for status 403, that custom page is served instead, but only to browser-type requests; API and non-browser clients always receive the plain “Forbidden” response.
* **How long it takes to go live**: A newly published version can take up to 5 minutes to reach all edge locations.
* **Who can view and publish**: Only workspace Admins can view these pages or publish a new version.
* **Changelog**: Every publish is recorded on the Changelog tab, next to Configurations, with who published it and when. It is an audit log, not a diff; it does not show which entries were added or removed.


## IP Blocking 
Block specific IP addresses or CIDR ranges from accessing any site in your workspace. This is a workspace-level rule — once published, it applies to every site in the workspace, not a single site.

### Where to find it
Dashboard nav: **Edge** > **IP Blocking**.

URL pattern: `/workspace/{workspaceId}/edge-agcdn/configurations/ip-blocking` 

![dashboard showing ip blocking interface](../../../../images/dashboard/ip-blocking.jpg)

### How to add IP addresses
1. Click **Create new version**.
1. Optionally name the version (max 255 characters).
1. Enter IPs three ways: type individually via “Add IP address”, paste multiple at once (auto-splits into rows), or drag/upload a .txt file (one entry per line).
1. Accepted formats:

   * Single IP address: `192.168.0.1`
   * IPv6: `2001:0db8:85a3:0000:0000:8a2e:0370:7334`
   * CIDRv6: `2001:db8:abcd::/64`
   * CIDR range: `192.178.0.0/24`
1. Duplicate entries are flagged inline as row errors before publishing — they are not silently merged.
1. Click **Publish configuration** — this creates a new immutable version, it does not edit the active version in place.

   ![dashboard showing ip blocking interface](../../../../images/dashboard/block-ip-addresses.jpg)

### Limits
Maximum 10,000 entries per version.

### Rolling back
**Instant rollback** restores the previous published version automatically (a true rollback endpoint, not a manual re-entry). Confirmation copy: “You’re about to restore your IP blocking to the last saved configuration. Changes may take a few minutes to become active.” **Disable IP blocking** turns the rule off without discarding its configured entries; re-enabling restores the last published version.

### Scope
Applies to all sites in the workspace — cannot be scoped to a single site from this page.

## ASN Blocking
Block traffic from entire Autonomous Systems (e.g. a hosting provider or ISP associated with abusive traffic) across every site in the workspace.

### Where to find it
Dashboard nav: **Edge** > **ASN Blocking**.

URL pattern: `/workspace/{workspaceId}/edge-agcdn/configurations/asn-blocking` 

![dashboard showing asn blocking interface](../../../../images/dashboard/asn-blocking.jpg)

### How to add ASNs

1. Click Create new version.
1. Optional name (max 255 characters).
1. Enter ASNs: single (13335), multiple comma-separated (13335, 15169, 16509), or AS-prefixed form (AS15169, case-insensitive); paste or .txt upload supported same as IP blocking.
1. Valid range: 1–4,294,967,295 (32-bit). 
1. Publish creates a new immutable version.

![dashboard showing asn blocking interface](../../../../images/dashboard/block-asn.jpg)

### Limits
10,000 entries per version.
### Rolling back
Same instant-rollback mechanism as IP Blocking. For details, see [this section above](#rolling-back).
### Scope
Applies to all sites in the workspace.

## Geo Blocking
Block traffic by country or by sub-country region (state/province), across every site in the workspace.

### Where to find it
Dashboard nav: **Edge** > **Geo Blocking**. 

URL: `/workspace/{workspaceId}/edge-agcdn/configurations/geo-blocking`. 

Two independent lists live on this page, switchable by tab: Countries and Subdivisions.

![dashboard showing geo blocking interface](../../../../images/dashboard/geo-blocking.jpg)

![dashboard showing geo blocking interface](../../../../images/dashboard/geo-blocking-subdivisions.jpg)

### How to add locations
1. Click **Create new version**.
1. Optional name (max 255 characters).
1. Unlike IP/ASN blocking, there’s no free-text or bulk-paste entry — use the combobox: set “Field” to Country or Subdivision, then choose the value from the dropdown (the subdivision picker requires choosing a country first).
1. Format under the hood: ISO 3166-1 alpha-2 country codes (e.g. RU) and/or ISO 3166-2 subdivision codes (e.g. UA-43).
1. Click **Add location** to add more rows before publishing.
1. The publish confirmation groups changes into collapsible “Countries (n)” / “Subdivisions (n)” panels for review.

![dashboard showing geo blocking interface](../../../../images/dashboard/block-geo-form.jpg)

### Rolling back
Same instant-rollback pattern as the other two features. For details, see [this section above](#rolling-back).

### Scope
Applies to all sites in the workspace.

## Enterprise WAF
A CMS-tuned web application firewall that protects your sites from common attacks. Enterprise WAF is a single on/off setting for your entire workspace.

### Where to find it
Dashboard nav: **Edge** > **Enterprise WAF**.

URL pattern: `/workspace/{workspaceId}/edge-agcdn/configurations/enterprise-waf`

### How to turn it on or off
Click **Enable Enterprise WAF** to turn it on, or **Disable Enterprise WAF** to turn it off. Only workspace Admins can change this setting, and each change is recorded on the Changelog tab.

### Scope
Applies to all sites in the workspace.

## Image Optimization
Automatically optimizes images at the edge, including converting them to smaller, modern formats like WebP for browsers that support them. Image Optimization is a single on/off setting for your entire workspace.

### Where to find it
Dashboard nav: **Edge** > **Image Optimization**.

URL pattern: `/workspace/{workspaceId}/edge-agcdn/configurations/image-optimization`

### How to turn it on or off
Click **Enable Image Optimization** to turn it on, or **Disable Image Optimization** to turn it off. Only workspace Admins can change this setting, and each change is recorded on the Changelog tab.

### Scope
Applies to all sites in the workspace.

## Configure features with pantheon-edge.yml

[Rate Limiting](/guides/nextgen-gcdn/advanced-edge/rate-limiting), [Geolocation](/guides/nextgen-gcdn/advanced-edge/geolocation), [Header Modification](/guides/nextgen-gcdn/advanced-edge/header-modification), [Edge Redirects](/guides/nextgen-gcdn/advanced-edge/edge-redirects), [Domain Masking](/guides/nextgen-gcdn/advanced-edge/domain-masking), and [Device Detection](/guides/nextgen-gcdn/advanced-edge/device-detection) are configured in a file named `pantheon-edge.yml` at the root of your site's code repository, next to [`pantheon.yml`](/pantheon-yml). There is no dashboard page for these features.

`pantheon-edge.yml` is not supported on Next.js sites yet. Support is coming.

### Requirements

- Your workspace's Advanced Edge plan must include the feature. If it doesn't, the edge ignores that part of the file. Contact your account team to add a feature to your plan.
- Each site environment has its own configuration, taken from the `pantheon-edge.yml` in that environment's code.

### How changes go live

1. Add or edit `pantheon-edge.yml` at the root of your repository.
1. Commit and push the change to your Dev or Multidev environment. The settings apply to that environment.
1. Deploy your code to Test and Live as usual. Each environment picks up the settings in the file it receives.
1. Allow up to 5 minutes for a change to reach all edge locations.

### Turning features off

- To turn off one feature, remove its section from the file (or, for Rate Limiting, set `tier: noop`) and push.
- To clear all Advanced Edge settings for an environment, delete `pantheon-edge.yml` and push.

### File format

- Keys use snake_case. Unknown keys are rejected, and a section you leave out turns that feature off.
- An empty file (`{}`) is valid. Only the first YAML document in the file is read.
- Check the file against the schema before you push. See [Validate the file before you push](#validate-the-file-before-you-push).

| Key | Feature | Syntax |
| --- | --- | --- |
| `rate_limit` | Rate Limiting | See [Rate Limiting](/guides/nextgen-gcdn/advanced-edge/rate-limiting) |
| `geolocation_header` | Geolocation | See [Geolocation](/guides/nextgen-gcdn/advanced-edge/geolocation) |
| `device_detection` | Device Detection | `device_detection: true` (boolean, default `false`) |
| `headers` | Header Modification | See [Header Modification](/guides/nextgen-gcdn/advanced-edge/header-modification) |
| `redirects` | Edge Redirects | See [Edge Redirects](/guides/nextgen-gcdn/advanced-edge/edge-redirects) |
| `masking` | Domain Masking | See [Domain Masking](/guides/nextgen-gcdn/advanced-edge/domain-masking) |
| `canonical_hosts` | Shared by Edge Redirects and Domain Masking | See those pages |

### Example: a file that uses every section

```yaml:title=pantheon-edge.yml
geolocation_header: true
device_detection: true

rate_limit:
  criteria: ja4
  tier: standard
  fingerprint_missing_policy: fallback_ip

headers:
  response:
    x_frame_options:
      value: DENY
      override_origin: true
    content_security_policy:
      value:
        default-src: ["'self'"]
        frame-ancestors: ["'none'"]
    access_control_allow_origin:
      value: "https://app.example.com"

canonical_hosts:
  - host: www.example.com
    aliases: [example.com]

redirects:
  case_insensitive: false
  rules:
    - match: { path: /old-page }
      status: 301
      target: /new-page
    - match: { host: www.example.com, path: /docs/* }
      status: 301
      target: https://docs.example.com$wildcard

masking:
  rules:
    - match: { path: /shop/* }
      origin_host: shop.origin.com
      origin: external
      mode: prefix-strip
```

## Moving from AGCDN

Complete your migration by March 31, 2027. Sites that haven't migrated by then are [moved automatically](/guides/nextgen-gcdn/required-upgrade) as early as April 2027, lose their advanced edge features, and may see errors or service interruptions.

Pantheon migrates your AGCDN configuration for you, but a few behaviors differ on Advanced Edge. Each feature page has a "Moving from AGCDN" note. The main differences:

- **Custom Error Pages:** you manage them in the Dashboard instead of Pantheon writing them for you. See [Custom Error Pages](/guides/nextgen-gcdn/advanced-edge/custom-error-pages).
- **Header Modification:** your site's header value wins unless you set `override_origin` on that header. Pantheon sets it on headers it migrates for you. See [Header Modification](/guides/nextgen-gcdn/advanced-edge/header-modification).
- **Edge Redirects:** some AGCDN behaviors, such as 303 responses and query-string replacement, are not available. See [Edge Redirects](/guides/nextgen-gcdn/advanced-edge/edge-redirects).
- **Domain Masking:** AGCDN presets become masking rules. See [Domain Masking](/guides/nextgen-gcdn/advanced-edge/domain-masking).
- **Geolocation:** the header name, format and available fields differ. See [Moving from AGCDN geolocation headers](/guides/nextgen-gcdn/advanced-edge/geolocation#moving-from-agcdn-geolocation-headers).
