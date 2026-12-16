---
title: Next-generation Global CDN
subtitle: Frequently Asked Questions
navtitle: FAQs
description: Get answers to your Next-generation Global CDN questions.
tags: [cache, cdn, security]
contributors: [conorbauer, jazzsequence]
showtoc: true
reviewed: "2026-12-15"
permalink: docs/guides/nextgen-gcdn/faq
contenttype: [guide]
innav: [false]
categories: [cache, optimize]
cms: [drupal, wordpress]
audience: [development]
product: [cdn]
integration: [--]
---

## Next Generation GCDN (Cloudflare-based)

This section provides answers to frequently asked questions about our Next Generation GCDN powered by Cloudflare.

### Is there a deadline to upgrade?

Yes. Pantheon is retiring the legacy Global CDN and moving every site to the next-generation GCDN. Upgrade your sites by March 31, 2027.

As early as April 2027, Pantheon will automatically move any remaining sites. We'll confirm the exact date at least 30 days in advance. Once a site moves, it can't return to the legacy CDN.

The automatic move switches the Pantheon IP addresses your DNS points to, but it can't change settings your team manages outside Pantheon, such as DNS records that point somewhere else, custom certificates, or a CDN or proxy in front of your site. If those settings aren't ready, your site may see errors or downtime after the move. Upgrading on your own schedule lets you test and fix issues before visitors notice. See [Required Upgrade to the Next-generation GCDN](/guides/nextgen-gcdn/required-upgrade) for the setups to check before the automatic move.

[Advanced Edge](/guides/nextgen-gcdn/advanced-edge) (formerly AGCDN) sites have the same March 31, 2027 deadline. See [I use AGCDN. What should I do?](#i-use-agcdn-what-should-i-do).

### What happens if I don't change my DNS?

If your domain's A and AAAA records use the IP addresses Pantheon gave you (for example, `23.185.0.X` and `2620:12a:8000::X`), your traffic reaches the next-generation GCDN after the automatic move without a DNS change on your side. Those addresses belong to Pantheon, and on the move date Pantheon switches them from the legacy CDN to the next-generation GCDN.

That doesn't mean your site keeps working without interruption. A domain only works on the next-generation GCDN once its certificate and settings are in place there. Because every remaining site moves at the same time, Pantheon can't predict how long that takes for any one site. Your site may be down, or visitors may see security errors, for an unknown period after the move.

To avoid this, upgrade before March 31, 2027. When you upgrade yourself, the certificate is issued before you update DNS, so you can test your site and switch over without downtime.

The automatic move can't help if your DNS points anywhere other than Pantheon's IP addresses, for example:

- A CNAME to a Pantheon platform hostname, such as `live-SITENAME.pantheonsite.io`
- A Fastly CNAME, or a Fastly address that isn't one of Pantheon's
- Another CDN or proxy in front of Pantheon

These setups need your action before March 31, 2027. See [Required Upgrade to the Next-generation GCDN](/guides/nextgen-gcdn/required-upgrade) for each one.

### How do I know if my site is eligible?

Eligible sites will see a next-generation GCDN banner on the site dashboard. [Advanced Edge](/guides/nextgen-gcdn/advanced-edge) (formerly AGCDN) sites won't show the upgrade button until you've spoken with Pantheon. See [I use AGCDN. What should I do?](#i-use-agcdn-what-should-i-do). If you aren't sure about your eligibility, please reach out to Pantheon Support.

### How do I upgrade to the next-generation GCDN?

Start the upgrade from the site dashboard or with the [GCDN Terminus plugin](https://github.com/pantheon-systems/terminus-gcdn-plugin), then update your DNS records. See [Upgrade to next-generation GCDN](/guides/nextgen-gcdn/setup) for the full steps. If your site uses AGCDN, Pantheon coordinates the upgrade with you instead. See [I use AGCDN. What should I do?](#i-use-agcdn-what-should-i-do).

### Are new sites created on the next-generation GCDN by default?

Yes, as of September 10, 2026. New sites created on Pantheon are provisioned on the next-generation GCDN by default. Sites created before this date stay on the legacy CDN until you [upgrade](/guides/nextgen-gcdn/setup) them or Pantheon [moves them automatically](/guides/nextgen-gcdn/required-upgrade).

If your workspace uses AGCDN and hasn't moved to [Advanced Edge](/guides/nextgen-gcdn/advanced-edge) yet, new sites in that workspace may still be created on the legacy CDN so they can use your AGCDN configuration. These sites also need to move by March 31, 2027, so include them when you plan your migration with Pantheon. If you have questions, [contact Pantheon Support](/guides/support/contact-support/).

### I have a Custom Certificate. Can I migrate?

Yes. Existing custom certificates can't be transferred to the next-generation GCDN, so you need a new certificate signed from a Pantheon-generated certificate signing request (CSR). You can choose how to do this:

- **Work with Pantheon Professional Services:** [Open a support ticket](/guides/support/contact-support/), and Professional Services will generate the CSR, upload the certificate once your certificate authority signs it, and coordinate the upgrade with you. If you're not sure which option fits, start here.
- **Do it yourself with Terminus:** If your organization has the custom certificate add-on, use version 1.0.0 or later of the [GCDN Terminus plugin](https://github.com/pantheon-systems/terminus-gcdn-plugin):
  1. Start the upgrade, but don't update DNS yet.
  1. Generate a CSR for every hostname the certificate should cover: `terminus gcdn:cert:csr <site>.live example.com www.example.com --file=example.com.csr`
  1. Give the CSR to your certificate authority to sign.
  1. Upload the signed certificate and its chain: `terminus gcdn:cert:upload <site>.live example.com.crt --chain=example.com.chain.crt`
  1. Confirm the certificate with `terminus gcdn:cert:list <site>.live`, then update DNS.

  See [Custom Certificates](/guides/nextgen-gcdn/custom-certificates) for the full steps, including wildcard certificates and plugin updates.

Put the new certificate in place before March 31, 2027. Otherwise, visitors see security errors after the [automatic move](/guides/nextgen-gcdn/required-upgrade).

### I use AGCDN. What should I do?

AGCDN is now [Advanced Edge](/guides/nextgen-gcdn/advanced-edge), and it's generally available on the next-generation GCDN. Complete your migration by March 31, 2027. Sites that haven't migrated by then are [moved automatically](/guides/nextgen-gcdn/required-upgrade) as early as April 2027, lose their advanced edge features, and may see errors or service interruptions.

Pantheon Professional Services coordinates the migration for AGCDN sites, so don't start a self-service upgrade on your own. The upgrade button doesn't appear on the site dashboard until you've spoken with Pantheon, and you shouldn't run `terminus gcdn:upgrade` either, because Pantheon needs to migrate your AGCDN configuration first. Professional Services reviews your current configuration, migrates your supported rules, gives you the migrated configuration to review, and schedules the DNS cutover with you.

Pantheon has opened a support ticket and sent an email to each AGCDN customer. Reply on that ticket with your technical contact and preferred timing. If you haven't been contacted, [contact Pantheon Support](/guides/support/contact-support/) or your Account Team. If you're already working with Pantheon on your migration, keep going.

If you already ran the upgrade yourself on an AGCDN site, from the dashboard or with Terminus, do not change your DNS records. [Contact Pantheon Support](/guides/support/contact-support/) for next steps.

### What changes when I migrate?

Your site's CDN infrastructure is upgraded to the next-generation GCDN. You get bot protection automatically. Caching behavior remains the same, including Pantheon Advanced Page Cache support. You will need to update your DNS records.

### Do I need to change my application code?

No. The migration is transparent to your Drupal or WordPress application. No code changes are required.

### Will my site have downtime during migration?

Not when you upgrade yourself and follow the [setup guide](/guides/nextgen-gcdn/setup). The process is designed to avoid downtime. During DNS propagation, traffic may temporarily alternate between the old and new CDN, but your site remains accessible throughout.

Sites that Pantheon moves automatically after March 31, 2027 can see errors or downtime if settings outside Pantheon aren't ready. See [Required Upgrade to the Next-generation GCDN](/guides/nextgen-gcdn/required-upgrade).

### Does the Pantheon Advanced Page Cache module/plugin still work?

Yes. The Drupal module and WordPress plugin for Pantheon Advanced Page Cache work the same way on the new infrastructure. Surrogate-key-based cache clearing is fully supported.

### What is Content Converter?

Content Converter (Markdown for Agents) is a feature enabled on all next-generation GCDN zones. When a request includes the `Accept: text/markdown` header, the CDN converts HTML responses to Markdown in real time. This makes your site's content easier for LLMs and AI agents to consume. Standard browser traffic is not affected.

### My automated integration stopped working after migration. What do I do?

Check whether the service is receiving a managed challenge from bot protection (look for 403 responses or HTML challenge pages in its error logs). If so, generate a bot bypass token for your site with `terminus gcdn:bot-bypass <site>` and configure the service to send it in the `x-pantheon-bot-bypass` request header — see [Bot Bypass Tokens](/guides/nextgen-gcdn#bot-bypass-tokens) for setup steps. If the token doesn't cover your situation, contact Pantheon support to request an exception.

### I have Cloudflare in front of my site. Is that supported?

Yes. The new Pantheon GCDN supports Orange-to-Orange (O2O) configurations, allowing you to keep your own Cloudflare zone in front of Pantheon. O2O setup requires the [GCDN Terminus plugin](https://github.com/pantheon-systems/terminus-gcdn-plugin) and a specific DNS record sequence in your Cloudflare zone — see [Migrate a Cloudflare-Proxied Domain (O2O)](/guides/nextgen-gcdn/o2o) for the full steps.

For more information on how O2O works, refer to the [SaaS customer documentation](https://developers.cloudflare.com/cloudflare-for-platforms/cloudflare-for-saas/saas-customers/how-it-works/).

### I use a platform vanity domain. Can I migrate?

Yes. Organization-owned [vanity hostnames](/guides/domains/vanity-domains) (e.g., `live-mysite.example-agency.com`) are fully supported. Migration for these sites is owned by our Professional Services team and coordinated through support — [open a support ticket](/guides/support/contact-support/) to get started.

### How are SSL/TLS certificates issued?

Cloudflare issues and renews a certificate for each custom domain once it has validated the domain. Domain ownership is a separate TXT record (`_cf-custom-hostname`), required once with every method. For the certificate:

- **DCV delegation CNAME (recommended):** `terminus gcdn:dns` from the [GCDN Terminus plugin](https://github.com/pantheon-systems/terminus-gcdn-plugin) shows an `_acme-challenge` CNAME. Add it once and keep it: Cloudflare uses it to issue the certificate before you update DNS, and to renew it.
- **TXT record:** the dashboard currently shows a TXT record for the certificate, and `terminus gcdn:verify <site>.live <domain> --cert-txt` shows it too. Its value can change with each verification attempt, so check the current value before you add or update the record. At renewal, Cloudflare attempts to fall back to HTTP validation, but we recommend keeping the DCV delegation CNAME in place so renewals don't depend on that fallback.
- **HTTP-01:** run `terminus gcdn:verify <site>.live <domain> --method=http`. The certificate is issued over HTTP once DNS points to Pantheon, so it can't be issued in advance and there may be brief downtime during cutover. It's likely to fail while the domain is proxied through Cloudflare. If HTTP-01 is your best option, disable proxying (DNS only) while the challenge completes.

### My domain hasn't verified yet. What can I do?

The platform re-checks DNS on an automatic backoff schedule: seconds apart at first, then a few minutes apart, then up to an hour apart. If your records have just propagated, or you stepped away and the next scheduled check is up to an hour out, run `terminus gcdn:verify <site>.live <domain>`, or open the domain on the **Domains** page and use **Force Recheck** in the troubleshooting message. See [Re-running Domain Verification](/guides/nextgen-gcdn/setup) in Setup for details and pre-flight tips.

### How do I report issues or give feedback?

Join the Pantheon Community Slack to share feedback, report issues, or ask questions. You can also contact Pantheon support through the normal channels.
