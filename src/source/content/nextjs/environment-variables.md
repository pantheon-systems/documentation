---
title: How to set environment variables for Next.js
description: Use Pantheon's Secrets Manager to set environment variables for all environments or specific environments of a Next.js site.
reviewed: "2025-12-10"
contenttype: [doc]
innav: [true]
audience: [development]
product: [--]
integration: [--]
permalink: docs/nextjs/environment-variables

---

Many Next.js sites rely on environment variables to provide API keys, and other configuration values critical to the operation of the site.

For instance, a Next.js site that connects reads data out of a content management system might rely on a secret on an environment variable to set the URL where the CMS lives.
In local development, that variable would likely be set in a `.env.local` file as

```
NEXT_PUBLIC_CMS_BASE_URL=http://example.com
```

When the site is deployed to Pantheon, these environment variables need to be set in a way that the Next.js application can read in both the [build and runtime phases](/nextjs/architecture).

## Setting site-wide environment variables on Pantheon

Pantheon provides a way to set environment variables using [Secrets Manager](/guides/secrets) that can be read by applications running on Pantheon.

Secrets Manager commands are built into [Terminus](/terminus) as of [4.2.0](/release-notes/2026/04/terminus-4-2-0). No additional plugins are required.

```bash{promptUser: user}
terminus secret:site:set <site_name> NEXT_PUBLIC_CMS_BASE_URL "http://example.com" --type=env --scope=web
```

For some variables for some sites, you may need a different value for the Live environment than for all other environments.

## Setting Environment-specific overrides

To set a different value for a given environment, specify the environment after the site name.

```bash{promptUser: user}
terminus secret:site:set <site_name>.live  MY_VARIABLE my-variable-value-for-live-environment --type=env --scope=web
```

## Reading environment variables in Next.js

In your Next.js application code, read environment variables using `process.env.VARIABLE_NAME`. Only secrets set with `--type=env` are available this way: a secret of another type, such as `runtime`, never reaches `process.env`, during the build or at runtime.

Newly set or updated variables take effect:

- **At build time:** starting with your next build. Next.js inlines `NEXT_PUBLIC_` variables into the JavaScript bundle during the build, so a change to one of them needs a new build.
- **At runtime:** in each new container instance that starts after the change, for code that reads `process.env` while handling a request. Instances already running keep the previous value until they are replaced, and pages prerendered during the build keep the build-time value. To apply a change everywhere right away, run a new build.

To learn more about using Secrets Manager to set environment variables, see [Managing Environment Variables with Secrets Manager](/guides/secrets).
