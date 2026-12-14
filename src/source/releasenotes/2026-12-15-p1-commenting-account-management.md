---
title: "P1: Editorial collaboration through comments, media upload via MCP, better account management and more"
published_date: "2026-12-15"
published_at: "2026-12-15T01:00:00Z"
categories: [p1, new-feature]
description: "Commenting is available to all users. Upload files through MCP. Transfer Sites between Business Accounts. More precise Go live reviews and more."
---

P1 now supports commenting in the editorial interface for all users. This feature was previously only available behind a feature flag to a subset of users. Users can comment on blocks in the visual editor, mention other users or their agents—including Zappy, P1's built-in agent—and use an inbox in both the dashboard and visual editor, where they can see and manage comments.

![P1 visual editor with comment markers on blocks and the All comments panel open](../images/release-notes/p1/P1-comments.png)

Additionally, other enhancements have been added in recent weeks.

## Editing and collaboration

* **More precise Go live reviews:** Review changes and Cherry-pick changes now identify the component that changed inside a page, container, or columns block, rather than marking only the outer block.
* **Creation controls follow permissions:** Users without the required permission no longer see controls to create pages or templates.
* **More reliable editing and publishing:** Concurrent Document writes are locked, moved Documents commit in one step, and block events save in order. Workstream merge bases advance consistently, and compacted source versions rebuild correctly.

## Agentic experience

* **Upload files through MCP:** Users and agents can now upload files to a site's media library directly from their MCP conversations, just as they can with Zappy.

## Localization

* **Clearer translation editing:** Translation indicators now appear on fields inside object properties, and the editor reports whether a Source change was applied or marked done.

## Site and Business Account management

* **Smoother account signup:** Naming a Business Account is now part of signup, and invited users skip that step. After signing in, users land on the new Business Account hub, where they can choose which account to work in. Only the limited trial plan is available through self-service signup. For the paid beta, Pantheon enables access after users create their accounts.
* **Transfer Sites between Business Accounts:** The site dashboard now lets you transfer a site from one Business Account's subscription to another. For example, an agency can start a customer project in its own Business Account and transfer the Site to the customer's account when it's ready for handoff.

## Developer updates

* **Updated P1 packages:** `p1-next-sdk`, `css-client`, `puck-css`, and `create-p1-starter-kit` are now at version 0.33.0.
* **Faster Template migration previews:** Previews of large Workstreams check up to the first 50 affected Documents and say when they reach that limit.
* **More predictable performance at scale:** Go live merges, page duplication, Site bundle exports, and Business Account and Workstream listings use more efficient operations as Sites grow.
* **Clearer starter-kit failures:** Setup now exits with a failure message when a step does not complete, rather than appearing to succeed.
