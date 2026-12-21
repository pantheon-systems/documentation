---
title: Upgrade Drupal 11 to Drupal 12
description: Upgrade a Composer-managed Drupal 11 site on Pantheon to Drupal 12.
contributors: [rkunjappan]
tags: [composer, updates, multidev]
reviewed: "2026-12-16"
contenttype: [doc]
innav: [true]
showtoc: true
categories: [update]
cms: [drupal]
audience: [development]
product: [terminus]
integration: [--]
---

This doc walks you through upgrading a Drupal 11 site to Drupal 12 in place, using Composer. Before you start, review [Drupal 12 on Pantheon](/supported-drupal#drupal-12-on-pantheon).

## Before you begin

Be sure that you have:

- A Composer-managed Drupal 11 site on Pantheon, running Drupal 11.5.x or later, that uses the [Pantheon Drupal Composer Managed](https://github.com/pantheon-upstreams/drupal-composer-managed) upstream. To check, run `terminus site:info <site>` and confirm that **Upstream** includes `drupal-composer-managed`.
- All available [upstream updates](/core-updates#apply-upstream-updates-via-terminus) applied to the site.
- [Terminus](/terminus) installed on your local computer.
- A [local clone](/guides/git/git-config#clone-your-site-codebase) of your code repository.
- A recent [backup](/guides/backups) of Live.
- MariaDB 10.6 on Dev, Test, and Live, because Pantheon migrates to MySQL 8.4 only from MariaDB 10.6.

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

1. To upgrade to Drupal 12, your site must run Drupal core 11.5.x or later. If it runs an earlier version, update core to the latest 11.x release:

   ```bash{promptUser: user}
   composer update "drupal/core-*" --with-all-dependencies
   git add composer.json composer.lock
   git commit -m "Update Drupal core to the latest Drupal 11 release"
   git push origin <multidev>
   ```

   Wait for the build to finish in the Site Dashboard before you run Drush commands. Then run the database updates:

   ```bash{promptUser: user}
   terminus drush <site>.<multidev> -- updb -y
   terminus drush <site>.<multidev> -- cr
   ```

1. Install and enable the [Upgrade Status](https://www.drupal.org/project/upgrade_status) module, and run it on the Multidev environment. Use version 5.1 or later, which supports Drupal 12:

   ```bash{promptUser: user}
   composer require -W 'drupal/upgrade_status:^5.1'
   git add composer.json composer.lock
   git commit -m "Add Upgrade Status module"
   git push origin <multidev>
   ```

   When the build finishes, enable the module:

   ```bash{promptUser: user}
   terminus drush <site>.<multidev> -- en upgrade_status -y
   ```

   Then open **Reports** > **Upgrade Status** (`/admin/reports/upgrade-status`) on the Multidev. It scans your contributed and custom code and lists what blocks the upgrade.

1. On Drupal 11, handle each module and theme that Drupal 12 removed from core and that your site uses. The Upgrade Status module lists them. Drupal 12 removes these core modules: [Ban](https://www.drupal.org/project/ban), [Contact](https://www.drupal.org/project/contact), Field Layout, [History](https://www.drupal.org/project/history), Migrate Drupal, Migrate Drupal UI, Navigation Top Bar, [Search](https://www.drupal.org/project/search), [Settings Tray](https://www.drupal.org/project/settings_tray), [Shortcut](https://www.drupal.org/project/shortcut), [Telephone](https://www.drupal.org/project/telephone), [Text with Summary](https://www.drupal.org/project/text_with_summary), and [Toolbar](https://www.drupal.org/project/toolbar). It also removes the [Claro](https://www.drupal.org/project/claro), [Olivero](https://www.drupal.org/project/olivero), and [Stable 9](https://www.drupal.org/project/stable9) themes. For the full list, see the [Drupal 12 release notes](https://www.drupal.org/project/drupal/releases/12.0.0).

   - **It has a contributed replacement.** Install the contributed project with Composer, and leave it enabled:

     ```bash{promptUser: user}
     composer require drupal/<project>
     ```

     This doesn't work for every module on Drupal 11.5. See the notes on Search, Toolbar, and Shortcut below. Don't uninstall the module or theme first, because uninstalling deletes its data and configuration. Check each replacement, because the Drupal Security Team doesn't cover all of them.

     Install each replacement before you run `drush updatedb` on Drupal 12. Most replacements install on Drupal 11 with `composer require`. Search, Toolbar, and Shortcut don't: Drupal 11.5 declares them as replaced by core, so `composer require drupal/search drupal/toolbar drupal/shortcut` reports "Nothing to modify in lock file" and installs nothing. Add them to `composer.json` and install them in the same update that moves core to Drupal 12, as described in [Move to Drupal 12](#move-to-drupal-12). Check the status report (**Reports** > **Status report**) after the upgrade, because Drush can skip the warnings that `update.php` shows for missing modules. For errors during the update, see [Troubleshooting](#troubleshooting). For more information, see the [Drupal 12.0.0 release notes](https://www.drupal.org/project/drupal/releases/12.0.0).

     Some modules need more than the Composer step:

     - **Search.** Install [`drupal/search`](https://www.drupal.org/project/search) with the Drupal 12 update. Then enable the submodules your site uses (`search_node`, `search_user`, `search_help`). Drush 15 takes the modules as one comma-separated list:

       ```bash{promptUser: user}
       terminus drush <site>.<multidev> -- en search_node,search_user
       ```

       To use Solr instead of the Search module's database search, see [Pantheon Search](/pantheon-search).

     - **Toolbar.** Install [`drupal/toolbar`](https://www.drupal.org/project/toolbar) with the Drupal 12 update. If the Navigation module is enabled, the classic toolbar doesn't appear until you uninstall Navigation.
     - **Telephone.** Install [`drupal/telephone`](https://www.drupal.org/project/telephone) on Drupal 11. If you skip it, the site returns an HTTP 500 error on `/user/login`.
     - **Contact, History, Shortcut, and Text with Summary.** Install [`drupal/contact`](https://www.drupal.org/project/contact), [`drupal/history`](https://www.drupal.org/project/history), [`drupal/shortcut`](https://www.drupal.org/project/shortcut), and [`drupal/text_with_summary`](https://www.drupal.org/project/text_with_summary). Install Shortcut in the same update as the core bump, because Drupal 11.5 replaces it.
   - **Claro is your administration theme.** Switch to the Default Admin theme in **Appearance**, or install the contributed [Claro](https://www.drupal.org/project/claro) theme and keep it enabled.
   - **It has no contributed replacement.** Migrate Drupal, Migrate Drupal UI, and the Navigation Top Bar module have none. Uninstall them. If you still need to migrate content from Drupal 6 or 7, finish that migration on Drupal 11 first, because Drupal 12 removes the core migration path.

1. Uninstall the modules and themes that have no replacement, and any incompatible contributed ones that you no longer need. Use the Drupal UI (**Extend** > **Uninstall**, and themes under **Appearance**) or Terminus:

   ```bash{promptUser: user}
   terminus drush <site>.<multidev> -- pm:uninstall <module> -y
   terminus drush <site>.<multidev> -- theme:uninstall <theme> -y
   ```

   <Alert title="Warning" type="danger">

   Uninstall a module before you remove its code. Removing the code first causes errors.

   </Alert>

1. Update contributed modules and themes to their latest Drupal 11 releases:

   ```bash{promptUser: user}
   composer update 'drupal/*' --with-all-dependencies
   git add composer.json composer.lock
   git commit -m "Update contrib modules and themes"
   git push origin <multidev>
   ```

   Then check that each module and theme has a release that is compatible with Drupal 12. For [Pantheon's modules](/supported-drupal#module-compatibility), see the versions that support Drupal 12.

   If a module has no compatible release, check whether its maintainers have a patch or an issue for Drupal 12 support, and apply it with [`cweagans/composer-patches`](https://github.com/cweagans/composer-patches). If the build fails because `cweagans/composer-patches` is not in `allow-plugins`, see [Integrated Composer troubleshooting](/guides/integrated-composer/ic-troubleshooting). For more information, refer to [Integrated Composer support](/guides/integrated-composer/ic-support).

1. Scan your custom code again for Drupal 12 compatibility with the [Upgrade Status](https://www.drupal.org/project/upgrade_status) module and [Drupal Rector](https://www.drupal.org/project/rector), and fix the deprecations by hand where needed.

1. If your custom modules provide Drush commands, port them to the `dr` CLI. Drush 15 doesn't load Drush-style command classes. It finds only Symfony commands that use the `#[AsCommand]` attribute in a module's `src/Command` directory. To learn more about porting the commands, refer to the [Drush command porting guide](https://www.drupal.org/docs/develop/drupal-apis/command-line-interface-cli-api/drush-command-porting-guide-to-the-new-dr-drupal-core-cli) on drupal.org.

1. When the scan is done, uninstall the Upgrade Status module so that it doesn't reach Live. Leave its code in place for now:

   ```bash{promptUser: user}
   terminus drush <site>.<multidev> -- pm:uninstall upgrade_status -y
   ```

### Set PHP 8.5 and MySQL 8.4

On Pantheon, Drupal 12 runs on PHP 8.5 and [MySQL 8.4](/guides/mariadb-mysql/mysql-84). If your site already uses both, skip this section. Otherwise, set the PHP version and move the database to MySQL 8.4 on Drupal 11, so the database migration is finished before the Drupal 12 code arrives. If the site already runs PHP 8.5, keep it. Add or update these keys in `pantheon.yml`, then commit and push to the Multidev:

```yaml:title=pantheon.yml
api_version: 1
php_version: 8.5
database:
  type: mysql
  version: 8.4
```

<Alert title="Note" type="info">

Changing the database type migrates the data after you push, which can take a few minutes. Wait for it to finish in the Site Dashboard before you continue.

Pantheon migrates to MySQL 8.4 only from MariaDB 10.6, so every environment (Dev, Test, and Live) must run MariaDB 10.6 first. If an environment runs an older version, push `version: 10.6`, deploy it to Test and Live, and wait for each upgrade to finish before you push `type: mysql`. For the steps, see [Migrating to MySQL 8.4](/guides/mariadb-mysql/mysql-84). If you run into problems, see [Troubleshooting](/guides/mariadb-mysql/mysql-84#troubleshooting).

</Alert>

When the migration finishes, confirm that the site runs on the PHP version you set in the status report (**Reports** > **Status report**, or `/admin/reports/status`).

### Deploy the Drupal 11 changes

Deploy the Drupal 11 changes, including any PHP and database changes, to Dev, Test, and Live by following [Test and deploy](#test-and-deploy). Keep the module code in place. Each uninstall has to reach every environment before you remove the code, and how the uninstall gets there depends on whether the site uses configuration management:

- **The site uses [configuration management](/drupal-configuration-management):** An uninstall is a configuration change. Export the configuration from the Multidev with `config:export`, and commit the files, so the configuration import in [Test and deploy](#test-and-deploy) applies the uninstall in each environment.
- **The site doesn't use configuration management:** Nothing in the code carries an uninstall, because installed modules are recorded in each environment's database. After you deploy, run the same uninstall commands in Dev, Test, and Live, and replace `<env>` with each one:

  ```bash{promptUser: user}
  terminus drush <site>.<env> -- pm:uninstall <module> -y
  terminus drush <site>.<env> -- theme:uninstall <theme> -y
  ```

### Clean up

Every uninstall has now reached Dev, Test, and Live, so the code of those modules and themes is no longer needed. Remove it here. It deploys with the Drupal 12 changes.

1. Remove the code of the modules and themes you uninstalled, including the Upgrade Status module. Core modules have no code to remove. Don't run an update yet:

   ```bash{promptUser: user}
   composer remove drupal/upgrade_status drupal/<module> --no-update
   ```

   Replace `<module>` with each contributed module or theme package you uninstalled, and leave it out if there are none. Composer ignores a package that isn't in `composer.json`. If you committed a module's code by hand, delete its directory with `git rm -r` instead.

### Move to Drupal 12

1. Set the new constraints in `composer.json`:

   - `drupal/core-recommended` and `drupal/core-composer-scaffold`: `^12`
   - `drupal/core-dev`, in `require-dev`: `^12`
   - `pantheon-systems/drupal-integrations`: `^12`
   - `drush/drush`: `15.0.0-rc1`. Drush 15 is still a release candidate. Update the pin to `^15` when a stable Drush 15 release is out.
   - `chi-teck/drupal-code-generator`: `4.x-dev`. Drush 15 depends on it, and its stable releases don't support Symfony 8. Remove the pin when a stable release does.
   - `composer/installers`: `^2.4`
   - `drupal/search`, `drupal/toolbar`, and `drupal/shortcut`, only if your site uses them: Drupal 11.5 replaces them, so install them here, in the same update as the core bump. In testing, `drupal/search` 1.0.0, `drupal/toolbar` 2.0.0, and `drupal/shortcut` 2.0.0 worked.
   - `symfony/runtime`: Drupal 11.4 and later need `"symfony/runtime": true` in `config.allow-plugins`. Your site might already have it. If it doesn't, the first command below adds it.

   Run these commands to set them:

   ```bash{promptUser: user}
   composer config allow-plugins.symfony/runtime true
   composer require 'drupal/core-recommended:^12' 'drupal/core-composer-scaffold:^12' 'pantheon-systems/drupal-integrations:^12' 'drush/drush:15.0.0-rc1' 'chi-teck/drupal-code-generator:4.x-dev' 'composer/installers:^2.4' --no-update
   composer require 'drupal/core-dev:^12' --dev --no-update
   ```

   <Alert title="Note" type="info">

   Drupal 11.5 replaces Search, Toolbar, and Shortcut, so they don't install on Drupal 11. If your site uses them, add them to `composer.json` here, in the same update as the core bump. Run only the commands for the modules your site uses:

   ```bash{promptUser: user}
   composer require 'drupal/search:^1.0' --no-update
   composer require 'drupal/toolbar:^2.0' --no-update
   composer require 'drupal/shortcut:^2.0' --no-update
   ```

   </Alert>

1. Run the update locally. Composer updates core and, where a module's version constraint allows it, moves that module to a release that supports Drupal 12. Fix any version conflicts that Composer reports:

   ```bash{promptUser: user}
   composer update -W
   ```

   If Composer reports that `drupal/core` requires PHP 8.5.0 or later, run the command again. Pantheon's update script sets `config.platform.php` in `composer.json` to match `pantheon.yml`, and the change takes effect on the next run. If the `config.platform.php` property in `composer.json` doesn't change, apply any remaining upstream updates, or set it yourself and check it:

   ```bash{promptUser: user}
   composer config platform.php 8.5.9
   composer config platform.php
   ```

1. Commit `composer.json` and `composer.lock`, and push to the Multidev. Pantheon runs `composer install`, which reads only the lock file.

1. When the build finishes, run the database updates, then clear the cache. Drush 15's `updatedb` has no `-y` option, so use `--no-interaction`:

   ```bash{promptUser: user}
   terminus drush <site>.<multidev> -- updatedb --no-interaction
   terminus drush <site>.<multidev> -- cache:rebuild
   ```

   <Alert title="Note" type="info">

   Drush 15 is built on Drupal core's [`dr` CLI](https://www.drupal.org/node/3584928), so some options differ from earlier Drush versions. Custom or contrib commands written for earlier versions can stop appearing. For Pantheon sites, you can run `dr` commands with `terminus drush`. To see the commands available on the site, run `terminus drush <site>.<multidev> -- list`. For more information, see [Drush 15 and `dr`](/supported-drupal#drush-15-and-dr).

   </Alert>

1. Open **Reports** > **Status report** (`/admin/reports/status`) and confirm that it shows Drupal 12 and no errors.

1. Deploy the Drupal 12 changes to Dev, Test, and Live by following [Test and deploy](#test-and-deploy).

## Test and deploy

Before you deploy to an environment, [create a backup](/guides/backups/create-backups) of it if you want to keep its data. Always back up Live.

You can merge and deploy from the Site Dashboard or with Terminus. The steps below use Terminus. For the Dashboard, see [Pantheon Workflow](/pantheon-workflow).

You follow this section twice: once to deploy the Drupal 11 changes, and again to deploy the Drupal 12 changes.

1. Test the site on the Multidev environment against everything it does in production. Check that the status report and logs show no new errors, that all features work as before, and that add-ons and integrations behave as before.

1. Merge the Multidev into Dev, run the database updates, import the configuration, and retest. The `config:import` command imports configuration, so if your site doesn't use [configuration management](/drupal-configuration-management), skip it here and in the next two steps:

   ```bash{promptUser: user}
   terminus multidev:merge-to-dev <site>.<multidev> --updatedb
   terminus drush <site>.dev -- config:import -y
   ```

   If the deploy changes the database type, Dev migrates its database in a separate **Change database version for dev** workflow. Wait for it to finish in the Site Dashboard, or check it with `terminus workflow:list <site>`, before you deploy to Test.

1. Deploy to Test, run the same updates there, and retest:

   ```bash{promptUser: user}
   terminus env:deploy <site>.test --updatedb
   terminus drush <site>.test -- config:import -y
   ```

1. Deploy to Live, run the same updates there, and retest:

   ```bash{promptUser: user}
   terminus env:deploy <site>.live --updatedb
   terminus drush <site>.live -- config:import -y
   ```

## Troubleshooting

### `drush updatedb` stops with "Requirements check reports errors"

This message is generic, and many different requirements can cause it. Read the lines that Drush prints under it, because each one names the requirement that failed. Fix each one, then run `drush updatedb` again.

Two causes come from removed core modules and field types that have no replacement installed:

- **"Removed core modules: Contact, History, Shortcut"** (or other removed modules). Install the contributed replacement for each module that the message lists, as described in [Update Drupal 11](#update-drupal-11).
- **"Missing text_with_summary field type".** Install [`drupal/text_with_summary`](https://www.drupal.org/project/text_with_summary).

Other requirement errors, such as the PHP or database version, aren't specific to removed modules. Check them in **Reports** > **Status report**.

### The search page doesn't work after the upgrade

If you enabled Search by hand on a fresh Drupal 11.5 install, its submodules might not be enabled. The search page then fails after the upgrade, even though `drush updatedb` and the requirements check report no errors. Testing returned an HTTP 404 or 500 error, depending on the site. Enable the submodules your site uses:

```bash{promptUser: user}
terminus drush <site>.<multidev> -- en search_node,search_user
```

A site that was updated from an earlier Drupal 11 release already has them, because Drupal 11.4 and later install `search_node` and `search_user` with `search_update_11402` and `search_update_11403`. A fresh Drupal 11.5 install never runs those updates.

### The toolbar doesn't appear

The Navigation module is enabled by default on a standard Drupal 11.5 install, and the classic toolbar doesn't appear while it is enabled. Uninstall Navigation.

### `/user/login` returns an HTTP 500 error

The Telephone field type no longer exists in Drupal 12 core. Install [`drupal/telephone`](https://www.drupal.org/project/telephone) on Drupal 11.

### Versions that worked in testing

On Drupal 11.5, `drupal/contact` 1.0.0, `drupal/history` 1.0.0, `drupal/text_with_summary` 1.0.0, and `drupal/telephone` 2.0.0 installed with `composer require`. With the Drupal 12 update, `drupal/search` 1.0.0, `drupal/toolbar` 2.0.0, and `drupal/shortcut` 2.0.0 installed.

## More resources

- [Drupal 12 release notes](https://www.drupal.org/project/drupal/releases/12.0.0)
- [How to upgrade from Drupal 11 to Drupal 12](https://www.drupal.org/docs/upgrading-drupal/upgrading-drupal/how-to-upgrade-from-drupal-11-to-drupal-12) on drupal.org
- [`dr`: the Drupal CLI](https://www.drupal.org/node/3584928) on drupal.org
- [Drush 15: The Doctor will see you now](https://weitzman.github.io/blog/drush-15) by Moshe Weitzman
