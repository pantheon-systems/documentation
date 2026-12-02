---
title: Upgrade Drupal 11 to Drupal 12
description: Upgrade a Composer-managed Drupal 11 site on Pantheon to Drupal 12.
contributors: [rkunjappan]
tags: [composer, updates, multidev]
reviewed: "2026-12-02"
contenttype: [doc]
innav: [true]
showtoc: true
categories: [update]
cms: [drupal]
audience: [development]
product: [terminus]
integration: [--]
---

This doc walks you through upgrading a Drupal 11 site to Drupal 12 in place, using Composer. For the versions Pantheon supports, see [Supported Drupal Versions](/supported-drupal).

<Alert title="Note" type="info">

Test the upgrade on a Multidev environment, and wait for the stable Drupal 12.0.0 release before you upgrade a production site. Pantheon's Drupal 12 status is in [Supported Drupal Versions](/supported-drupal#drupal-12-on-pantheon).

</Alert>

## Before you begin

Be sure that you have:

- A Composer-managed Drupal 11 site on Pantheon, updated to the latest 11.x release, that uses the [Pantheon Drupal Composer Managed](https://github.com/pantheon-upstreams/drupal-composer-managed) upstream. To check, run `terminus site:info <site>` and confirm that **Upstream** includes `drupal-composer-managed`.
- All available [upstream updates](/core-updates#apply-upstream-updates-via-terminus) applied to the site.
- [Terminus](/terminus) installed on your local computer.
- A [local clone](/guides/git/git-config#clone-your-site-codebase) of your code repository.
- A recent [backup](/guides/backups) of Live.

Drupal 12 needs PHP 8.5 or later and MariaDB 10.11 or later, or MySQL 8.0 or later. Pantheon's newest MariaDB is 10.6, so a Drupal 12 site moves to [MySQL 8.4](/guides/mariadb-mysql/mysql-84). The steps below cover the change.

### Pantheon modules

A site that uses one of these Pantheon modules can't fully move to Drupal 12 until the module has a Drupal 12 release:

| Module | Drupal 12 release |
| --- | --- |
| [Pantheon Advanced Page Cache](https://www.drupal.org/project/pantheon_advanced_page_cache) | [2.5.0](https://www.drupal.org/project/pantheon_advanced_page_cache/releases/2.5.0) |
| [Pantheon Secrets](https://www.drupal.org/project/pantheon_secrets) | [1.1.1](https://www.drupal.org/project/pantheon_secrets/releases/1.1.1) |
| Pantheon Domain Masking | [2.3.0](https://github.com/pantheon-systems/pantheon_domain_masking/releases/tag/2.3.0) |
| Search API Pantheon | Not yet available |
| Content Publisher | Not yet available |

## Prepare the site on a Multidev environment

Test the upgrade on a [Multidev](/guides/multidev) environment before it reaches Live.

### Create the environment

1. [Create a Multidev environment](/guides/multidev/create-multidev):

   ```bash{promptUser: user}
   terminus multidev:create <site>.dev <multidev>
   ```

1. In your local clone, check out the Multidev's branch. It has the same name as the Multidev:

   ```bash{promptUser: user}
   git fetch origin
   git checkout <multidev>
   ```

   Commit and push your changes to this branch as you go. Pantheon builds the Multidev each time you push.

### Update Drupal 11

1. Update Drupal core to the latest 11.x release, push the change, and run the database updates. Fix any errors while the site is still on Drupal 11, so the compatibility report in the next steps runs against current core:

   ```bash{promptUser: user}
   composer update "drupal/core-*" --with-all-dependencies
   git add composer.json composer.lock
   git commit -m "Update Drupal core to the latest 11.x release"
   git push origin <multidev>
   terminus drush <site>.<multidev> -- updb -y
   terminus drush <site>.<multidev> -- cr
   ```

1. Install and enable the [Upgrade Status](https://www.drupal.org/project/upgrade_status) module, and run it on the Multidev environment, so the results reflect the hosting environment:

   ```bash{promptUser: user}
   composer require -W drupal/upgrade_status
   git add composer.json composer.lock
   git commit -m "Add Upgrade Status module"
   git push origin <multidev>
   terminus drush <site>.<multidev> -- en upgrade_status -y
   ```

   Check that the version you install supports Drupal 12. Then open **Reports** > **Upgrade Status** on the Multidev (`/admin/reports/upgrade-status`). It scans your contrib and custom code and lists what blocks the upgrade.

1. Set the PHP and database versions in `pantheon.yml`. Drupal 12 needs PHP 8.5 or later, and the default MariaDB 10.6 is too old, so the site moves to MySQL 8.4:

   ```yaml:title=pantheon.yml
   api_version: 1
   php_version: 8.5
   database:
     type: mysql
     version: 8.4
   ```

   - Put site overrides in `pantheon.yml`. `pantheon.upstream.yml` belongs to the upstream, and pushes that change it are rejected.
   - Confirm the site runs on the versions you set in the status report (**Reports** > **Status report**, or `/admin/reports/status`).

   <Alert title="Note" type="info">

   Changing the database type on an existing site migrates the data after you push, which can take a few minutes. Take a backup first and try it on the Multidev before you change Live. For the steps and considerations, see [Migrating to MySQL 8.4](/guides/mariadb-mysql/mysql-84).

   </Alert>

1. Handle the modules and themes that Drupal 12 removed from core. Upgrade Status lists them.

   Drupal 12 removed these core modules: Ban, Contact, Field Layout, History, Settings Tray, Shortcut, Telephone, Text with Summary, Search, and Toolbar. It also removed the Stable 9, Claro, and Olivero themes.

   Migrate Drupal and Migrate Drupal UI are planned for removal from Drupal 12 core. They have no contrib replacement.

   - If the site uses one of these, keep it enabled and add its contrib replacement on Drupal 11. Some replacements are not covered by the security team, so check each one. Sites that use core Search should move to Solr or a contrib replacement. Uninstalling a module deletes its data.
   - If the site doesn't use one, uninstall it. Also remove any incompatible contrib modules and themes that you already uninstalled.

   Uninstall in the Drupal UI (**Extend** > **Uninstall**, and themes under **Appearance**) or with Terminus, then remove the code from your local clone:

   ```bash{promptUser: user}
   terminus drush <site>.<multidev> -- pmu <module> -y
   terminus drush <site>.<multidev> -- thun <theme> -y
   composer remove drupal/<module>
   ```

   Drush also uninstalls the modules that depend on the one you name. To see what it would uninstall first, run the module command with `--simulate` and without `-y`.

   <Alert title="Warning" type="danger">

   Uninstall a module before you remove its code. Removing the code first causes errors.

   </Alert>

   An uninstall is a configuration change, so it has to reach every environment:

   - **With configuration management:** uninstall on the Multidev, export the configuration (see the export step below), deploy, and run `drush cim` on Test and Live. Then remove the module's code.
   - **Without configuration management:** repeat the uninstall on each environment.

1. Update contrib modules and themes to releases that support Drupal 12 (`core_version_requirement` allows `^12`), and test them.

1. Scan your custom code for Drupal 12 compatibility with Upgrade Status and [Drupal Rector](https://www.drupal.org/project/rector), and fix the deprecations by hand where needed.

### Move to Drupal 12

1. Set the new constraints in `composer.json`, without updating yet. Keep the `^` in every constraint:

   - `drupal/core-recommended` and `drupal/core-composer-scaffold`: `^12`
   - `drupal/core-dev`, in `require-dev` if the site uses it: `^12`
   - `pantheon-systems/drupal-integrations`: `^12`
   - `drush/drush`: `^14`
   - `composer/installers`: `^2.3`. Recipes need it, and existing sites keep their old constraint, so set it yourself. With `^1.9`, recipes land in `vendor/drupal/<recipe>` and `drush recipe` fails.
   - `symfony/runtime`: Drupal 11.4 and later need `"symfony/runtime": true` in `config.allow-plugins`.

   ```bash{promptUser: user}
   composer config allow-plugins.symfony/runtime true
   composer require 'drupal/core-recommended:^12' 'drupal/core-composer-scaffold:^12' 'pantheon-systems/drupal-integrations:^12' 'drush/drush:^14' 'composer/installers:^2.3' -W --no-update
   composer require 'drupal/core-dev:^12' --dev --no-update
   ```

1. Run the update locally and fix any version conflicts Composer reports. You don't need a clean Upgrade Status report first. When core moves, modules that have a compatible release in the same major version are pulled in automatically.

   ```bash{promptUser: user}
   composer update -W
   ```

1. Check that `config.platform.php` in `composer.json` matches the PHP version in `pantheon.yml`. The upstream's post-update script rewrites it, so check the value after `composer update`.

1. Commit `composer.json` and `composer.lock`, and push to the Multidev environment. Pantheon runs `composer install`, which reads only the lock file.

1. Run the database updates, then clear the cache:

   ```bash{promptUser: user}
   terminus drush <site>.<multidev> -- updb -y
   terminus drush <site>.<multidev> -- cr
   ```

1. Export the configuration. This writes files to the code directory, so switch the Multidev to SFTP mode first. Then commit the files, switch back to Git mode, and pull the commit into your local clone:

   ```bash{promptUser: user}
   terminus connection:set <site>.<multidev> sftp
   terminus drush <site>.<multidev> -- cex -y
   terminus env:commit <site>.<multidev> --message="Export configuration"
   terminus connection:set <site>.<multidev> git
   git pull origin <multidev>
   ```

## Test and deploy

Before you deploy to an environment, [create a backup](/guides/backups/create-backups) of it if you want to keep its data. Always back up Live.

You can merge and deploy from the Site Dashboard or with Terminus. The steps below use Terminus. For the Dashboard, see [Pantheon Workflow](/pantheon-workflow).

1. Test the site on the Multidev environment against everything it does in production. Check that the status report and logs show no new errors, that content, Views, and cron work as before, and that add-ons and integrations behave as before.

1. Merge the Multidev environment into Dev, run the database updates, import the configuration, and retest:

   ```bash{promptUser: user}
   terminus multidev:merge-to-dev <site>.<multidev> --updatedb
   terminus drush <site>.dev -- cim -y
   ```

1. Deploy to Test, run the same updates there, and retest:

   ```bash{promptUser: user}
   terminus env:deploy <site>.test --updatedb
   terminus drush <site>.test -- cim -y
   ```

1. Deploy to Live, run the same updates there, and retest:

   ```bash{promptUser: user}
   terminus env:deploy <site>.live --updatedb
   terminus drush <site>.live -- cim -y
   ```

## Troubleshooting

### ArgumentCountError in MemoryBackend::__construct()

`pantheon-systems/drupal-integrations` is not on `^12`, or the site has an old `settings.pantheon.php`. Update the constraint as described in [Move to Drupal 12](#move-to-drupal-12).

### Lock file is not up to date

The build fails because `composer.lock` still references Drupal 11 packages. Run `composer update -W` and commit the lock file.

### Errors after removing a module

The code was removed before the module was uninstalled. Restore the code, uninstall the module, and then remove the code.

### The pantheon.yml push fails

If a push that changes `pantheon.yml` fails with an internal exception, push `composer.json` and `composer.lock` first, then push `pantheon.yml` in a separate commit.

## More resources

- [Upgrade Drupal 10 to Drupal 11](/drupal-10-to-11-upgrade)
- [Supported Drupal Versions](/supported-drupal)
- [Integrated Composer](/guides/integrated-composer)
- [Multidev](/guides/multidev)
- [PHP Versions](/guides/php/php-versions)
