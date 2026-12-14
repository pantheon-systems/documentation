---
title: Next-generation Global CDN
subtitle: "Required Upgrade to the Next-generation GCDN"
navtitle: Required Upgrade
description: Pantheon is moving every site to the next-generation GCDN. Learn when remaining sites move, which setups can break, and how to upgrade before March 31, 2027.
tags: [cache, cdn, security]
contributors: [courtneyr-dev]
showtoc: true
reviewed: "2026-12-14"
permalink: docs/guides/nextgen-gcdn/required-upgrade
contenttype: [guide]
innav: [false]
categories: [cache, optimize]
cms: [drupal, wordpress]
audience: [development]
product: [cdn]
integration: [--]
---

## What's changing and why it helps you

Pantheon is retiring its legacy Global CDN and moving every site to Next-gen GCDN, built on Cloudflare's global network, to bring stronger security and edge capabilities to the platform. Every upgraded site gets:

- Standard, built-in [bot protection](https://pantheon.io/blog/democratizing-pantheon-global-cdn) that challenges suspicious traffic and lets legitimate crawlers through, on by default at no added cost.
- Edge Traffic Visibility and Workspace Performance Insights, so you can see how requests reach your sites.
- Markdown conversion for AI agents, enabled automatically, with no change for normal browser traffic.

[Advanced Edge](/guides/nextgen-gcdn/advanced-edge) (formerly AGCDN) customers also gain direct management of their entitled edge controls, such as Enterprise WAF settings, IP and geo blocking, rate limiting, and image optimization.

## When sites move

As early as April 2027, Pantheon will automatically move any remaining sites to Next-gen GCDN. We'll confirm the exact date at least 30 days in advance.

## What to do to avoid downtime

To avoid downtime or other issues, upgrade your sites by March 31, 2027.

## Why the automatic move can cause problems

Your website relies on Pantheon, and also on settings managed outside Pantheon, such as your domain's DNS records, security certificates, and any services in front of your site, like another CDN, a firewall, or monitoring tools. Pantheon can prepare its side of the move, but it can't see or change the settings your team manages elsewhere.

If those settings aren't updated before Pantheon automatically moves your site, visitors may not be able to reach it, may see security warnings, or connected tools may stop working. Because Pantheon moves all remaining sites at the same time, issues may take longer to resolve.

## How to avoid this

When your team upgrades before the automatic move, they can check each setting, test the site, and fix anything that needs attention before visitors are affected. Most sites upgrade in a few steps, starting from the banner on the Site Dashboard, and the [Next-gen GCDN upgrade guide](/guides/nextgen-gcdn/setup) walks you through each one. Pick a date that works for your team, test your integrations, then update DNS when you're ready.

**Advanced Edge (formerly AGCDN) customers:** Pantheon has opened a support ticket and sent an email to coordinate your upgrade. Reply on that ticket with your technical contact and preferred timing.

**Need help?** [Open a support ticket](/guides/support/contact-support/) from your Site Dashboard, or contact your Customer Success Manager.

## If you don't take action

If you don't upgrade or contact Support for help before March 31, 2027, your sites may be down for a period of time, or experience errors or loss of features.

## What happens on the move date

To avoid issues, upgrade your sites by following the [setup guide](/guides/nextgen-gcdn/setup), and updating your DNS before March 31, 2027. For any site that hasn't been upgraded, Pantheon will automatically move it to Next-gen GCDN on the move date, confirmed at least 30 days in advance.

On that date, Pantheon will switch the network addresses your sites point to from the legacy CDN to Next-gen GCDN. Once the move happens, sites can't be returned to the legacy CDN.

Pantheon will prepare what we can ahead of time, but a site only works on Next-gen GCDN once its hostname and security certificate are set up there. Some configurations can only be updated by you (see below).

## Why upgrade before March 31

When you upgrade on your own schedule, you choose the timing, test your site and integrations, and fix anything specific to your setup before visitors notice. You also get bot protection and the new edge visibility sooner.

The automatic move updates all remaining sites at the same time, which leaves less room to resolve individual issues quickly. That's when errors or service interruptions are most likely.

## Setups to address before the automatic move

These setups need your attention before the automatic move. Without action, they can lead to extended errors, service interruptions, or loss of features. If any apply to you, upgrade before March 31, 2027, or contact Support for help:

| If your site uses… | What could happen after the automatic move | What to do before March 31 | Additional guidance |
| --- | --- | --- | --- |
| Automated tools (monitors, webhooks, CI/CD, API clients) | Requests may be challenged by bot protection and fail | Upgrade and test, then add a [bot bypass token](/guides/nextgen-gcdn#bot-bypass-tokens) or [User-Agent bypass](/guides/nextgen-gcdn#user-agent-bypass). | |
| A CDN or proxy in front of Pantheon (customer-managed Cloudflare, Fastly, Akamai, CloudFront) | Site outage: your CDN's connection to Pantheon stops matching, and forwarded traffic may be rejected | If you proxy through your own Cloudflare account, migrate following the [Cloudflare-proxied domain (O2O) guide](/guides/nextgen-gcdn/o2o). If you use another CDN, migrate following the third-party CDN requirements in the [setup guide](/guides/nextgen-gcdn/setup) (please note that [Azure Front Door](/guides/nextgen-gcdn#azure-front-door-is-not-supported-in-front-of-the-next-generation-gcdn) is not supported). | These services are set up to fetch content from Pantheon's current addresses. After migration, Cloudflare answers those addresses instead of Fastly and may block or reject traffic forwarded from another CDN in front of Pantheon, causing errors for visitors. |
| A custom SSL certificate | Visitors see security errors until a new certificate is in place | Upload a new certificate in Terminus or ask Support, and follow the [setup guide](/guides/nextgen-gcdn/setup). | Existing custom certificates cannot be transferred to the Next-gen GCDN, so customers need a new certificate signed from a Pantheon-generated CSR. If you have the custom certificate add-on, generate the CSR and upload the signed certificate in [Terminus](/guides/nextgen-gcdn/custom-certificates), or work with Pantheon Support to generate the CSR and upload it once their CA signs it. Until the new certificate is in place, visitors will see security errors. |
| Custom domains that use a CNAME to a Pantheon platform hostname (for example, `live-SITENAME.pantheonsite.io`) | The domain can break when the hostname moves, causing downtime | Replace the `*.pantheonsite.io` CNAME with the A/AAAA records before following the [setup guide](/guides/nextgen-gcdn/setup). See [Custom Domains](/guides/domains/custom-domains) for details. | |
| DNS pointing directly at Fastly | Your site stops working when the legacy CDN is retired | [Upgrade](/guides/nextgen-gcdn/setup) so your DNS points to Next-gen GCDN | If your site has a Fastly CNAME, or a Fastly address that is not one of Pantheon's, it will not be moved by Pantheon's move, but it will stop working when Pantheon decommissions its Fastly service. |
| Firewalls, WAFs, or geo-blocking on `/.well-known/` | A certificate can't be issued, so the site won't load over HTTPS | [Upgrade](/guides/nextgen-gcdn/setup) so certificate validation can use DNS. | In migration, a firewall, WAF, or geo-blocking rule that blocks `/.well-known/` from any region stops a certificate from being issued, so the site will not load over HTTPS. If you have these rules, upgrade so certificate validation can use DNS instead. |
| CAA records that don't allow Let's Encrypt | A certificate can't be issued, so the site won't load over HTTPS | Update CAA records to allow Let's Encrypt without restrictions, or your own CA, and follow the [setup guide](/guides/nextgen-gcdn/setup). | If a domain's CAA record blocks Let's Encrypt (or restricts it to a specific account or validation method), a managed certificate cannot be issued and the site will not load over HTTPS. |
| Certificate pinning (sites, apps, or API clients) | Connections fail, because Next-gen GCDN serves a new certificate | Remove the pin. Start early if a mobile app update needs app store review. Then follow the [setup guide](/guides/nextgen-gcdn/setup). | Sites with mobile apps, API clients, or integrations that trust only one specific certificate will fail to connect when the site moves to Next-gen GCDN, because it serves a new certificate. Remove the pin before migrating. |
| Advanced Edge (formerly AGCDN) | Your advanced edge features stop working, and the site may see an interruption. | Reply on your support ticket to schedule your upgrade. | Sites that are not migrated lose their advanced edge features and may experience a service interruption. Pantheon Professional Services coordinates [AGCDN migrations](/guides/nextgen-gcdn/faq#i-use-agcdn-what-should-i-do) and has opened a support ticket and sent an email to each. Upgrade to keep your supported configuration and get faster, self-service management of [Advanced Edge features](/guides/nextgen-gcdn/advanced-edge). |

This list is not exhaustive. Pantheon can't see every way your site depends on its current setup. Upgrading early lets you find and fix issues before your visitors do.

## What you need to do

To avoid downtime, upgrade to Next-gen GCDN by March 31, 2027.

- [Next-gen GCDN upgrade guide](/guides/nextgen-gcdn/setup): step-by-step upgrade details, including third-party CDNs in front of Pantheon
- [Advanced Edge](/guides/nextgen-gcdn/advanced-edge) (formerly AGCDN): reply on your Pantheon support ticket or contact your account representative
- Request help: [Open a support ticket](/guides/support/contact-support/) from your Site Dashboard or contact your Customer Success Manager
