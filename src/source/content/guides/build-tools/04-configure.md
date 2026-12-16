---
title: Build Tools
subtitle: Manage Configuration
description: In step four of the Build Tools guide, learn how to manage your site configuration.
tags: [workflow, composer, continuous-integration, webops, terminus, D8, D9, D10]
type: guide
permalink: docs/guides/build-tools/configure/
editpath: build-tools/04-configure.md
contributors: [szipfel]
reviewed: "2022-12-13"
contenttype: [guide]
innav: [false]
categories: [dependencies]
cms: [--]
audience: [development]
product: [--]
integration: [--]
image: buildToolsGuide-thumb.png
---

<Partial file="build-tools-cta.md" />

In this lesson, we'll use the Configuration Management system within the Drupal Admin interface to set block placements for our example site. Continuing from the previous step, we'll be working in the feature branch environment, not Dev.

<Accordion title="Configuration Management" id="understand-config" icon="lightbulb">

#### Configuration Management

While it is possible to configure your site by directly editing the exported configuration files (as we did in the [previous lesson](/guides/build-tools/pr-workflow#create-a-pull-request), it's only easy for properties with a known location and format. Most of the time, it's far more convenient to use the [Configuration Management system within the Drupal Admin interface](/drupal-configuration-management).

After making configuration changes in the Admin interface, settings are updated in the database. The Configuration Management system allows you to commit settings stored in the database to code so they can be easily tracked and applied to other environments.

</Accordion>

1. As a site administrator, navigate to **Extend** and search for "Config Direct Save". Enable the module and save.

  ![Drupal Admin interface showing the Extend page to install the module Config Direct Save](../../../images/pr-workflow/install-module.png)

  This module is required for the following steps.

1. Navigate to **Structure** > **Block layout**. Disable the **Tools** block and move the **Search** block to the header. Save your changes with the **Save blocks** button at the bottom of the page.

  ![Block placements](../../../images/pr-workflow/block-placements.png)

1. Go to **Configuration** > **Development** > **Configuration Synchronization**:

  ![Configuration synchronization showing which configurations have changes since last import](../../../images/pr-workflow/configuration-synchronize-warning.png)

  Note the warning displayed on this page about modified configuration. This means that your recent configuration changes would be erased if you synchronized your configuration at this time.

1. Click **Update** and select `sync` in the **Config source**, then click **Update configuration** to export configuration changes from the database to yaml files in your site's codebase:

  ![Update configuration](../../../images/pr-workflow/update-configuration.png)

1. Return to your open pull request in GitHub and use the **Visit Site** link provided in the comment to open the associated Multidev environment on the Pantheon Site Dashboard:

  ![Visit Site button in pull request comment](../../../images/pr-workflow/visit-multidev.png)

1. The sync operation made changes to a number of configuration files that we now need to commit to version control. Enter a message describing the configuration change and click **Commit**:

  ![Commit exported config](../../../images/pr-workflow/commit-export.png)

1. Return to your open Pull Request in GitHub. Note that your commit has been added to this Pull Request, and the CircleCI status indicates that your tests are running:

  ![Pantheon Dashboard Multidev tab shows files changed, ready for commit](../../../images/pr-workflow/commit-added.png)

Whenever you commit changes from the Pantheon Dashboard, the commit will be reduced to contain only those files that belong in the source repository, and this commit will be pushed back to the canonical repository on GitHub:

<Diagram name="build-tools-to-github" alt="A commit on a Pantheon Multidev passes through CircleCI and is pushed to the pull request branch on GitHub" />

GitHub will then start a new CircleCI build, and the build results will once again be pushed to the existing Multidev environment that was created for this branch:

<Diagram name="build-tools-to-multidev" alt="The pull request branch on GitHub builds in CircleCI and deploys to its Pantheon Multidev" />

You may continue working in this environment, making multiple changes, and committing updates whenever you would like your tests to run again.
