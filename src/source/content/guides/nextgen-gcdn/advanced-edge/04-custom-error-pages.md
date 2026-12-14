---
title: Next-generation Global CDN
subtitle: "Custom Error Pages"
navtitle: Custom Error Pages
description: Replace the error page visitors see with your own HTML page for specific HTTP status codes.
tags: [cache, cdn]
contributors: [conorbauer]
showtoc: true
reviewed: "2026-12-14"
permalink: docs/guides/nextgen-gcdn/advanced-edge/custom-error-pages
contenttype: [guide]
innav: [false]
categories: [cache, optimize]
cms: [drupal, wordpress]
audience: [development]
product: [cdn]
integration: [--]
---

Replace the error page visitors see with your own HTML page for specific HTTP status codes. Custom error pages apply to every site and environment in your workspace.

## Where to find it

In the Dashboard, go to Edge > Custom Error Pages. Only workspace Admins can view, add, change or delete pages, or turn the feature on and off.

## Add a page

1. Click **Add custom error page**.
2. Choose the **Status code**.
3. Paste the page's HTML into the **HTML** field. Inline CSS is supported.
4. Click **Publish page**.
5. Turn on **custom error pages** with the toggle at the top of the page. Visitors do not see your pages until it is on.

## Supported status codes

`401`, `403`, `404`, `429`, `500`, `502` and `503`. You can have one page for each status code.

## When visitors see the page

Your page replaces the error response when all of these are true:

- The request is a browser page request (its `Accept` header includes `text/html`).
- The request is not a `HEAD` request.
- The response has a status code that you have a page for.

This includes errors from your site, such as your CMS's own 404 page, requests refused by IP, ASN or Geo Blocking (403), and rate-limited requests (429). Images, API calls and other requests that do not ask for HTML get the original error response. Errors that Cloudflare generates before a request reaches Pantheon's edge rules are not replaced.

## What the visitor receives

- The original status code, with your HTML as the body, served as `text/html; charset=utf-8`.
- Browsers never cache the page.
- Headers from your site's original response are removed, except `WWW-Authenticate`, `Retry-After`, `X-Robots-Tag` and `Set-Cookie`.
- If you have no page for a status code, visitors get your site's original error response.

## Change, delete and turn off

- To change a page, open it, edit the HTML and click **Save changes**. You cannot change a page's status code. Delete the page and add a new one.
- When you delete a page, visitors get your site's original error response again.
- When you turn the feature off, your pages stay saved. Turn it on again to restore them.
- Changes usually reach visitors within about 5 minutes. You do not need to clear the cache.

## Limits

- 1.5 MB per page.
- Each page is one HTML document. You cannot upload images, stylesheets or fonts. Host them elsewhere and use absolute URLs, because the page can appear at any URL on your site.
- There is no version history or rollback. The Changelog tab records when a page was added or deleted, not its content.
- A page cannot be limited to one site or hostname.

## Check that it works

```none
curl -s -o /dev/null -D - -H "Accept: text/html" -H "Pantheon-Debug: 1" https://www.example.com/this-page-does-not-exist
```

The `X-Worker` response header includes an `ErrorPage` entry that shows whether your custom page was used.

## Moving from AGCDN

On AGCDN, Pantheon wrote custom error pages for you as VCL. On Advanced Edge you manage them in the Dashboard. Check that each page now appears for the status codes you need.

## More resources

- [Advanced Edge](/guides/nextgen-gcdn/advanced-edge)
- [Advanced Global CDN](/guides/agcdn)
