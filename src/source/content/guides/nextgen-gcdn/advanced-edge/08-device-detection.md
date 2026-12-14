---
title: Next-generation Global CDN
subtitle: "Device Detection"
navtitle: Device Detection
description: Pantheon classifies each visitor as `mobile`, `tablet` or `desktop` from the `User-Agent` and sends the result to your site in the `Pantheon-Device-Type` request header.
tags: [cache, cdn]
contributors: [conorbauer]
showtoc: true
reviewed: "2026-12-14"
permalink: docs/guides/nextgen-gcdn/advanced-edge/device-detection
contenttype: [guide]
innav: [false]
categories: [cache, optimize]
cms: [drupal, wordpress]
audience: [development]
product: [cdn]
integration: [--]
---

Pantheon classifies each visitor as `mobile`, `tablet` or `desktop` from the `User-Agent` and sends the result to your site in the `Pantheon-Device-Type` request header. Use it to vary content by device. A request with no `User-Agent` is treated as `desktop`. Any `Pantheon-Device-Type` header a visitor sends is removed, so your site can trust the value.

Turn it on in `pantheon-edge.yml`:

```yaml
device_detection: true
```

## More resources

- [Advanced Edge](/guides/nextgen-gcdn/advanced-edge)
- [Geolocation](/guides/nextgen-gcdn/advanced-edge/geolocation)
- [Advanced Global CDN](/guides/agcdn)
