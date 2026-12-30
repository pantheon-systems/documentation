---
title: "Drupal 12 is generally available, and Drupal 10 has reached end of life"
published_date: "2026-12-30"
published_at: "2026-12-30T23:30:00Z"
categories: [drupal, new-feature, user-interface]
description: "Drupal 12 is generally available on Pantheon. Create Drupal 12 sites from the dashboard with PHP 8.5, MySQL 8.4, and Drush 15. Drupal 10 has reached end of life."
---
Drupal 12 is generally available on Pantheon, and Drupal 10 reached end of life on [December 11, 2026](https://www.drupal.org/psa-2026-12-11).

## What's new

You can create Drupal 12 sites from the dashboard or with [Terminus](https://docs.pantheon.io/supported-drupal#drupal-12-on-pantheon). New Drupal 12 sites start on the latest Drupal 12 release, with PHP 8.5, MySQL 8.4, and Drush 15.

For the dashboard steps, see [Create a new CMS site](https://docs.pantheon.io/guides/getstarted/addsite/#create-a-new-cms-site).

## Drupal 10 end of life

- The Drupal security team no longer issues security advisories, patches, or core releases for Drupal 10. See [Drupal 10 is end-of-life (PSA-2026-12-11)](https://www.drupal.org/psa-2026-12-11).
- Drupal 10 is no longer an option when you create a new site in the Pantheon dashboard. Choose Drupal 12 or Drupal 11 instead.
- Pantheon will also remove Drupal 10 from Terminus site creation and from the Drupal upstreams on January 29, 2027.
- Existing Drupal 10 sites keep running, and Pantheon doesn't remove platform support for them. Upgrading is strongly recommended.

## What you should do

- **New projects:** We recommend Drupal 12 for new sites. Before you start, read [Drupal 12 on Pantheon](https://docs.pantheon.io/supported-drupal#drupal-12-on-pantheon) for known issues and [module compatibility](https://docs.pantheon.io/supported-drupal#module-compatibility). If any contributed project you need isn't compatible yet and has no community patch, start with Drupal 11 and [upgrade to Drupal 12](https://docs.pantheon.io/drupal-11-to-12-upgrade) later.
- **Drupal 11 sites:** Update to the latest Drupal 11, then [upgrade to Drupal 12](https://docs.pantheon.io/drupal-11-to-12-upgrade) when you're ready.
- **Drupal 10 sites:** Check your Drupal version with `drush status` or the Status Report in the dashboard, then upgrade to the latest Drupal 11 now. Drupal 11 needs Drupal 10.3 or later, PHP 8.3 or later, and MySQL 8.0 or later or MariaDB 10.6 or later. See [Upgrade Drupal 10 to Drupal 11](https://docs.pantheon.io/drupal-10-to-11-upgrade).
- **Drupal 7 sites:** Moving to a current version of Drupal is a migration, not an in-place upgrade. Migrate to Drupal 11. See [Upgrading from Drupal 6 or Drupal 7](https://www.drupal.org/docs/upgrading-drupal/upgrading-from-drupal-6-or-drupal-7) on Drupal.org.
- **Before you change Live:** Test the upgrade on a Multidev environment first.
