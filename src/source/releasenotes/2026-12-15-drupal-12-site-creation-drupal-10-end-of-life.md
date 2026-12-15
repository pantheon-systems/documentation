---
title: "Drupal 12 is now available for new site creation, and Drupal 10 has reached end of life"
published_date: "2026-12-15"
published_at: "2026-12-15T17:00:00Z"
categories: [drupal, new-feature, user-interface]
description: "Create Drupal 12 sites from the Pantheon dashboard. Drupal 10 has reached end of life and is no longer offered for new sites."
---
Drupal 12 is the latest major version of Drupal, and Drupal 10 reached end of life on December 11, 2026.

## What's new

Drupal 12 is now an option in the dashboard when you create a new CMS site. Previously, you had to create Drupal 12 sites with Terminus, using the [Drupal 12 upstream](https://docs.pantheon.io/release-notes/2026/10/drupal-12-beta-upstream). See [Create a new CMS site](https://docs.pantheon.io/guides/getstarted/addsite/#create-a-new-cms-site).

## Drupal 10 end of life

- The Drupal security team no longer issues security advisories, patches, or core releases for Drupal 10. See [Drupal 10 is end-of-life (PSA-2026-12-11)](https://www.drupal.org/psa-2026-12-11).
- Drupal 10 is no longer an option when you create a new site in the dashboard. Choose Drupal 12 or Drupal 11 instead.
- Existing Drupal 10 sites keep running, and Pantheon doesn't remove platform support for them. Upgrading is strongly recommended.

## What you should do

- **New projects:** Create new sites on Drupal 12. Before you start, check [Pantheon module compatibility and known issues](https://docs.pantheon.io/supported-drupal#module-compatibility) for the modules you plan to use.
- **Drupal 11 sites:** On 11.5 or later, you can [upgrade to Drupal 12](https://docs.pantheon.io/drupal-11-to-12-upgrade) when you're ready.
- **Drupal 10 sites:** Upgrade to Drupal 11.5 now. See [Upgrade Drupal 10 to Drupal 11](https://docs.pantheon.io/drupal-10-to-11-upgrade).
- **Drupal 7 sites:** You can't upgrade a Drupal 7 site in place. Moving to a current version of Drupal is a migration. Migrate to Drupal 11. See [Upgrading from Drupal 6 or Drupal 7](https://www.drupal.org/docs/upgrading-drupal/upgrading-from-drupal-6-or-drupal-7) on Drupal.org.
