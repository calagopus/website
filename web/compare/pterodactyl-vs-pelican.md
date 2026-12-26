---
title: Pterodactyl vs Pelican - Which Panel Should You Choose in 2026?
description: Pterodactyl 2.0 and Pelican 1.0 compared. Both now have extensions and an admin activity log, so the choice comes down to roles, OAuth, databases and your upgrade path.
head:
  - - meta
    - name: robots
      content: index, follow
next: false
pageClass: compare-page compare-versus
---

# Pterodactyl vs Pelican

Pelican is a fork of Pterodactyl that started in March 2024. For a long time Pelican had the features and Pterodactyl had the user base. In December 2026 both projects shipped a major release within days of each other. Pterodactyl 2.0 added its own extension system, a new admin area and an activity log, and Pelican reached 1.0.

If you run Pterodactyl 1.x today, you have a move ahead of you in either direction, because 2.0 isn't an in-place update.

This page is written by the Calagopus project. Calagopus is a third option, and we cover it at the end, but the comparison between the two PHP panels is on its own terms.

## Quick Summary

|                           | Pterodactyl 2.0            | Pelican 1.0                            |
| ------------------------- | -------------------------- | -------------------------------------- |
| **Relationship**          | Original project           | Fork of Pterodactyl                    |
| **First release**         | December 2015              | March 2024                             |
| **License**               | MIT                        | AGPL-3.0                               |
| **Panel language**        | PHP (Laravel)              | PHP (Laravel)                          |
| **Admin and client UI**   | React                      | Filament                               |
| **Node daemon (Wings)**   | Go                         | Go, forked from Pterodactyl's          |
| **Panel database**        | MySQL/MariaDB              | MySQL, MariaDB, PostgreSQL, SQLite     |
| **Game-server databases** | MySQL/MariaDB              | MySQL/MariaDB                          |
| **Extension system**      | First-party SDK and themes | First-party plugins and themes         |
| **Extension catalog**     | Marketplace on the website | Pelican Hub, browsable in the panel    |
| **Admin roles**           | No                         | Yes                                    |
| **Admin activity log**    | Yes                        | Yes                                    |
| **OAuth login**           | Official extension         | Built in                               |
| **Passkeys (WebAuthn)**   | No                         | Yes                                    |
| **Webhooks**              | No                         | Yes                                    |
| **Backup targets**        | One driver for the panel   | Several, assigned per node             |
| **Organization**          | Tags and locations         | Tags                                   |
| **Bot protection**        | Google reCAPTCHA           | Cloudflare Turnstile                   |
| **Languages**             | English                    | 32                                     |
| **Egg format**            | Pterodactyl (PTDL)         | Own format (PLCN), reads Pterodactyl's |

The table covers what ships with each panel. Both catalogs have third-party extensions that fill gaps.

::: details What about Pterodactyl 1.x?
Pterodactyl 1.x has no extension system of its own and no admin activity log, organizes eggs into nests, and has a separate admin interface. It was still receiving security fixes in December 2026.
:::

## Which Should You Choose?

::: info Choose Pterodactyl 2.0
If you want to stay with the original project and its MIT license, and one level of administrator is enough. It has the largest body of community knowledge, although much of that is still written for 1.x.
:::

::: info Choose Pelican
If you want admin roles, OAuth, passkeys and webhooks built in, a panel that runs on PostgreSQL or SQLite, or an in-place upgrade from Pterodactyl 1.x.
:::

::: info Stay on Pterodactyl 1.x for now
If you depend on Blueprint extensions. Blueprint supports neither Pterodactyl 2.0 nor Pelican, and its maintainers have limited it to security releases for 1.x.
:::

::: info Look at a third option
If your problem is performance under load, game-server database types, or event-driven automation. Neither PHP panel changes those.
:::

## What Pelican Changed

**The interface.** Both the client and admin areas were rewritten with Filament. Pterodactyl 2.0 moved its admin area into the same React app as the client.

**Plugins.** Pelican's plugins are installed, updated and removed from the panel itself, and the Pelican Hub can be browsed there too. Pterodactyl 2.0 extensions are uploaded in the admin area or installed with a command from the marketplace. The two systems aren't compatible with each other, and neither runs Blueprint extensions.

**Authentication and administration.** OAuth login, passkeys, admin roles and webhooks are built in. Pterodactyl 2.0 has an official single sign-on extension, but still has a single administrator level and no passkeys or webhooks in the core panel.

**Panel database choice.** Pterodactyl requires MySQL or MariaDB. Pelican's own panel can run on MySQL, MariaDB, PostgreSQL or SQLite. This is the panel's database only; databases provisioned for game servers are still MySQL/MariaDB.

**Structure.** Nests and locations were replaced by tags, which is simpler for small deployments and a habit change for large ones. Pterodactyl 2.0 also replaced nests with tags, but kept locations.

**Day-to-day operations.** Pelican adds named backup targets, creating a server from a backup, moving many servers between nodes at once, file name search, and schedule import and export.

**License.** Pterodactyl is MIT. Pelican is AGPL-3.0. For most operators this changes nothing. If you modify the panel and offer it to customers over the network, the AGPL requires you to publish your modifications.

## What Stayed the Same

- **Wings.** Pelican's daemon is a fork of the same Go code. It has gained its own features, but Docker orchestration and per-server isolation work the same way.
- **Eggs.** Pelican imports Pterodactyl eggs and converts them, so the existing egg ecosystem works. It doesn't work in the other direction: Pelican exports its own newer format, which Pterodactyl doesn't read.
- **The runtime.** Both panels are PHP behind PHP-FPM. In our [benchmarks](/docs/about/benchmarks), Pterodactyl 1.15.2 answered 2.1 to 2.7 times as many requests per second as Pelican 1.0.0-rc.4 on the same hardware. The final 1.0 and 2.0 releases haven't been benchmarked yet.
- **Game-server databases.** MySQL/MariaDB only, on both.
- **What neither has.** File edit history, archive or backup browsing, and event-driven schedule triggers aren't built into either panel.

## The Third Option

Calagopus reads the same eggs and keeps the panel/Wings split, but rewrites both in Rust. On the same hardware and CPU limits, the project's [benchmarks](/docs/about/benchmarks) put Calagopus 1.2.11 at between 162x and 583x the panel API throughput of Pterodactyl 1.15.2, depending on the hardware. That is API throughput under concurrent load, not game tick rate, and the methodology and raw numbers are on the benchmarks page. Calagopus also adds PostgreSQL, MongoDB, Redis and ClickHouse as game-server databases, event-driven schedule triggers, file edit history, console access over SSH, and teams that share a group of servers. It runs the panel on Windows as well as Linux.

A built-in importer reads a Pterodactyl (1.x or 2.x) or Pelican database directly, so if you move to Pelican first and change your mind later, the path to Calagopus is the same. The detailed comparisons are [Calagopus vs Pterodactyl](/compare/calagopus-vs-pterodactyl) and [Calagopus vs Pelican](/compare/calagopus-vs-pelican), and the [alternatives overview](/compare/) puts all of them, plus AMP, on one page.

## Migrating

- **Pterodactyl 1.x to 2.0:** you install 2.0 into a new directory, migrate the database and swap the two. The panel goes offline while game servers keep running, and 1.x themes and addons don't carry over. See [Pterodactyl's upgrade guide](https://docs.pterodactyl.io/v2/upgrading/upgrading-from-v1).
- **Pterodactyl to Pelican:** Pelican [documents and scripts](https://pelican.dev/docs/guides/migrating-from-pterodactyl/) an in-place move from Pterodactyl 1.11.4 or newer, API keys included. It can't be undone, so take a backup first. Pelican's guide doesn't mention Pterodactyl 2.x as a source.
- **Either to Calagopus:** the [Pterodactyl migration guide](/docs/additional/migrations/pterodactyl) and [Pelican migration guide](/docs/additional/migrations/pelican) cover Docker and standalone installs. Users, servers, nodes, eggs, subusers, schedules, databases and backup records import; API keys are recreated, and each node's Wings binary is replaced.

<CompareFaq />
