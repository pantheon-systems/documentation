---
title: "PHP 8.2 entering End of Sale and End of Support March 14, 2027"
published_date: "2026-12-14"
published_at: ""
categories: [infrastructure, deprecated, action-required]
description: "PHP 8.2 reaches End of Sale and End of Support on March 14, 2027. After that date, new sites can't be created with PHP 8.2, and existing sites keep running."
---
Pantheon is announcing that, as of March 14, 2027, PHP 8.2 will enter **End of Sale**. After that date, sites created on the platform can no longer set their PHP version to 8.2.

PHP 8.2 also reaches **End of Support** on March 14, 2027. Versions at End of Support are no longer supported upstream, and customers who stay on them assume additional security risk.

## What happens to existing sites when a PHP version reaches End of Sale?

Existing sites running PHP 8.2 are not affected and continue to run. Pantheon continues to apply security patches for PHP 8.2 where available for the duration of End of Sale. A removal date for PHP 8.2 has not been set. Pantheon commits to providing at least 90 days advance notice before removing any PHP version from the platform.

## Action required

If you maintain a custom upstream that sets `php_version: 8.2` in `pantheon.upstream.yml`, update it to a supported version before March 14, 2027. New sites created from that upstream may otherwise behave unexpectedly on creation.

If your site runs PHP 8.2, plan an upgrade to a [recommended PHP version](/guides/php#supported-php-versions). Pantheon recommends PHP 8.4 or later for all production sites. For steps, see [Upgrade PHP Versions](/guides/php/php-versions).
