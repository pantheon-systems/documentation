---
title: "PHP 8.2, 8.3, 8.4 and 8.5 updated to their latest security patch releases"
published_date: "2026-12-18"
published_at: "2026-12-18T22:13:00Z"
categories: [infrastructure, security]
description: "PHP versions 8.2.37, 8.3.38, 8.4.29, and 8.5.14 are rolling out on the platform. None of the critical vulnerabilities affect sites running the default configuration."
---
PHP versions [8.2.37](https://www.php.net/ChangeLog-8.php#8.2.37), [8.3.38](https://www.php.net/ChangeLog-8.php#8.3.38), [8.4.29](https://www.php.net/ChangeLog-8.php#8.4.29), and [8.5.14](https://www.php.net/ChangeLog-8.php#8.5.14) are rolling out on the platform. These releases fix security issues, including five rated critical, along with bug fixes that improve stability. LTS security patches are also provided for older PHP versions, back to PHP 5.6.

None of the five critical vulnerabilities affect Pantheon sites running the default configuration. Exploiting some of the vulnerabilities successfully would require that a site use application settings or runtime configurations that Pantheon does not enable by default.

The release also fixes a high-severity issue where aborted requests can stop a PHP worker and leave temporary files behind ([CVE-2024-8928](https://github.com/php/php-src/security/advisories/GHSA-626f-5vcj-8h2p)). The patch stops the temporary file leak, but the worker can still stop. In testing, this affected some PHP configurations with lower memory limits and was not reproducible at higher memory limits.

Every environment on the affected paid plans is now running the patched PHP runtimes, and the rollout continues for the remaining environments. No action is required, and you don't need to change your site's PHP version or deploy any updates. See the [vulnerability tracker entry](/vulnerability-tracker/2026/12/december-17-php-critical-security-release) for details, and [PHP versions on Pantheon](/guides/php/php-versions) to check or change your site's PHP version.
