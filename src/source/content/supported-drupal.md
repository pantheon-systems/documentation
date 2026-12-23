---
title: Supported Drupal Versions
description: Learn which versions of Drupal are currently supported, as well as additional compatibility information.
tags: [libraries, updates]
contributors: [wordsmither, scottbuscemi, rkunjappan]
contenttype: [doc]
innav: [true]
categories: [cms]
cms: [drupal]
audience: [development]
product: [--]
integration: [--]
reviewed: "2026-12-11"
---

The following table indicates availability of the specified Drupal versions, as well as our usage recommendations and our support scope.

| Drupal version | Available | Recommended | Supported |
| ----------- | :---------: | :---------: | :---------: |
| Drupal CMS          | <Check/> | <Check/>           | <Check/>
| 12          | <Check/> | <Check/>           | <Check/>
| 11          | <Check/> | <Check/>           | <Check/>
| 10          | <Check/> <Popover title="Drupal 10 — End of Life" content="Drupal 10 reached its end of life on December 11, 2026. It no longer receives security updates from the Drupal community. Existing sites continue to run on Pantheon, but we strongly recommend upgrading to Drupal 11 first, then Drupal 12." />        | <Xmark/>           | <Xmark/>          |
| 9           |<Check/> <Popover title="Drupal 9 — End of Life" content="Drupal 9 reached its end of life on November 1, 2023. It no longer receives security updates from the Drupal community. Existing sites continue to run on Pantheon, but we strongly recommend migrating to Drupal 10 or 11." /> | <Xmark/>           | <Xmark/> |
| 8           |<Check/> <Popover title="Drupal 8 — End of Life" content="Drupal 8 reached its end of life in November 2021. It no longer receives security updates from the Drupal community. Existing sites continue to run on Pantheon, but we strongly recommend migrating to Drupal 10 or 11." /> | <Xmark/>           | <Xmark/> |
| 7           | <Check/>         | <Xmark/>           | <Check/> <Popover title="Drupal 7 LTS" content="Pantheon offers Long-Term Support for Drupal 7 sites on the platform at no extra cost. For more information, see the <a href='#drupal-7-long-term-support'>section below.</a>" />        |
| 6           | <Xmark/>          | <Xmark/>           | <Xmark/>          |

## Drupal CMS on Pantheon
Drupal CMS is currently available to install via [this Dashboard Link](https://dashboard.pantheon.io/create-site-from-upstream/462d08e2-3322-48a1-b150-f12a075eaabe) or Terminus:

```bash{promptUser: user}
terminus site:create <site> <label> drupal-cms-composer-managed
```

See the [`site:create` command docs](/terminus/commands/site-create) for all available flags.

Drupal CMS will be an option during site creation in the Pantheon dashboard soon.

## Drupal 12 on Pantheon
New sites created from the Pantheon Drupal 12 upstream start on the latest Drupal 12 release, with PHP 8.5 and MySQL 8.4.

To upgrade an existing Drupal 11 site, follow [Upgrade Drupal 11 to Drupal 12](/drupal-11-to-12-upgrade).

Create a Drupal 12 site with Terminus:

```bash{promptUser: user}
terminus site:create <site-name> "<site-label>" drupal-12-composer-managed --org=<org>
```

Refer to [Create a New CMS Site](/guides/getstarted/addsite/#create-a-new-cms-site) for how to create a new Drupal 12 site from the Pantheon dashboard.

### What's new in Drupal 12

* **A modern foundation.** Drupal 12 runs on PHP 8.5, Symfony 8, HTMX 4, and PHPUnit 12.
* **A better admin experience.** A new navigation sidebar replaces the old toolbar. The Default Admin theme, based on Gin, adds dark mode and an accent color of your choice.
* **A command line built into core.** Drupal 12 includes `dr`, a command line tool for everyday site tasks. Drush 15 builds on `dr`.
* **Faster.** On a cold cache, pages need less than half the database queries of Drupal 11.0 (194 instead of 468). CSS and JavaScript compress 15–25% better, and native HTMX needs up to 71% less JavaScript.
* **Leaner.** Core ships about 61% less code to production, and more than 400 outdated APIs are removed.
* **Easier to secure.** Argon2id is the default password hashing for new and upgraded sites.

For more details, see [Drupal 12](https://new.drupal.org/about/12) on drupal.org. For the changes that affect an upgrade, see [Upgrade Drupal 11 to Drupal 12](/drupal-11-to-12-upgrade).

### Drush 15 and `dr`
Drupal 12 sites use [Drush 15](https://weitzman.github.io/blog/drush-15), and new sites start on Drush 15.0.0-rc1.

Drush 15 is built on [`dr`](https://www.drupal.org/node/3584928), Drupal core's command-line interface, which runs from `vendor/bin/dr`.

On Pantheon, use `terminus drush` to run `dr` commands.

```bash{promptUser: user}
terminus drush <site>.<env> -- <command>
```

To see the commands available on a site, run `terminus drush <site>.<env> -- list`. For the commands Drush 15 provides, see [Drush 15 commands](https://www.drush.org/15.x/commands/all/).

To use a custom or contrib command from an earlier Drush version, port it to a Symfony command class (`#[AsCommand]` in the module's `src/Command` directory). See the [Drush command porting guide to the new dr Drupal core CLI](https://www.drupal.org/docs/develop/drupal-apis/command-line-interface-cli-api/drush-command-porting-guide-to-the-new-dr-drupal-core-cli) on drupal.org.

### Module compatibility
#### Pantheon modules
Drupal 12 compatibility for Pantheon's modules is in progress. These modules support Drupal 12:

* Pantheon Advanced Page Cache [version 2.5.0](https://www.drupal.org/project/pantheon_advanced_page_cache/releases/2.5.0)
* Pantheon Secrets [version 1.1.3](https://www.drupal.org/project/pantheon_secrets/releases/1.1.3)
* Pantheon Domain Masking [version 2.3.0](https://github.com/pantheon-systems/pantheon_domain_masking/releases/tag/2.3.0)
* Search API Pantheon [development branch (`8.x-dev`)](https://www.drupal.org/project/search_api_pantheon/releases/8.x-dev) until a stable release ships

Install Search API Pantheon with the development branch of Search API Solr:

```bash{promptUser: user}
composer require drupal/search_api_solr:4.4.x-dev drupal/search_api_pantheon:8.x-dev -W
```

Then run `terminus drush <site>.<env> -- updb` and follow [Apache Solr for Drupal](/guides/pantheon-search/solr-drupal/solr-drupal) to configure search. If you upgrade from Search API Pantheon 8.3.x or earlier, uninstall `search_api_pantheon_admin` first.

#### Contributed modules
Before you use a contributed module on Drupal 12, check that it has a release that supports Drupal 12. If it doesn't, check the module's issue queue on drupal.org for a patch, and apply it with [`cweagans/composer-patches`](https://github.com/cweagans/composer-patches). For the steps, see [Upgrade Drupal 11 to Drupal 12](/drupal-11-to-12-upgrade).

A module that supports Drupal 12 can still have Drush commands that don't work with Drush 15 and `dr` yet. Before you rely on a module's Drush commands, check that the module supports Drush 15 and `dr`.

### Known issues
After you install Drupal 12 in the browser, you may see this error from Drupal core:

```text
BadMethodCallException: The "\Drupal\standard\Controller\WelcomeController::access" method is not callable as a _custom_access callback in route "/admin/welcome"
```

If you encounter this issue, clear the cache:

```bash{promptUser: user}
terminus drush <site>.<env> -- cr
```

For more information, see [drupal.org issue #3634413](https://www.drupal.org/project/drupal/issues/3634413).

#### Autopilot
Autopilot doesn't fully support Drupal 12 yet. Until support is added, update your site with Terminus or the dashboard.

#### Installing with the `dr install` command
On a new Drupal 12 site, `dr install` prints "Drupal is already installed" and exits without installing. It treats a site as installed as soon as `settings.php` defines a database connection, even if the database is empty.

```bash{promptUser: user}
terminus drush <site>.<env> -- install
```

The Drupal 12 upstream on Pantheon includes a `settings.php` that always defines a database connection, so `dr install` always stops with this message on a new site. To install Drupal, go to `/core/install.php` on your site and use the web installer.

For more information, see [Drupal core issue #3594320](https://www.drupal.org/project/drupal/issues/3594320).

#### Site Audit tool
On Drupal 12 sites that use Drush 15, the Site Audit checks in [Launch Check](/drupal-launch-check) can fail to update. The [Site Audit tool](/drupal-launch-check#how-does-it-work) relies on Drush commands that `dr` doesn't have. Other information on the Status tab, such as Redis and database usage, still updates.

## Drupal 10 and 11 on Pantheon
Refer to [Create a New CMS Site](/guides/getstarted/addsite/#create-a-new-cms-site) for how to create a new Drupal 11 site from the Pantheon dashboard. Drupal 10 is no longer an option when you create a site in the dashboard. Pantheon will also remove Drupal 10 from Terminus site creation and from the Drupal upstreams on January 13, 2027. Existing Drupal 10 sites keep running.

If you already have a Drupal 10 site on Pantheon, follow [Upgrade Drupal 10 to Drupal 11](/drupal-10-to-11-upgrade) to upgrade your existing site to Drupal 11 via Composer. For the general process, see [How to upgrade from Drupal 10 to Drupal 11](https://www.drupal.org/docs/upgrading-drupal/upgrading-from-drupal-8-or-later/how-to-upgrade-from-drupal-10-to-drupal-11) on Drupal.org.

Drupal 10 reached its end of life on December 11, 2026. It no longer receives security updates from the Drupal community. Upgrade to Drupal 11 first, then Drupal 12. For more information, see the [related article](https://pantheon.io/learning-center/drupal/10-end-of-life).

## Drupal 8 and 9 on Pantheon

**Drupal 8** reached its end of life in [November 2021](https://www.drupal.org/psa-2021-11-30). **Drupal 9** reached its end of life on [November 1, 2023](https://www.drupal.org/psa-2023-11-01). Neither version receives security updates from the Drupal community.

Existing Drupal 8 and 9 sites continue to run on the Pantheon platform, but Pantheon does not provide support for issues specific to these end-of-life Drupal versions. New Drupal 8 and 9 sites are not available for creation in the Pantheon dashboard.

## Drupal 7 on Pantheon
Refer to [Create a New CMS Site](/guides/getstarted/addsite/#create-a-new-cms-site) for how to create a new Drupal 7 site from the Pantheon dashboard.

### Drupal 7 long-term support
Drupal 7 reached its end of life on January 5, 2025. Pantheon has partnered with [Tag1 Consulting](https://www.tag1consulting.com/) to offer Long-Term Support for Drupal 7 through **January 5, 2027**.
To learn more about this partnership, see the [related blog post](https://pantheon.io/blog/pantheon-and-tag1-support-drupal-7-websites).


#### D7 Core LTS and Platform Compatibility 
The D7 Long-Term Support includes security and compatibility updates to Drupal core and core dependencies from Tag1 Consulting, which are distributed by the Pantheon Drupal 7 Upstream and made available as a one-click updates via [the Pantheon Dashboard](core-updates#apply-upstream-updates-via-the-site-dashboard) or [Terminus command line tool](/core-updates#apply-upstream-updates-via-terminus).

<Alert title="Note" type="info" >

Drupal 7 sites that are currently using Composer with Drupal 7 (e.g. with our [Drops 7 Composer upstream](https://github.com/pantheon-systems/drops-7-composer) or similar) are recommended to migrate away from Drupal 7 with Composer to make the most of Pantheon's Drupal 7 Long-Term Support. Contrib modules cannot be automatically updated in this model and updates would need to be applied manually.

</Alert>

Also included is continued support for Drupal 7-compatible runtime environments on the Pantheon Platform, including PHP, MySQL and other prerequisites.

##### Requirements
* Drupal 7 core LTS available to all site plans and workspace tiers.
* Sites must use the [Pantheon Drupal 7 Upstream](https://github.com/pantheon-systems/drops-7).
  * Or an upstream based on the Pantheon Drupal 7 Upstream with the [latest updates pulled in](/guides/upstream/create-upstream#pull-in-core-from-pantheons-upstream).
* Sites must be updated to the [latest release](https://github.com/pantheon-systems/drops-7/tags) of Drupal core.

To verify your current Drupal core version, you can check the [Status report tab](/drupal-launch-check#status-report) in the Pantheon site dashboard or you can use Terminus: 

```bash{promptUser: user}
terminus drush <site>.<env> status
```

To verify your current upstream, you can go to the Pantheon site dashboard and click **Settings**, then **About Site** or you can use Terminus: 

```bash{promptUser: user}
terminus site:info <site>
```

For sites not already using the Pantheon Drupal 7 Upstream (or an upstream based on the Pantheon Drupal 7 Upstream), Pantheon partners with experienced web development agencies. Use our [Agency Matchmaker](https://directory.pantheon.io/agencies/matchmaking?utm_medium=email&utm_source=nurture&utm_content=agency_directory_match_maker&utm_campaign=2024_7_NU_WCOMP_US_wp_compete) to be connected with a trusted expert.

#### D7 Contrib Modules LTS
This includes security patches and compatibility updates to community-contributed modules via Tag1’s [D7 Extended Support (D7ES) module](https://www.drupal.org/project/tag1_d7es), which will be distributed and maintained as part of the Pantheon Drupal 7 Upstream.

##### Requirements
* D7 contrib module LTS available to all non-Sandbox site plans, or sites associated with a Gold, Diamond, or Platinum [workspace account tier](/guides/account-mgmt/plans/workspace-plans).
* Sites must use the [Pantheon Drupal 7 Upstream](https://github.com/pantheon-systems/drops-7).
  * Or an upstream based on the Pantheon Drupal 7 Upstream with the [latest updates pulled in](/guides/upstream/create-upstream#pull-in-core-from-pantheons-upstream).
* Sites must be updated to the [latest release](https://github.com/pantheon-systems/drops-7/tags) of Drupal core.
* (Recommended) Not a requirement, but we strongly recommend updating all contrib modules to their latest versions as well. 

##### Tag1 D7ES Module Usage

By enabling this module and configuring the opt-in, your site’s list of contrib modules will be automatically submitted for D7ES security coverage. You will receive email notifications of D7 core & installed contrib module security and compatibility updates. 

![Tag1 D7ES module](../images/supported-drupal-d7es-module.png)

Enable the module, then go to `/admin/config/system/tag1-d7es` to configure the list of email addresses that should be notified when applicable updates are released. On this configuration page you can also confirm your sites connection with Tag1’s update servers.

![Tag1 D7ES configuration](../images/supported-drupal-d7es-email-config.png)

When updates are available, Drupal's Update Status module will notify you of the available updates. If you have configured your email address in the D7ES module, you will also receive an email notification. [See the Tag1 documentation on notifications for more information about configuration.](https://docs.tag1.com/notifications/)

![Tag1 D7ES available updates](../images/supported-drupal-d7es-update-status-security-alert.png)

<Alert title="Data retention policy"  type="info" >

##### Functioning cron is necessary for maintaining contrib module LTS coverage

LTS support depends on cron to communicate between the Drupal 7 site and Tag1's infrastructure. If cron is not executed regularly, the site may cease to receive updates.

Tag1 only keeps 90 days of reported data from Pantheon-hosted Drupal 7 sites. The `tag1_d7es` module phones home to Tag1 when Drupal cron is executed. Under normal circumstances, it will call home every 24 hours and transmit a list of installed modules. If Drupal cron is not regularly executed, after 90 days all data for the site will be pruned. If the site was depending on security notification emails, these will no longer be emitted. 

To continue receiving email notifications from Tag1, ensure that they have been configured in the `tag1_d7es` module and that Drupal cron is executed on a regular basis. [See the Pantheon Cron for Drupal docs for more details](/drupal-cron).

</Alert>

Apply contrib updates from the Tag1 D7ES service via Drush, Autopilot, or manually via SFTP. For details, see the following tabs.

<TabList>

<Tab title="Drush (Recommended)" id="drush" active={true}>

1. [Set the connection mode to SFTP](/guides/sftp) for the Dev or Multidev environment via the Pantheon Dashboard or with [Terminus](/terminus):

 ```bash{promptUser: user}
 terminus connection:set <site>.<env> sftp
 ```

1. Use Drush to apply contrib updates from the Tag1 D7ES service: 
 ```bash{promptUser: user}
 terminus drush <site>.<env> pm:update --no-core
 ```

</Tab>

<Tab title="Autopilot (Recommended)" id="autopilot">

[Autopilot](/guides/autopilot) will automatically apply contrib module updates from the Tag1 D7ES service the next time Autopilot runs.
 
</Tab>
<Tab title="Manual Overwrite" id="overwrite">

The notification email will include the fully updated module package in tarball (tar.gz) and ZIP archive formats, along with a text patch file of the change. You can update contrib modules by unpackaging and replacing the entire module folder via your preferred SFTP client. For details, see [SFTP Access and Authentication](/guides/sftp/sftp-connection-info).

</Tab>

</TabList>

###### Tag1 D7ES Module Support

If you encounter issues with the patched version of a contrib module provided by the Tag1 D7ES service, please reach out to Tag1 support at [d7es@tag1consulting.com](mailto:d7es@tag1consulting.com).

## Drush version support

Refer to [Manage Drush Versions on Pantheon](/guides/drush/drush-versions/) for information on Drush versions that are compatible with each Drupal version.

<Alert title="Note"  type="info" >

### Site-local Drush is required for Drupal sites.

Do not remove `drush/drush` from `composer.json`. If it's removed, `terminus drush` commands will fail with errors related to Twig.

</Alert>

## Modules Support

Refer to [Drupal Modules with Known Issues](/modules-known-issues) for a list of known compatibility issues.

## More Resources

* [Tag1 D7ES Documentation](https://docs.tag1.com)
* [D7ES Module on Drupal.org](https://www.drupal.org/project/tag1_d7es)
* [Pantheon Long-Term Support announcement post](https://pantheon.io/blog/pantheon-and-tag1-support-drupal-7-websites)
