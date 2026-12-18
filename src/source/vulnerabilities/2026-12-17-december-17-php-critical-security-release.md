---
title: "CVE-2026-151113, CVE-2026-150630, CVE-2026-151070, CVE-2026-128988, CVE-2026-150691, and CVE-2024-8928: PHP security update, December 17, 2026"
published_date: "2026-12-17"
status: fix-rolling-out
updated_date: "2026-12-18"
cves: [CVE-2026-151113, CVE-2026-150630, CVE-2026-151070, CVE-2026-128988, CVE-2026-150691, CVE-2024-8928]
description: "None of the five Critical vulnerabilities in the December 17 PHP security release affect Pantheon sites running the default configuration. A separate High-severity vulnerability (CVE-2024-8928) can disrupt uploads and file-based sessions on some sites. Every live environment on the affected paid plans now runs the patched PHP runtimes, and the rollout continues for other environments."
---

## What is the vulnerability?

None of the five Critical vulnerabilities in the December 17 PHP security release affect Pantheon sites running the default configuration.

- [CVE-2026-151113](https://www.cve.org/CVERecord?id=CVE-2026-151113)
- [CVE-2026-150630](https://www.cve.org/CVERecord?id=CVE-2026-150630)
- [CVE-2026-151070](https://www.cve.org/CVERecord?id=CVE-2026-151070)
- [CVE-2026-128988](https://www.cve.org/CVERecord?id=CVE-2026-128988)
- [CVE-2026-150691](https://www.cve.org/CVERecord?id=CVE-2026-150691)

[CVE-2024-8928](https://www.cve.org/CVERecord?id=CVE-2024-8928) is a separate High-severity vulnerability. It can cause a PHP worker to stop and leave temporary files behind. If those files accumulate, they can fill a site's disk space and disrupt uploads or file-based sessions. The patch stops the temporary-file leak, though the worker can still stop.

## Are sites on Pantheon affected?

Some of these vulnerabilities require application settings or runtime configurations that Pantheon does not enable by default.

The separate High-severity issue, CVE-2024-8928, affected some PHP configurations with lower memory limits in our testing. We were not able to reproduce it at higher memory limits. The impact is limited to the affected site.


## What Pantheon has done

Pantheon reviewed the advisories against the PHP runtime that serves customer sites. All patches are now available, and Pantheon is rolling out the patched runtimes across its infrastructure.

**Update, December 18, 2026:** Every live environment on the affected paid plans is now running the patched PHP runtimes. The rollout continues for the remaining environments. We’ll update this entry as the rollout progresses.

## What you need to do

No action is required. Pantheon is automatically rolling out the PHP security patches. You don’t need to change your site’s PHP version or deploy any updates.  

## References

- [PHP release announcement](https://www.php.net/archive/2026.php#2026-12-17-1)