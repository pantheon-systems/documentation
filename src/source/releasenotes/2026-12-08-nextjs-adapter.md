---
title: Turn the Pantheon Next.js adapter on or off for each environment
published_date: "2026-12-08"
published_at: "2026-12-08T19:00:00Z"
categories: [nextjs, new-feature, user-interface]
description: The Pantheon Next.js adapter configures Next.js 16.2 and later builds for Pantheon, with no package to install. Turn it on or off for each environment from the Site Dashboard.
---

The Pantheon Next.js adapter is now available. It configures your Next.js build to run on Pantheon, using the [Next.js Adapter API](https://nextjs.org/docs/app/api-reference/adapters). You don't need to install a package or change `next.config`.

When the adapter is On for an environment, Pantheon adds it to that environment's builds. The adapter:

* Builds [standalone output](/nextjs/standalone-output), so your application starts faster with only the files it needs at runtime.
* Connects your site to Pantheon's shared cache, so cached pages and data are shared by every container in the environment.
* Makes absolute URLs, such as `request.nextUrl.origin`, use your site's public hostname.
* Matches image optimization to the CPU available to your container.

## Who is affected

* **Sites created on or after December 1, 2026:** The adapter is On for every environment.
* **Sites created before December 1, 2026:** The adapter is Off. Nothing changes until you turn it on.
* **New environments:** A new Multidev, pull request, Test, or Live environment starts with the Dev environment's setting.

The adapter requires Next.js 16.2 or later. If your site uses an earlier version, keep the adapter Off until you upgrade.

## How to turn the adapter on or off

1. Go to the Site Dashboard and select an environment.
1. Click **Next.js adapter**, then select **On** or **Off**.
1. Start a new build by pushing a commit or deploy tag, or click **Redeploy** on the environment's **Builds** page. The setting takes effect on the next build.

We recommend turning the adapter on in a Multidev or Dev environment and testing your site before you turn it on for Test and Live. Because the adapter builds standalone output, review the [known differences in standalone mode](/nextjs/standalone-output#known-differences-in-standalone-mode) first.

For details, see [Pantheon Next.js Adapter](/nextjs/nextjs-adapter).

Should you have any questions or concerns, please reach out to our customer support team via chat or email us at the [Pantheon Helpdesk](https://pantheon.io/docs/guides/support/contact-support/).
