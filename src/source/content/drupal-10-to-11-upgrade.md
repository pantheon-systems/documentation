---
title: Upgrade Drupal 10 to Drupal 11
description: Upgrade a Composer-managed Drupal 10 site on Pantheon to Drupal 11.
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

This doc walks you through upgrading a Drupal 10 site to the latest Drupal 11 release in place, using Composer. For the versions Pantheon supports, see [Supported Drupal Versions](/supported-drupal).

<Alert title="Note" type="info">

Drupal 10 reaches end of life on December 9, 2026. After that date, the Drupal security team no longer issues security advisories or patches for it. Existing Drupal 10 sites keep running on Pantheon, but Pantheon does not extend support past that date. We recommend upgrading to Drupal 11 before then. For more information, see [Drupal 10 End of Life Date, Risks and Next Steps](https://pantheon.io/learning-center/drupal/10-end-of-life).

</Alert>

## Before you begin

Be sure that you have:

- A Composer-managed Drupal 10.3 or later site on Pantheon that uses the [Pantheon Drupal Composer Managed](https://github.com/pantheon-upstreams/drupal-composer-managed) upstream. To check, run `terminus site:info <site>` and confirm that **Upstream** includes `drupal-composer-managed`.
- All available [upstream updates](/core-updates#apply-upstream-updates-via-terminus) applied to the site.
- [Terminus](/terminus) installed on your local computer.
- A [local clone](/guides/git/git-config#clone-your-site-codebase) of your code repository.
- A recent [backup](/guides/backups) of Live.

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

### Update Drupal 10

1. Update Drupal core to the latest 10.6 release, push the change, and run the database updates:

   ```bash{promptUser: user}
   composer update "drupal/core-*" --with-all-dependencies
   git add composer.json composer.lock
   git commit -m "Update Drupal core to the latest 10.6 release"
   git push origin <multidev>
   terminus drush <site>.<multidev> -- updb -y
   ```

1. Set the PHP and MariaDB versions in `pantheon.yml`. PHP 8.3 is the minimum for Drupal 11. If the site already runs a later PHP version, keep it:

   ```yaml:title=pantheon.yml
   api_version: 1
   php_version: 8.3
   database:
     version: 10.6
   ```

   - Drupal 11 needs PHP 8.3 or later and MariaDB 10.6 or later. Set the database to MariaDB `10.6` in `pantheon.yml`, or to [MySQL 8.4](/guides/mariadb-mysql/mysql-84) after you reach 10.6. If the site runs earlier versions, update them, then commit and push the change to the Multidev.
   - Confirm the site runs on the versions you set in the status report (**Reports** > **Status report**, or `/admin/reports/status`).

   <Alert title="Note" type="info">

   The `database` setting follows your code to Test and Live when you deploy, so the database in those environments is upgraded then. Take a backup before you deploy. For the steps and considerations, see [Specify a Version of MariaDB](/pantheon-yml#specify-a-version-of-mariadb).

   </Alert>

1. Install and enable the [Upgrade Status](https://www.drupal.org/project/upgrade_status) module, and run it on the Multidev environment:

   ```bash{promptUser: user}
   composer require drupal/upgrade_status
   git add composer.json composer.lock
   git commit -m "Add Upgrade Status module"
   git push origin <multidev>
   terminus drush <site>.<multidev> -- en upgrade_status -y
   ```

   Then open **Reports** > **Upgrade Status** on the Multidev. It scans your contrib and custom code and lists what blocks the upgrade. Fix the deprecations it finds in custom code with Drupal Rector or by hand. See [Deprecation checking and correction tools](https://www.drupal.org/docs/upgrading-drupal/prepare-major-upgrade/deprecation-checking-and-correction-tools-to-prepare-for-a-new-drupal-major-version) on Drupal.org.

1. Handle the modules and themes that Drupal 11 removed from core. Upgrade Status lists them.

   Drupal 11 removed these core modules: Actions UI, Activity Tracker, Book, Forum, Statistics, and Tour. For the full list, see [Deprecated and obsolete extensions](https://www.drupal.org/docs/core-modules-and-themes/deprecated-and-obsolete-modules-and-themes) on Drupal.org.

   - If the site uses one of these modules, keep it enabled and add its contrib replacement on Drupal 10, for example `composer require drupal/book`. Uninstalling the module deletes its data.
   - If the site doesn't use one, uninstall it. Also remove any incompatible contrib modules and themes that you already uninstalled.

   Uninstall in the Drupal UI (**Extend** > **Uninstall**, and themes under **Appearance**) or with Terminus, then remove the code from your local clone:

   ```bash{promptUser: user}
   terminus drush <site>.<multidev> -- pm:uninstall <module> -y
   terminus drush <site>.<multidev> -- theme:uninstall <theme> -y
   composer remove drupal/<module>
   ```

   <Alert title="Warning" type="danger">

   Uninstall a module before you remove its code. Removing the code first causes errors.

   </Alert>

1. Update contrib modules and themes to their latest Drupal 10 releases, then check that each one has a release that is compatible with Drupal 11.

   If a module has no compatible release, check whether its maintainers have a patch or an issue for Drupal 11 support, and apply it with [`cweagans/composer-patches`](https://github.com/cweagans/composer-patches). If the build fails because the plugin is not in `allow-plugins`, see [Integrated Composer troubleshooting](/guides/integrated-composer/ic-troubleshooting). For more details, see [Integrated Composer support](/guides/integrated-composer/ic-support).

### Move to Drupal 11

1. Change every Drupal target in `composer.json` from `^10` to `^11`:

   - `drupal/core-recommended` and `drupal/core-composer-scaffold`: `^11`
   - `drupal/core-dev`, in `require-dev` (the default upstream includes it): `^11`
   - `pantheon-systems/drupal-integrations`: `^11`
   - `drush/drush`: `^13`
   - `symfony/runtime`: Drupal 11.4 and later need `"symfony/runtime": true` in `config.allow-plugins`.

   ```bash{promptUser: user}
   composer config allow-plugins.symfony/runtime true
   composer require 'drupal/core-recommended:^11' 'drupal/core-composer-scaffold:^11' 'pantheon-systems/drupal-integrations:^11' 'drush/drush:^13' --no-update
   composer require 'drupal/core-dev:^11' --dev --no-update
   composer update -W
   ```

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

1. Test the site on the Multidev environment against everything it does in production. Check that the status report and logs show no new errors, that all features work as before, and that add-ons and integrations behave as before.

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

`pantheon-systems/drupal-integrations` is not on `^11`, or the site has an old `settings.pantheon.php`. Update the constraint as described in [Move to Drupal 11](#move-to-drupal-11).

### Lock file is not up to date

The build fails because `composer.lock` still references Drupal 10 packages. Run `composer update -W` and commit the lock file.

### Errors after removing a module

The code was removed before the module was uninstalled. Restore the code, uninstall the module, and then remove the code.

## More resources

- [Supported Drupal Versions](/supported-drupal)
- [Integrated Composer](/guides/integrated-composer)
- [Multidev](/guides/multidev)
- [PHP Versions](/guides/php/php-versions)
