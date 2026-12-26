---
title: Pterodactyl Alternatives Compared (2026) - Pelican, AMP and Calagopus
description: Pelican, AMP and Calagopus compared as Pterodactyl alternatives in 2026 on licensing, performance, extensions, databases and migration effort, with a verdict.
head:
  - - meta
    - name: robots
      content: index, follow
prev: false
pageClass: compare-page
---

# Pterodactyl Alternatives Compared (2026)

Pterodactyl has been the default self-hosted game server panel since 2015. Its Docker-per-server model, MIT license and huge egg ecosystem are why most alternatives copy its architecture instead of replacing it. Pterodactyl 2.0, released in December 2026, added a first-party extension system, themes and an admin activity log. It still has a single administrator level, supports only MySQL and MariaDB, and offers password and TOTP login in the core panel, so there are still reasons to look around. And if you run 1.x, moving to 2.0 is a migration of its own.

Three projects come up in almost every search for a replacement. **Pelican** is a 2024 fork that keeps Pterodactyl's PHP foundation and modernizes it, and reached 1.0 in December 2026. **AMP** is a commercial, closed-source panel that has been around about as long as Pterodactyl and can run games as native processes. **Calagopus** is a from-scratch rewrite in Rust that keeps the egg format and the panel/daemon split. This page compares all four and matches them to common situations. Calagopus is our project, so where a competitor is the better choice for a given use, we say so.

## The Short Version

- **Stay on Pterodactyl** if your setup works and one level of administrator is enough. It is the most established of the egg-based panels, and 2.0 gives you extensions and themes without leaving the project.
- **Choose Pelican** if you want to stay on PHP/Laravel, keep your existing server without reinstalling it, and mainly want admin roles, OAuth, passkeys and webhooks added to what you already know.
- **Choose AMP** if you run Windows game servers natively, want deep per-game configuration editors, and are fine paying for a proprietary license with an instance cap.
- **Choose Calagopus** if panel performance under many concurrent users matters, you need PostgreSQL, MongoDB, Redis or ClickHouse for game servers, or you want teams, file history, backup browsing and event-driven schedules in the panel.

## At a Glance

Pterodactyl means 2.0 here, Pelican 1.0, AMP 2.8 and Calagopus 1.3.0. The table covers what ships with each panel, not what extensions add.

|                                | Pterodactyl                   | Pelican                            | AMP                                                          | Calagopus                                             |
| ------------------------------ | ----------------------------- | ---------------------------------- | ------------------------------------------------------------ | ----------------------------------------------------- |
| **Language**                   | PHP (Laravel) + Go (Wings)    | PHP (Laravel/Filament) + Go        | C# (.NET)                                                    | Rust (panel and Wings)                                |
| **Origin**                     | Original, 2015                | Pterodactyl fork, 2024             | Original, 2015                                               | Original rewrite, 2025                                |
| **License**                    | MIT                           | AGPL-3.0                           | Proprietary                                                  | MIT                                                   |
| **Price**                      | Free                          | Free                               | Paid, one-time, tiered by instances                          | Free                                                  |
| **Commercial hosting use**     | Allowed                       | Allowed                            | Enterprise Edition required                                  | Allowed                                               |
| **Server isolation**           | Docker per server             | Docker per server                  | Native process or container                                  | Docker per server                                     |
| **Pterodactyl eggs**           | Native                        | Converted on import                | Not used                                                     | Compatible                                            |
| **Extension system**           | First-party PHP and React SDK | First-party PHP plugins            | Yes                                                          | Native Rust extension API                             |
| **Panel database**             | MySQL/MariaDB                 | MySQL, MariaDB, PostgreSQL, SQLite | Built in                                                     | PostgreSQL (read replicas supported)                  |
| **Game-server database types** | MySQL/MariaDB                 | MySQL/MariaDB                      | MySQL/MariaDB, PostgreSQL, MongoDB, Redis (as own instances) | MySQL/MariaDB, PostgreSQL, MongoDB, Redis, ClickHouse |
| **Private server network**     | No                            | No                                 | Not compared                                                 | Encrypted node-to-node tunnel                         |
| **Passkeys / OAuth**           | No / Official extension       | Yes / Yes                          | Yes / OIDC (Advanced and up)                                 | Yes / Yes (any OAuth2/OIDC)                           |
| **Admin roles / audit log**    | No / Yes                      | Yes / Yes                          | Yes / Yes                                                    | Yes / Yes                                             |
| **Teams sharing servers**      | No                            | No                                 | Not compared                                                 | Yes                                                   |
| **Outgoing webhooks**          | No                            | Yes                                | Not compared                                                 | No                                                    |
| **Windows panel host**         | No                            | No                                 | Yes                                                          | Yes                                                   |
| **ARM64**                      | Yes                           | Yes                                | Yes                                                          | Yes                                                   |
| **Importer from Pterodactyl**  | n/a                           | In-place upgrade from 1.x          | No                                                           | Built-in database importer                            |

Feature rows come from the [full feature reference](/docs/about/features) and the three detailed comparisons linked below. "Compatible" for eggs means Pterodactyl's format is read as it is; Pelican converts eggs to its own format when you import them.

## Why People Leave Pterodactyl

Four complaints drive most searches for an alternative. Each candidate solves a different subset of them, and Pterodactyl 2.0 now addresses some too.

**Extensions.** Pterodactyl 1.x has no plugin API. Blueprint fills the gap by patching source files during installation, and its maintainers have limited it to security releases for 1.x. Pterodactyl 2.0 solves this with its own extension SDK and theme system, but 1.x addons and Blueprint extensions have to be rebuilt for it. Pelican and Calagopus also ship their own extension systems; AMP has one too, though it is a different kind of product.

**Panel performance.** The panel is an interpreted PHP application behind PHP-FPM. That is fine for a homelab, but a hosting provider whose customers all open the file manager at once feels it in CPU and memory. Pelican inherits the same runtime. Calagopus's Rust backend is the only one of the three that changes it: the project's [benchmarks](/docs/about/benchmarks) put Calagopus 1.2.11 at between 162x and 583x the panel API throughput of Pterodactyl 1.15.2 under identical CPU limits, depending on the hardware. The ratio is API throughput under concurrent load, not game tick rate, so weigh it by how many people use your panel at the same time. Pterodactyl 2.0 hasn't been benchmarked yet.

**Database and authentication limits.** Pterodactyl supports only MySQL and MariaDB, for the panel and for game servers, and has no passkeys. Single sign-on is an official extension for 2.0. Pelican adds PostgreSQL and SQLite for the panel and OAuth and passkeys for login. Calagopus runs its panel on PostgreSQL, adds passkeys and any OAuth2/OIDC provider with a userinfo endpoint, and provisions PostgreSQL, MongoDB, Redis and ClickHouse as game-server databases through its [database agent](/docs/db-agent/overview). AMP has WebAuthn, and OIDC in its higher editions.

**Administration at scale.** Pterodactyl has one administrator level that can do everything. Version 2.0 records most administrator actions, but there are still no roles and no impersonation. Pelican has roles and an admin activity log. Calagopus has both as well, and adds user impersonation for support and teams for sharing a group of servers.

## The Candidates

### Pelican

Pelican is the lowest-friction move from Pterodactyl 1.x. It started as a fork, it can upgrade an existing Pterodactyl database in place, and the people who know Pterodactyl already know most of Pelican. The interface was rebuilt with Filament, and the fork added OAuth, passkeys, admin roles, webhooks, a plugin system with a catalog built into the panel, and a wider choice of panel databases. The PHP runtime and the MySQL/MariaDB limit for game-server databases did not change. If your problem with Pterodactyl was features rather than performance, Pelican fixes most of it without a rewrite. The license changed from MIT to AGPL-3.0, which matters if you modify the panel and offer it as a service.

Read the detailed [Calagopus vs Pelican](/compare/calagopus-vs-pelican) comparison, or the neutral [Pterodactyl vs Pelican](/compare/pterodactyl-vs-pelican) page if you are deciding between those two.

### AMP

AMP by CubeCoders is the odd one out. It is closed source, licensed by instance count, and can run games as native processes on Windows or Linux as well as in containers. In exchange you get per-game integrations and configuration editors that the egg-based panels cannot match. Personal and community licenses are one-time purchases; reselling hosting needs the Enterprise Edition, which is a subscription. We found no importer from Pterodactyl in AMP 2, so a move means recreating servers by hand. AMP 3, a rewrite that is in beta, can import from some other panels.

Read the detailed [Calagopus vs AMP](/compare/calagopus-vs-amp) comparison.

### Calagopus

Calagopus keeps what works about Pterodactyl, the egg format and the panel/Wings split, and rewrites both halves in Rust. The practical differences are event-driven schedule triggers (crashes, resource thresholds, console output, other schedules), file edit history with diffs, collaborative editing, archive browsing, server console access over SSH, and role-based admin with an audit log. There are eight backup drivers, and on most of them you can browse a backup without restoring it. Servers on different nodes can reach each other over an encrypted private network, and a database explorer browses, edits and queries a server's MySQL or PostgreSQL databases from the panel. Version 1.3.0 adds teams, which give a group of people access to a group of servers through permission presets, along with admin API keys, cancelling a running backup and applying patches to server files. The panel also runs on Windows.

The trade-offs are age and extensions. The first release was June 2025, so the community and third-party extension catalog are smaller than Pterodactyl's, and extensions are compiled into the panel, so installing one means a rebuild. There is no webhook system. A built-in importer reads a Pterodactyl or Pelican database directly, so users, servers, nodes, eggs, subusers, schedules, databases and backup records come across without moving server data.

Read the detailed [Calagopus vs Pterodactyl](/compare/calagopus-vs-pterodactyl) comparison.

## How to Decide

| Your situation                             | Best fit             | Why                                                                                                                                 |
| ------------------------------------------ | -------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Homelab, a few servers, Pterodactyl works  | Stay, or Pelican     | Little to gain from a migration; Pelican if you want OAuth, passkeys and roles on the same stack                                    |
| Community with many subusers and schedules | Calagopus            | Teams, event-driven triggers, file history and collaborative editing                                                                |
| Hosting business on Linux                  | Calagopus or Pelican | Both are free for commercial use; Calagopus if panel load or PostgreSQL/Redis provisioning matters, Pelican if you rely on webhooks |
| Windows-native game servers                | AMP or Calagopus     | AMP runs games as native Windows processes; Calagopus runs the panel on Windows but servers in Docker                               |
| You rely on Blueprint extensions           | Stay on 1.x for now  | Pterodactyl 2.0, Pelican and Calagopus don't run Blueprint; each has its own extension API to rebuild against                       |
| You need commercial support                | AMP                  | The open-source panels are community supported                                                                                      |

## Migration Effort

| From Pterodactyl 1.x to | What moves                                                                                               | What you redo                                                  |
| ----------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| Pterodactyl 2.0         | The whole database, into a new install directory                                                         | Themes, addons and Blueprint extensions                        |
| Pelican                 | The whole database, upgraded in place from 1.11.4 or newer                                               | Wings on each node (scripted), themes and Blueprint extensions |
| AMP                     | Nothing automatically                                                                                    | Every server, by hand                                          |
| Calagopus               | Users, servers, nodes, eggs, subusers, schedules, databases and backup records via the built-in importer | API keys, Wings on each node, Blueprint extensions             |

The Calagopus importer also reads Pterodactyl 2.x and is documented step by step for [Pterodactyl](/docs/additional/migrations/pterodactyl) and [Pelican](/docs/additional/migrations/pelican), including Docker and standalone installs, and you can run both panels side by side while you move nodes one at a time.

## Next Steps

- [Benchmarks and methodology](/docs/about/benchmarks)
- [Full feature reference](/docs/about/features)
- [Install Calagopus](/docs/panel/installation/)

<CompareFaq />
