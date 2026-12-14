---
title: Next-generation Global CDN
subtitle: "Forced Migration to the Next-generation GCDN"
navtitle: Forced Migration
description: Learn when Pantheon moves remaining sites to the next-generation GCDN, which setups can break, and how to upgrade before March 31, 2027.
tags: [cache, cdn, security]
contributors: [courtneyr-dev]
showtoc: true
reviewed: "2026-12-14"
permalink: docs/guides/nextgen-gcdn/forced-migration
contenttype: [guide]
innav: [false]
categories: [cache, optimize]
cms: [drupal, wordpress]
audience: [development]
product: [cdn]
integration: [--]
---

## What is the forced migration?

Pantheon is retiring its legacy Global CDN and moving every site to the [next-generation GCDN](/guides/nextgen-gcdn), built on Cloudflare's global network. Upgrade your sites by March 31, 2027. Pantheon automatically moves any site that hasn't upgraded, as early as April 2027, and confirms the exact date at least 60 days in advance.

Every upgraded site gets:

* Standard, built-in [bot protection](/guides/nextgen-gcdn#bot-protection) that challenges suspicious traffic and lets legitimate crawlers through, on by default at no added cost.
* [Edge Traffic Visibility](/release-notes/2026/10/edge-logs) for edge-level request activity.
* [Workspace Performance Insights](/release-notes/2026/10/workspace-performance-insights) for error rates and caching health across your workspace.
* Markdown conversion for AI agents, enabled automatically, with no change for normal browser traffic.

[Advanced Edge](/guides/nextgen-gcdn/advanced-edge) (formerly AGCDN) customers also gain direct management of their entitled edge controls, such as Enterprise WAF settings, IP blocking, geo blocking, rate limiting, and image optimization.

### How the automatic move works

* **What changes**: On the move date, Pantheon switches the network addresses your sites point to from the legacy CDN to the next-generation GCDN. You don't change your DNS for the move itself.
* **What stays your job**: A site only works on the next-generation GCDN once its hostname and security certificate are set up there. Pantheon prepares what it can, but it can't see or change settings managed outside Pantheon, such as DNS records, certificates, and any service in front of your site.
* **No way back**: After the move, a site can't be returned to the legacy CDN.
* **Why it helps to upgrade first**: Pantheon moves all remaining sites at the same time, so issues can take longer to resolve than when you upgrade on your own schedule.

If you don't upgrade or contact Support before March 31, 2027, visitors may not be able to reach your site, may see security warnings, or connected tools may stop working.

## Upgrade before the automatic move

Upgrade on your own schedule so you can test your integrations and fix anything specific to your setup before visitors notice.

### Where to find it

Site Dashboard: the next-generation GCDN banner (1) on your site's **Environments** page. The [setup guide](/guides/nextgen-gcdn/setup) walks through every step.

![The Site Dashboard Code tab with the upgrade banner (1) above the environment tabs](../../../images/guides/gcdn-upgrade-banner.png)

### How to upgrade

1. Review the [setups to address](#setups-to-address-before-the-automatic-move) and fix any that apply to you.
1. Click the banner and follow the guided steps in the [setup guide](/guides/nextgen-gcdn/setup).
1. Test your site and integrations.
1. Update your DNS records when you're ready.

## Setups to address before the automatic move

If any of these apply to you, upgrade before March 31, 2027, or contact Support. This list isn't exhaustive. Upgrading early lets you find and fix issues before your visitors do.

### Automated tools and integrations

Uptime monitors, webhooks, CI/CD jobs, and API clients that bot protection doesn't recognize can be challenged or blocked. Test them first and set up a [bot bypass token](/guides/nextgen-gcdn#bot-bypass-tokens) or a [User-Agent bypass](/guides/nextgen-gcdn#user-agent-bypass).

### Third-party CDN or proxy

A customer-managed Fastly, Akamai, CloudFront, or Cloudflare account in front of Pantheon can fail after the move. Follow the [setup guide](/guides/nextgen-gcdn/setup), or the [Cloudflare-proxied domain guide](/guides/nextgen-gcdn/o2o) if you use your own Cloudflare account. [Azure Front Door isn't supported](/guides/nextgen-gcdn#azure-front-door-is-not-supported-in-front-of-the-next-generation-gcdn).

### Custom certificates

Existing custom certificates can't be reused on the next-generation GCDN, because Pantheon holds the key for the new one, and visitors see security errors until it's in place. If your organization has the custom certificate add-on, [generate a CSR and upload the signed certificate with Terminus](/guides/nextgen-gcdn/custom-certificates). Otherwise, [open a support ticket](/guides/support/contact-support/) and Professional Services coordinates the migration.

### Platform hostname CNAMEs

A custom domain with a CNAME to a `*.pantheonsite.io` hostname breaks after the move. Use A/AAAA records instead. See [Custom Domains](/guides/domains/custom-domains).

### Domains pointing directly at Fastly

These sites aren't moved, but they stop working when Pantheon decommissions its Fastly service. Upgrade so DNS points to the next-generation GCDN.

### Blocked `/.well-known/` path

A firewall, WAF, or geo-blocking rule that blocks this path stops certificate issuance, so the site doesn't load over HTTPS. Upgrade so validation can use DNS.

### CAA records

A CAA record that blocks Let's Encrypt prevents certificate issuance. Update it to allow Let's Encrypt before you upgrade.

### Certificate pinning

Mobile apps and clients that trust one specific certificate fail to connect, because the next-generation GCDN serves a new one. Remove the pin first, and start early if an app update needs app store review.

### Advanced Edge (formerly AGCDN)

Pantheon Professional Services coordinates [AGCDN migrations](/guides/nextgen-gcdn/faq#i-use-agcdn-what-should-i-do). Don't start a self-service upgrade, because Pantheon uploads your AGCDN configuration first. Pantheon Support contacts you by December 15, 2026 with a support ticket and an email; reply there with your technical contact and preferred timing.

## Get help

* [Open a support ticket](/guides/support/contact-support/) from your Site Dashboard.
* Contact your Customer Success Manager.
* Advanced Edge customers: reply on your Pantheon support ticket or contact your account representative.
