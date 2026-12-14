---
title: "Advanced Edge on Cloudflare is now generally available"
published_date: "2026-12-15"
published_at: ""
categories: [new-feature, infrastructure, action-required]
description: "Advanced Edge on Cloudflare is now generally available, adding Custom Error Pages, Header Modification, Edge Redirects, Domain Masking, Device Detection, and Edge Log Streaming. AGCDN customers must complete their migration by March 31, 2027."
---

Advanced Edge, Pantheon's next-generation edge platform powered by Cloudflare, is now generally available. This release completes the core feature set and opens migration to all remaining Advanced Global CDN (AGCDN) customers.

## What's included

This release adds six features:

- **[Custom Error Pages](/guides/nextgen-gcdn/advanced-edge/custom-error-pages):** Replace the error page visitors see with your own HTML page for specific status codes. You manage this in the Pantheon Dashboard, and it applies to every site in your workspace.
- **[Header Modification](/guides/nextgen-gcdn/advanced-edge/header-modification):** Set security and CORS response headers without changing your site's code.
- **[Edge Redirects](/guides/nextgen-gcdn/advanced-edge/edge-redirects):** Redirect visitors at the edge, before requests reach your site.
- **[Domain Masking](/guides/nextgen-gcdn/advanced-edge/domain-masking):** Serve a path or hostname from an external origin while visitors keep seeing your URL.
- **[Device Detection](/guides/nextgen-gcdn/advanced-edge/device-detection):** Send the visitor's device type (`mobile`, `tablet`, or `desktop`) to your site in the `Pantheon-Device-Type` request header.
- **[Edge Log Streaming](/guides/nextgen-gcdn/advanced-edge/edge-log-streaming):** Stream edge request logs over HTTPS to an endpoint you own. Pantheon Professional Services sets this up for you.

Header Modification, Edge Redirects, Domain Masking, and Device Detection are configured per site environment in the `pantheon-edge.yml` file in your site's code repository, the same file used for Rate Limiting and Geolocation. Each site environment uses its own settings. Push the file to your Dev or Multidev environment, then deploy your code to Test and Live as usual. Changes reach all edge locations within about 5 minutes. Changes no longer require a request to Pantheon.

Learn how to configure these features in the [Advanced Edge documentation](/guides/nextgen-gcdn/advanced-edge). Learn more about our switch to Next-generation GCDN with bot protection in [this related blog post](https://pantheon.io/blog/democratizing-pantheon-global-cdn).

## Before you migrate

- Advanced Edge is not fully supported on Next.js sites yet. The `pantheon-edge.yml` file isn't supported on them, so the features configured in that file aren't available. Support is coming soon.

## How migration works

This migration is not self-serve. Pantheon's Professional Services team will:

1. Review your current Legacy AGCDN configuration and confirm feature support with current capabilities on NextGen.
1. Migrate your supported rules and configuration.
1. Make the migrated configuration available for you to review.
1. Coordinate the DNS cutover with you during an agreed change window.
1. Validate the configuration after cutover.

## Action required

**Complete your migration by March 31, 2027.** Pantheon will begin [automatically moving remaining sites](/guides/nextgen-gcdn/required-upgrade) as early as April 2027. Sites moved this way will lose their advanced edge features, which may cause errors or service interruptions. Migrating with us before the deadline gives us time to review your setup and resolve issues before they affect your visitors.

AGCDN customers will receive an email and a support ticket. Reply to the ticket with your technical contact so we can work with your team to schedule and complete your migration before the deadline. If you haven't been contacted, reach out to your Pantheon account team.
