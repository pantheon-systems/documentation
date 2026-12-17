---
title: Upgrade Drupal 11 to Drupal 12
description: Upgrade a Composer-managed Drupal 11 site on Pantheon to Drupal 12.
contributors: [rkunjappan]
tags: [composer, updates, multidev]
reviewed: "2026-12-09"
contenttype: [doc]
innav: [true]
showtoc: true
categories: [update]
cms: [drupal]
audience: [development]
product: [terminus]
integration: [--]
---

This doc walks you through upgrading a Drupal 11 site to Drupal 12 in place, using Composer. For the versions Pantheon supports, and for known issues and notes about Drupal 12, see [Supported Drupal Versions](/supported-drupal#drupal-12-on-pantheon).

In this doc, you prepare a Multidev on the latest Drupal 11, handle the modules Drupal 12 removed, switch the Composer constraints to Drupal 12, and then test and deploy through Dev, Test, and Live.

## Before you begin

Be sure that you have:

- A Composer-managed Drupal 11 site on Pantheon, running Drupal 11.5.x or later, that uses the [Pantheon Drupal Composer Managed](https://github.com/pantheon-upstreams/drupal-composer-managed) upstream. To check, run `terminus site:info <site>` and confirm that **Upstream** includes `drupal-composer-managed`.
- All available [upstream updates](/core-updates#apply-upstream-updates-via-terminus) applied to the site.
- [Terminus](/terminus) installed on your local computer.
- A [local clone](/guides/git/git-config#clone-your-site-codebase) of your code repository.
- A recent [backup](/guides/backups) of Live.

On Pantheon, Drupal 12 runs on PHP 8.5 and [MySQL 8.4](/guides/mariadb-mysql/mysql-84). If your site runs an older PHP version or MariaDB, follow this guide to upgrade both.

If your site uses Autopilot, note that Autopilot doesn't fully support Drupal 12 yet. After you upgrade, update your site with Terminus or the dashboard until support is added. For details, see [Known issues](/supported-drupal#known-issues).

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

These steps run on Drupal 11, so they use the `drush` forms such as `updb -y`. From [Move to Drupal 12](#move-to-drupal-12) onward, Drupal core's [`dr` command](https://www.drupal.org/node/3584928) replaces `drush`. On Pantheon, `terminus drush` runs `dr` for you, and some command options differ, such as `updb --no-interaction` in place of `updb -y`.

1. Update Drupal core to the latest 11.x release and push the change. Drupal 11.4 and later need `symfony/runtime` allowed in `config.allow-plugins`, so the first command allows it. Fix any errors while the site is still on Drupal 11, so the compatibility report in the next steps runs against current core:

   ```bash{promptUser: user}
   composer config allow-plugins.symfony/runtime true
   composer update "drupal/core-*" --with-all-dependencies
   git add composer.json composer.lock
   git commit -m "Update Drupal core to the latest 11.x release"
   git push origin <multidev>
   ```

   Wait for the build to finish in the Site Dashboard before you run Drush commands. Then run the database updates:

   ```bash{promptUser: user}
   terminus drush <site>.<multidev> -- updb -y
   terminus drush <site>.<multidev> -- cr
   ```

1. Install the [Upgrade Status](https://www.drupal.org/project/upgrade_status) module and push the change, so you can run it on the Multidev and the results reflect the hosting environment:

   ```bash{promptUser: user}
   composer require -W drupal/upgrade_status
   git add composer.json composer.lock
   git commit -m "Add Upgrade Status module"
   git push origin <multidev>
   ```

   Check that the version you install supports Drupal 12. When the build finishes, enable the module and open **Reports** > **Upgrade Status** on the Multidev (`/admin/reports/upgrade-status`). It scans your contrib and custom code and lists what blocks the upgrade:

   ```bash{promptUser: user}
   terminus drush <site>.<multidev> -- en upgrade_status -y
   ```

1. Find the modules and themes that Drupal 12 removed from core. Upgrade Status lists the ones your site uses. For the full list, see the [Drupal 12 release notes](https://www.drupal.org/project/drupal/releases/12.0.0) and [Deprecated and obsolete extensions](https://www.drupal.org/node/3223395).

   **Modules:**

   - Ban
   - Contact
   - Field Layout
   - History
   - Search
   - Settings Tray
   - Shortcut
   - Telephone
   - Text with Summary
   - Toolbar
   - Migrate Drupal and Migrate Drupal UI (no contributed replacement)
   - Navigation Top Bar (experimental, not in Drupal 11.5 core)

   **Themes:**

   - Claro (replaced by the Default Admin theme)
   - Olivero
   - Stable 9

   Also check your custom themes for a removed base theme. Look for `base theme:` in the theme's `.info.yml` file.

1. On Drupal 11, prepare each removed module or theme that your site uses:

   - **Contributed replacement:** Add the contributed project with Composer, and keep the module or theme enabled. Uninstalling deletes its data and configuration. Review each replacement, because the security team doesn't cover all of them.
   - **Search:** Use [Search API](https://www.drupal.org/project/search_api) with Pantheon Search. See [Apache Solr for Drupal](/guides/solr-drupal/solr-drupal).
   - **Claro:** If it's your administration theme, switch to Default Admin or add the contributed Claro theme.
   - **Migrate Drupal and Migrate Drupal UI:** Uninstall them. They have no contributed replacement.
   - **Navigation Top Bar:** Uninstall it if you still have it. This applies only if you update from a version earlier than Drupal 11.5.

1. Uninstall the removed modules and themes that your site doesn't use, and any incompatible contributed ones. Use the Drupal UI (**Extend** > **Uninstall**, and themes under **Appearance**) or Terminus:

   ```bash{promptUser: user}
   terminus drush <site>.<multidev> -- pmu <module> -y
   terminus drush <site>.<multidev> -- thun <theme> -y
   ```

   <Alert title="Warning" type="danger">

   Uninstall a module before you remove its code. Removing the code first causes errors. Leave the code in place for now. You remove it in [Move to Drupal 12](#move-to-drupal-12), after the uninstall reaches every environment.

   </Alert>

1. Update contrib modules and themes to their latest Drupal 11 releases, then check that each one has a release that is compatible with Drupal 12. For [Pantheon's modules](/supported-drupal#module-compatibility), see the versions that support Drupal 12.

   If a module has no compatible release, check whether its maintainers have a patch or an issue for Drupal 12 support, and apply it with [`cweagans/composer-patches`](https://github.com/cweagans/composer-patches). If the build fails because the plugin is not in `allow-plugins`, see [Integrated Composer troubleshooting](/guides/integrated-composer/ic-troubleshooting). For more details, see [Integrated Composer support](/guides/integrated-composer/ic-support).

1. Scan your custom code for Drupal 12 compatibility with Upgrade Status and [Drupal Rector](https://www.drupal.org/project/rector), and fix the deprecations by hand where needed.

1. When the scan is done, uninstall Upgrade Status so that it doesn't reach Live. Leave its code in place for now, like the other uninstalled modules:

   ```bash{promptUser: user}
   terminus drush <site>.<multidev> -- pmu upgrade_status -y
   ```

1. Move the database to MySQL 8.4 on Drupal 11, before the Drupal 12 code arrives, so the migration finishes on its own. Add or update these keys in `pantheon.yml`, then commit and push to the Multidev:

   ```yaml:title=pantheon.yml
   api_version: 1
   database:
     type: mysql
     version: 8.4
   ```

   - Put site overrides in `pantheon.yml`. `pantheon.upstream.yml` belongs to the upstream, and pushes that change it are rejected.

   <Alert title="Note" type="info">

   Changing the database type on an existing site migrates the data after you push, which can take a few minutes. Wait for it to finish in the Site Dashboard before you continue. The migration also needs every environment (Dev, Test, and Live) to run MariaDB 10.6 first. If Dev moves to MySQL 8.4 while Test or Live runs an older MariaDB, the deploy to that environment is cancelled with `Cross-engine database migration from mariadb to mysql is not supported`. If an environment runs an older version, push `version: 10.6`, deploy it to Test and Live, and wait for each upgrade to finish before you push `type: mysql`. See [Push Rejected When Enabling MySQL 8.4](/guides/mariadb-mysql/mysql-84#push-rejected-when-enabling-mysql-84). For the steps and considerations, see [Migrating to MySQL 8.4](/guides/mariadb-mysql/mysql-84).

   </Alert>

1. Deploy the Drupal 11 changes, including the database change, to Dev, Test, and Live by following [Test and deploy](#test-and-deploy). Keep the module code in place. Each uninstall has to reach every environment before you move to Drupal 12, and how it gets there depends on whether the site uses configuration management:

   - **The site uses [configuration management](/drupal-configuration-management):** An uninstall is a configuration change. Export the configuration from the Multidev with `config:export`, and commit the files, so the configuration import in [Test and deploy](#test-and-deploy) applies the uninstall in each environment.
   - **The site doesn't use configuration management:** Nothing in the code carries an uninstall, because it is stored in each environment's database. After you deploy, run the same uninstall commands in Dev, Test, and Live, and replace `<env>` with each one:

     ```bash{promptUser: user}
     terminus drush <site>.<env> -- pmu <module> -y
     terminus drush <site>.<env> -- thun <theme> -y
     ```

### Move to Drupal 12

1. Remove the code of the modules and themes you uninstalled, including Upgrade Status. Core modules have no code to remove. Don't run an update yet:

   ```bash{promptUser: user}
   composer remove drupal/upgrade_status drupal/<module> --no-update
   ```

   Replace `<module>` with each contrib module or theme package you uninstalled, and leave it out if there are none. Composer ignores a package that isn't in `composer.json`. If you committed a module's code by hand, delete its directory with `git rm -r` instead.

1. Set the PHP version in `pantheon.yml`. PHP 8.5 is the minimum for Drupal 12. If the site already runs a later PHP version, keep it. The database already runs MySQL 8.4 from the Drupal 11 deploy:

   ```yaml:title=pantheon.yml
   api_version: 1
   php_version: 8.5
   database:
     type: mysql
     version: 8.4
   ```

   Commit and push the change to the Multidev, and wait for the build to finish. The `database` setting is unchanged, so no migration runs. Confirm that the site runs on the PHP version you set in the status report (**Reports** > **Status report**, or `/admin/reports/status`).

1. Set the new constraints in `composer.json`, without updating yet. Keep the `^` in every constraint, except for the `drush/drush` and `chi-teck/drupal-code-generator` pins:

   - `drupal/core-recommended` and `drupal/core-composer-scaffold`: `^12`
   - `drupal/core-dev`, in `require-dev`: `^12`
   - `pantheon-systems/drupal-integrations`: `^12`
   - `drush/drush`: `15.0.0-rc1`, with no `^`. The latest release is a release candidate, and Composer's default stability setting doesn't allow a `^` range to select one. Update the pin when a stable Drush 15 release is out.
   - `chi-teck/drupal-code-generator`: `4.x-dev`. Drush 15 depends on it, and its stable releases don't support Symfony 8.
   - `composer/installers`: `^2.3`

   ```bash{promptUser: user}
   composer require 'drupal/core-recommended:^12' 'drupal/core-composer-scaffold:^12' 'pantheon-systems/drupal-integrations:^12' 'drush/drush:15.0.0-rc1' 'chi-teck/drupal-code-generator:4.x-dev' 'composer/installers:^2.3' --no-update
   composer require 'drupal/core-dev:^12' --dev --no-update
   ```

   <Alert title="Note" type="info">

   With Drush 15, `vendor/bin/drush` is a stub that exits with an error. Run Drush commands with `dr`, or with `terminus drush`, which runs `dr` for you. Drush 15 only finds commands written as Symfony command classes (`#[AsCommand]` in a module's `src/Command` directory). Custom or contrib commands written for earlier Drush versions can stop appearing, even when the module supports Drupal 12. After the upgrade, run `terminus drush <site>.<multidev> -- list` to see the commands the site has, and check each of yours. For the command reference, see the [Drush 15 documentation](https://www.drush.org/15.x/).

   </Alert>

1. Run the update locally. Composer updates core and, where a module's version constraint allows it, moves that module to a release that supports Drupal 12. Fix any version conflicts that Composer reports:

   ```bash{promptUser: user}
   composer update -W
   ```

   If Composer reports that `drupal/core` requires PHP 8.5.0 or later, run the command again. Pantheon's update script sets `config.platform.php` in `composer.json` to match `pantheon.yml`, and the change takes effect on the next run.

1. Commit `composer.json` and `composer.lock`, and push to the Multidev. Pantheon runs `composer install`, which reads only the lock file.

1. When the build finishes, run the database updates, then clear the cache. Drush 15's `updatedb` has no `-y` option, so use `--no-interaction`:

   ```bash{promptUser: user}
   terminus drush <site>.<multidev> -- updb --no-interaction
   terminus drush <site>.<multidev> -- cr
   ```

1. Confirm that the status report shows Drupal 12 and no errors.

1. Deploy the Drupal 12 changes to Dev, Test, and Live by following [Test and deploy](#test-and-deploy).

## Test and deploy

You deploy twice: once after the Drupal 11 changes, and once after the move to Drupal 12. Use these steps each time.

Before you deploy to an environment, [create a backup](/guides/backups/create-backups) of it if you want to keep its data. Always back up Live.

The first deploy includes the database change in `pantheon.yml`, so each environment migrates its database, which can take a few minutes. On Test and Live, the migration runs inside the deploy. On Dev, it runs as a separate workflow after the deploy.

You can merge and deploy from the Site Dashboard or with Terminus. The steps below use Terminus. For the Dashboard, see [Pantheon Workflow](/pantheon-workflow).

1. Test the site on the Multidev against everything it does in production. Check that the status report and logs show no new errors, that content, Views, and cron work as before, and that add-ons and integrations behave as before.

1. If the site uses configuration management, export the configuration. This writes files to the code directory, so switch the Multidev to SFTP mode first. Then commit the files, switch back to Git mode, and pull the commit into your local clone:

   ```bash{promptUser: user}
   terminus connection:set <site>.<multidev> sftp
   terminus drush <site>.<multidev> -- config:export -y
   terminus env:commit <site>.<multidev> --message="Export configuration"
   terminus connection:set <site>.<multidev> git
   git pull origin <multidev>
   ```

1. Merge the Multidev into Dev, run the database updates, import the configuration, and retest. If the site doesn't use configuration management, skip the `cim` command. In the second deploy, run:

   ```bash{promptUser: user}
   terminus multidev:merge-to-dev <site>.<multidev> --updatedb
   terminus drush <site>.dev -- cim -y
   ```

   In the first deploy, merge without `--updatedb`, because the database is still being replaced when it runs:

   ```bash{promptUser: user}
   terminus multidev:merge-to-dev <site>.<multidev>
   ```

   Wait for the **Change database version for dev** workflow to finish in the Site Dashboard, or check it with `terminus workflow:list <site>`. Then run the database updates and import the configuration:

   ```bash{promptUser: user}
   terminus drush <site>.dev -- updb -y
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

## More resources
- [Drupal 12](https://new.drupal.org/about/12)
- [Drupal 12 release notes](https://www.drupal.org/project/drupal/releases/12.0.0)
- [How to upgrade from Drupal 11 to Drupal 12](https://www.drupal.org/docs/upgrading-drupal/upgrading-drupal/how-to-upgrade-from-drupal-11-to-drupal-12) on drupal.org
- [Deprecated and obsolete extensions](https://www.drupal.org/node/3223395)
- [`dr`: the Drupal CLI](https://www.drupal.org/node/3584928) on drupal.org
- [Drush 15 usage](https://www.drush.org/15.x/usage/)
- [Upgrade Drupal 10 to Drupal 11](/drupal-10-to-11-upgrade)
- [Supported Drupal Versions](/supported-drupal)
