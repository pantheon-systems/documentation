---
title: "Drupal 12 is now available for new site creation, and Drupal 10 has reached end of life"
published_date: "2026-12-15"
published_at: "2026-12-15T17:00:00Z"
categories: [drupal, new-feature, user-interface]
description: "Create Drupal 12 sites from the Pantheon dashboard. Drupal 10 has reached end of life and is no longer offered for new sites."
---
Drupal 12 is the latest major version of Drupal, and Drupal 10 reached end of life on December 11, 2026.

## What's new

Drupal 12 is now available as a site creation option in the dashboard. You can also still create Drupal 12 sites with Terminus. New Drupal 12 sites start on the latest Drupal 12 release, with PHP 8.5 and MySQL 8.4.

See [Create a new CMS site](https://docs.pantheon.io/guides/getstarted/addsite/#create-a-new-cms-site), or [Drupal 12 on Pantheon](https://docs.pantheon.io/supported-drupal#drupal-12-on-pantheon) for the Terminus command.

## Drupal 10 end of life

- The Drupal security team no longer issues security advisories, patches, or core releases for Drupal 10. See [Drupal 10 is end-of-life (PSA-2026-12-11)](https://www.drupal.org/psa-2026-12-11).
- Drupal 10 is no longer an option when you create a new site in the dashboard. Choose Drupal 12 or Drupal 11 instead.
- Existing Drupal 10 sites keep running, and Pantheon doesn't remove platform support for them. Upgrading is strongly recommended.

## What you should do

- **New projects:** Before you choose Drupal 12, check [Pantheon module compatibility and known issues](https://docs.pantheon.io/supported-drupal#module-compatibility) for the modules you plan to use.
- **Drupal 11 sites:** Update to the latest Drupal 11, then [upgrade to Drupal 12](https://docs.pantheon.io/drupal-11-to-12-upgrade) when you're ready.
- **Drupal 10 sites:** Upgrade to the latest Drupal 11 now. See [Upgrade Drupal 10 to Drupal 11](https://docs.pantheon.io/drupal-10-to-11-upgrade).
- **Drupal 7 sites:** Moving to a current version of Drupal is a migration, not an in-place upgrade. Migrate to Drupal 11 first. See [Upgrading from Drupal 6 or Drupal 7](https://www.drupal.org/docs/upgrading-drupal/upgrading-from-drupal-6-or-drupal-7) on Drupal.org.
