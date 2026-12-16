---
title: Next-generation Global CDN
subtitle: "Edge Log Streaming"
navtitle: Edge Log Streaming
description: Pantheon can stream edge request logs over HTTPS to an endpoint you own.
tags: [cache, cdn]
contributors: [conorbauer]
showtoc: true
reviewed: "2026-12-14"
permalink: docs/guides/nextgen-gcdn/advanced-edge/edge-log-streaming
contenttype: [guide]
innav: [false]
categories: [cache, optimize]
cms: [drupal, wordpress]
audience: [development]
product: [cdn]
integration: [--]
---

Pantheon can stream edge request logs over HTTPS to an endpoint you own. Professional Services sets up and manages the streaming for you. You can't configure it from the Dashboard or `pantheon-edge.yml`. Contact your account team or open a support ticket to get started.

- Delivery is best effort, typically within about 5 minutes.
- Logs are not retried or backfilled if delivery fails.
- Occasionally a log line is delivered twice.

## More resources

- [Advanced Edge](/guides/nextgen-gcdn/advanced-edge)
- [Advanced Global CDN](/guides/agcdn)
