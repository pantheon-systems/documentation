---
title: Pantheon Search
subtitle: Setup and Configure ElasticPress
description: Instructions for setting up and configuring the ElasticPress plugin on your Pantheon WordPress site.
contenttype: [guide]
innav: [true]
categories: [search]
cms: [wordpress, drupal]
audience: [development]
product: [search]
integration: [--]
tags: [solr, elasticsearch, search]
contributors: [jazzsequence, carolynshannon]
showtoc: true
permalink: docs/guides/pantheon-search/elasticsearch/setup-config
editpath: search/02-setup-config.md
reviewed: "2026-11-25"
---

Getting Elasticsearch running on your Pantheon WordPress site involves activating the service on the platform and then installing and configuring the ElasticPress plugin within WordPress.

### Prerequisites

Before you begin, confirm the following:

- Your site is on a **Performance** or **Elite** plan.
- You are running a **WordPress** site. Elasticsearch is not available for Drupal sites at this time.
- You have administrator access to both the Pantheon Dashboard and your WordPress admin.

### Step 1: Activate Elasticsearch on Pantheon

You can activate Elasticsearch through the Pantheon Dashboard or via Terminus.

<TabList>

<Tab title="Dashboard" id="dashboard" active={true}>

**Via the Dashboard:**

1. Navigate to your site's Dashboard.
2. Go to the **Add Ons** page.
3. Locate **Elasticsearch** and click **Activate**.

Elasticsearch will be provisioned for all environments on your site. Each environment receives its own dedicated endpoint.

![enable elasticsearch](../../../images/guides/enable-elasticsearch.png)

</Tab>

<Tab title="Terminus" id="terminus">

**Via Terminus:**

```bash
terminus search:enable <site>
```

</Tab>

</TabList>

<Alert type="info" title="Note">

Activating Elasticsearch may take up to a minute to complete.

</Alert>

### Step 2: Install the ElasticPress Plugin

Install the [ElasticPress](https://wordpress.org/plugins/elasticpress/) plugin from the WordPress.org plugin repository. You can install it from your WordPress admin dashboard or via WP-CLI:

```bash
terminus wp <site>.<env> -- plugin install elasticpress --activate
```

### Step 3: Activate ElasticPress in WordPress

1. In your WordPress admin, navigate to **ElasticPress > Settings**.
2. Verify that the host connection is established. The ElasticPress.io Host URL, Subscription ID and Subscription Token fields should be pre-populated.
3. Run your first **index sync** from the ElasticPress dashboard. This sends your WordPress content to Elasticsearch so it can be searched.

### Step 4: Enable ElasticPress Features

ElasticPress offers several features you can enable based on your needs:

- **Search**: Enhanced search with fuzzy matching, so visitors find results even with typos.
- **Instant Results**: A search experience that bypasses WordPress and routes queries through a dedicated API, delivering results significantly faster than standard WordPress search.
- **Autosuggest**: Displays real-time search suggestions in a dropdown as visitors type in the search field.
- **Filters**: Adds controls to the Instant Results page to filter content by one or more taxonomies such as categories, tags, and custom taxonomies. Provides blocks for filtering by taxonomy, post type, date, and metadata.
- **Related Posts**: Delivers relevant content recommendations based on post context, with no impact on site performance.
- **WooCommerce**: Improved product search and filtering for WooCommerce stores.
- **Documents**: Indexes text inside popular file types (PDFs, Word documents, and more) and includes them in search results.

Additionally, the [ElasticPress](https://www.elasticpress.io/) service provides admin-level capabilities including **Synonyms** (connecting different terms to the same content), **Weighted Results** (prioritizing specific fields like titles or categories), and **Custom Results** (shaping rankings for specific queries) — these are managed through the ElasticPress settings rather than the Features screen.

Navigate to **ElasticPress > Features** in your WordPress admin to enable and configure each feature.

<Alert type="warning" title="Important: Feature Dependencies">

**Instant Results** and **Autosuggest** require the **Search** feature to be active. If Search is not enabled, these features will not function correctly. Always enable Search first before enabling Instant Results or Autosuggest.

</Alert>

### Index PDFs and Other Documents

The **Documents** feature extracts text from files that WordPress stores as attachments, such as PDFs and Word documents, and adds it to your search index. ElasticPress uses an Elasticsearch ingest pipeline to extract the text. ElasticPress creates the pipeline for your site when you activate the feature.

To enable the feature and index your existing files:

```bash
terminus wp <site>.<env> -- elasticpress activate-feature documents
terminus wp <site>.<env> -- elasticpress sync --post-type=attachment --show-errors
```

To check that a file was indexed, get its indexed document and look for the extracted text in `attachments.attachment.content`:

```bash
terminus wp <site>.<env> -- elasticpress get post <attachment-id> --pretty
```

If the sync fails with `pipeline with id [...] does not exist`, see [Document sync fails with "pipeline does not exist"](/guides/pantheon-search/elasticsearch/troubleshooting#document-sync-fails-with-pipeline-does-not-exist).

<Alert type="warning" title="Do Not Define ElasticPress Connection Constants">

When Elasticsearch is active (you activate it as **Elasticsearch** on the **Add Ons** page of your Pantheon Dashboard; see [Activate Elasticsearch on Pantheon](#step-1-activate-elasticsearch-on-pantheon)), Pantheon defines `EP_HOST`, `EP_INDEX_PREFIX`, and `EP_CREDENTIALS` for you before `wp-config.php` loads. Do not define them again in `wp-config.php`. PHP ignores the second definition and logs an "already defined" warning, and frameworks such as Bedrock can turn that warning into an exception. While Elasticsearch is active, the Pantheon values stay in effect.

</Alert>

### Content Filtering Considerations

When Elasticsearch indexes your site, it sends post content and metadata to the ElasticPress service. Be mindful of content on your site that may contain sensitive information such as user profiles, or posts with personally identifiable information (PII), and consider whether those post types should be included in the search index.

ElasticPress provides filters to control what gets indexed:

- **Exclude post types from indexing** — Use the [`ep_indexable_post_types`](https://www.elasticpress.io/resources/articles/excluding-post-types-from-being-indexed/) filter to prevent specific post types (such as orders or account pages) from being sent to Elasticsearch.
- **Exclude metadata from indexing** — Use the [`ep_prepare_meta_data`](https://www.elasticpress.io/resources/articles/how-to-exclude-metadata-from-indexing/) filter to remove sensitive meta fields before they are indexed.

After changing your indexing filters, run a full [index sync](/guides/pantheon-search/elasticsearch/query-optimization#keeping-your-index-current) to rebuild the index without the excluded content.

