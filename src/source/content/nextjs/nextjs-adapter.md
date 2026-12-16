---
title: Pantheon Next.js Adapter
description: Turn the Pantheon Next.js adapter on or off for each environment, and learn how it changes your Next.js build on Pantheon.
reviewed: "2026-12-07"
contenttype: [doc]
innav: [true]
audience: [development]
product: [--]
integration: [--]
permalink: docs/nextjs/nextjs-adapter
---

The Pantheon Next.js adapter configures your Next.js build to run on Pantheon. It uses the [Next.js Adapter API](https://nextjs.org/docs/app/api-reference/adapters), so you don't need to install a package or change `next.config`. When the adapter is On for an environment, Pantheon adds it to that environment's build. Your repository, lock file, and dependencies are not changed.

You can turn the adapter on or off for each environment from the Site Dashboard.

## Requirements

The adapter requires Next.js 16.2 or later.

<Alert title="Keep the adapter Off for earlier Next.js versions" type="danger">

Builds of Next.js versions earlier than 16.2 can fail when the adapter is On. If your site uses an earlier version, keep the adapter Off until you [upgrade to Next.js 16](/nextjs/nextjs-15-EOL).

</Alert>

## What the adapter changes

The adapter only changes builds that run on Pantheon. It does not affect `next dev`, or builds you run on your own machine.

When the adapter is On, it does the following during the build:

* **Builds standalone output.** The adapter sets `output: 'standalone'` and copies `.next/static` and `public/` into the standalone output. Your application starts with the standalone server, even if `next.config` doesn't set `output: 'standalone'`. Review the [known differences in standalone mode](/nextjs/standalone-output#known-differences-in-standalone-mode) before you turn the adapter on.
* **Connects your site to Pantheon's shared cache.** The adapter configures Pantheon's cache handlers, so incremental static regeneration (ISR), route, `fetch`, and `'use cache'` data are shared by every container in the environment. You don't need to install the [Pantheon cache handler](https://github.com/pantheon-systems/nextjs-cache-handler) yourself. If `next.config` sets its own `cacheHandler`, the adapter leaves your cache configuration unchanged.
* **Uses your site's public hostname.** The adapter configures Next.js to trust the `Host` header, so `request.nextUrl.origin` and other absolute URLs use your site's public hostname instead of the container's internal address. To keep the Next.js default, set `experimental.trustHostHeader` to `false` in `next.config`.
* **Matches image optimization to your container.** The adapter sets the number of images Next.js processes at once to match the CPU available to your container.

Pantheon runs all of your application code in Node.js. If your application uses the Edge runtime, it still builds and runs in Node.js, and the build log shows a warning that suggests moving to the Node.js runtime.

## Default settings

* **New sites:** The adapter is On for every environment.
* **Existing sites:** The adapter is Off for every environment until you turn it on.
* **New environments:** A new environment starts with the Dev environment's setting. This includes Multidev environments, pull request environments, and the Test and Live environments when they are first deployed. Later changes to Dev don't change existing environments.

## Turn the adapter on or off

1. Go to the Site Dashboard and select the environment you want to change.
1. Click **Next.js adapter**.
1. Under **Adapter state**, select **On** or **Off**.
1. Start a new build. The setting takes effect on the environment's next build. Until then, the current deployment keeps running unchanged.
   * For Dev and Multidev environments, push a commit, or click **Redeploy** on the environment's **Builds** page.
   * For Test and Live, push a new deploy tag, or click **Redeploy** on the environment's **Builds** page.

Users with the Developer role can change the setting on Dev and Multidev environments only.

We recommend turning the adapter on in a Multidev or Dev environment first. Test your site there before you turn it on for Test and Live.

## Confirm the adapter is in use

Open the environment's build log after the build completes. When the adapter is On, the build log includes messages from the adapter, such as `injected Pantheon cache handlers`, or `user cache handler detected; leaving cache config as-is` if your site sets its own cache handler.

Because the adapter builds standalone output, your runtime logs also show `Found Next.js standalone server at ...` when the application starts.

## Troubleshooting

If a build fails or your site doesn't work as expected after you turn the adapter on:

1. Turn the adapter Off for the environment and start a new build. Alternatively, use **Rollback** on the **Builds** page to redeploy an earlier build as it was built, without rebuilding.
1. Confirm your site uses Next.js 16.2 or later.
1. Review the [known differences in standalone mode](/nextjs/standalone-output#known-differences-in-standalone-mode). Most issues come from a `start` script that no longer runs, or from files that are read at runtime but aren't included in standalone output.

Should you have any questions, reach out to our customer support team via chat or email us at the [Pantheon Helpdesk](/guides/support/contact-support/).

## More resources

* [Next.js Build and Runtime Architecture on Pantheon](/nextjs/architecture)
* [Next.js Standalone Output on Pantheon](/nextjs/standalone-output)
* [Next.js Adapter API](https://nextjs.org/docs/app/api-reference/adapters)
