---
title: Next-generation Global CDN
subtitle: Migrate a Cloudflare-Proxied Domain (O2O)
navtitle: O2O Migration
description: Migrate a domain that is proxied through your own Cloudflare zone to Pantheon's next-generation GCDN using Orange-to-Orange (O2O).
tags: [cache, cdn, cloudflare]
contributors: [jazzsequence]
showtoc: true
reviewed: "2026-11-02"
permalink: docs/guides/nextgen-gcdn/o2o
contenttype: [guide]
innav: [false]
categories: [cache, optimize]
cms: [drupal, wordpress]
audience: [development]
product: [cdn]
integration: [cloudflare]
---

If your domain's DNS is hosted in your own Cloudflare zone and proxied (orange-clouded), you can keep that zone in front of Pantheon's next-generation GCDN using Cloudflare's [Orange-to-Orange (O2O)](https://developers.cloudflare.com/cloudflare-for-platforms/cloudflare-for-saas/saas-customers/how-it-works/) configuration. This page walks through the migration from start to finish, including the records to add, the order to add them in, and the errors you may see along the way. To add a domain to a new site instead, see [Connect a Cloudflare-Proxied Domain to a New Site (O2O)](/guides/nextgen-gcdn/o2o-new-site).

To avoid downtime, upgrade before March 31, 2027. A Cloudflare proxy in front of Pantheon may need additional configuration, and sites that haven't been upgraded when Pantheon moves them automatically may be down for a period of time or see errors. See [Required Upgrade to the Next-generation GCDN](/guides/nextgen-gcdn/required-upgrade).

Because your DNS lives in Cloudflare, the dashboard's TXT-record verification flow doesn't apply. You start the upgrade, then get every record you need from Terminus and add them in your Cloudflare zone. Repeat the process for each domain.

## Before you begin

Be sure that you have:

- A site on Pantheon that is eligible for the next-generation GCDN. If the site uses [Advanced Global CDN (AGCDN)](/guides/agcdn), Pantheon coordinates the upgrade with you. If you're already working with Pantheon on your migration, continue with that process. If you haven't started, contact Pantheon Support or your Account Team before you begin a self-service upgrade.
- [Terminus](/terminus) and the [GCDN Terminus plugin](https://github.com/pantheon-systems/terminus-gcdn-plugin) installed on your local computer.
- Access to the Cloudflare account that hosts the zone, with permission to edit DNS records and SSL/TLS settings.
- The domain added to your Pantheon environment's **Domains** tab.

<Partial file="o2o-gcdn-verify-warning.md" />

<Partial file="o2o-zone-hold-release.md" />

## Start the migration

1. [Go to the Site Dashboard](/guides/account-mgmt/workspace-sites-teams/sites#site-dashboard).
1. Click the next-generation GCDN banner and confirm the migration, or run `terminus gcdn:upgrade <site>` from your terminal.

The upgrade migrates all environments. Your platform hostnames (`*.pantheonsite.io`) move to the new GCDN automatically, and a few minutes of downtime on those hostnames is normal.

Everything after the upgrade comes from Terminus. Don't change any DNS records yet. Your custom domain keeps serving from the old CDN until you point the traffic CNAME at the new edge.

<Partial file="o2o-records-and-cutover.md" />

## Verify the migration

Request the site and check the response headers:

```bash{promptUser: user}
curl -sI https://<hostname>
```

The response should no longer include Fastly headers such as `x-served-by: cache-...`, `x-cache`, or `x-timer`, and `via` should no longer mention `varnish`. The site should load without certificate warnings or redirect loops.

<Partial file="o2o-troubleshooting.md" />

## More resources

- [Next-generation GCDN Setup](/guides/nextgen-gcdn/setup)
- [Next-generation GCDN FAQs](/guides/nextgen-gcdn/faq)
- [Required Upgrade to the Next-generation GCDN](/guides/nextgen-gcdn/required-upgrade)
- [Cloudflare for SaaS: How It Works](https://developers.cloudflare.com/cloudflare-for-platforms/cloudflare-for-saas/saas-customers/how-it-works/)
- [Custom Domains](/guides/domains/custom-domains)
