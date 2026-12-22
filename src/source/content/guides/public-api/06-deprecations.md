---
title: Pantheon Public API v1
subtitle: Deprecated endpoints
description: Learn how the Pantheon Public API signals that an endpoint is deprecated, and how to find its replacement.
reviewed: "2026-12-22"
contenttype: [doc]
innav: [true]
permalink: docs/guides/public-api/deprecations
---

Sometimes an endpoint in the [Pantheon Public API v1](https://api.pantheon.io/docs) is replaced by a better one. When that happens, the old endpoint keeps working so your integrations don't break, and the API tells you that it's deprecated and what replaces it.

## How the API marks a deprecated endpoint

Every response from a deprecated endpoint, including error responses, includes these HTTP headers:

| Header | What it tells you |
|---|---|
| `Deprecation` | When the endpoint was deprecated, as a Unix timestamp in seconds with an `@` prefix, such as `@1796955070` (December 11, 2026). |
| `Link` | Where to find the replacement. The link with `rel="successor-version"` points to the endpoint to use instead. |

The headers follow [RFC 9745](https://www.rfc-editor.org/rfc/rfc9745.html). For example:

```http
Deprecation: @1796955070
Link: </v1/secrets/MY_SECRET?siteId=<site_uuid>>; rel="successor-version"
```

The deprecated endpoint is also marked as deprecated in the [API reference](https://api.pantheon.io/docs), which describes its replacement.

<Alert title="Note" type="info">

The `Deprecation` header gives the date an endpoint was deprecated, which is not the date it stops working. These headers don't announce a removal date.

</Alert>

## What to do when you see these headers

1. Check the `Link` header with `rel="successor-version"` to find the replacement endpoint.
1. Update your integration to call the replacement.
1. Search your scripts and logs for responses that include a `Deprecation` header to find other calls that need updating.

## Currently deprecated endpoints

| Deprecated endpoint | Use instead |
|---|---|
| `DELETE /sites/{siteId}/secrets/{name}` | `DELETE /secrets/{name}`, with `siteId` as a query parameter. |
