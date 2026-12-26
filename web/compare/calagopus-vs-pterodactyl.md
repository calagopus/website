---
title: Calagopus vs Pterodactyl - Game Server Panel Comparison
description: 'Calagopus and Pterodactyl 2.0 compared: Rust against PHP on performance, features, extensions, and what still differs on Pterodactyl 1.x.'
head:
  - - meta
    - name: robots
      content: index, follow
pageClass: compare-page compare-versus
---

# Calagopus vs Pterodactyl

Pterodactyl has been the default self-hosted game server panel since 2015. Its Docker-based design, MIT license and large egg ecosystem let people run almost any game without building their own container tooling.

Pterodactyl 2.0, released in December 2026, adds a first-party extension SDK, themes, a React admin area and an admin activity log, which closes several of the gaps between the two panels.

Calagopus uses the same design, a web panel talking to a node daemon that runs servers in Docker, but rebuilds both halves in Rust. Starting from scratch also made room for things Pterodactyl still doesn't include, such as admin roles, event-driven schedules and more database types for game servers.

This page compares Calagopus 1.3.0 with Pterodactyl 2.0 and points out where Pterodactyl 1.x differs.

## Quick Summary

|                           | Calagopus            | Pterodactyl 2.0            |
| ------------------------- | -------------------- | -------------------------- |
| **Language**              | Rust                 | PHP (Laravel) + Go (Wings) |
| **First release**         | June 2025            | December 2015              |
| **License**               | MIT                  | MIT                        |
| **Price**                 | Free                 | Free                       |
| **Extension System**      | Native (Rust traits) | Native SDK (PHP and React) |
| **Panel Database**        | PostgreSQL           | MySQL/MariaDB              |
| **Windows Panel Support** | <Yes />              | <No />                     |
| **ARM64 Support**         | <Yes />              | <Yes />                    |

## Which Should You Choose?

::: info Stay on Pterodactyl
If your setup works, you want extensions that install without rebuilding the panel, or its decade of production use and larger community matter more to you than anything below. If you depend on Blueprint extensions, stay on Pterodactyl 1.x, since Blueprint doesn't support 2.0.
:::

::: tip Move to Calagopus
If many people use your panel at the same time, you need PostgreSQL, MongoDB, Redis or ClickHouse for game servers, or you want admin roles, teams, passkeys, file history or event-driven schedules built in.
:::

If you run Pterodactyl 1.x, going to 2.0 is a migration as well, so it's a good moment to compare both options. You install 2.0 into a new directory and migrate the database, and 1.x themes and addons don't carry over.

## Technology and Performance

Pterodactyl's panel is built with PHP and Laravel, while its Go-based Wings daemon handles Docker orchestration on each node. That design has held up through a decade of production use. The PHP side is still an interpreted, request-per-process web stack, which is fine for a panel people open now and then, and less so when it sits between hundreds of concurrent users and the database.

Calagopus uses Rust throughout, including both the panel backend and node daemon. There's no interpreter, garbage collector, or PHP-FPM worker pool to tune. Memory safety is enforced at compile time rather than discovered at runtime.

On identical hardware and under the same CPU limits, Calagopus 1.2.11 serves between **162x and 583x** the panel API throughput of Pterodactyl 1.15.2, depending on the hardware and CPU quota (November 2026). Pterodactyl 2.0 hasn't been benchmarked yet; it still runs on PHP-FPM. The figure is measured on the public settings endpoint under concurrent load, the one scenario both panels answer with real `200`s rather than rate-limit rejections. It says nothing about game-server tick rate or player capacity. The [benchmarks page](/docs/about/benchmarks) provides the full methodology, raw results, and controls for comparing different hardware and CPU-quota configurations.

How much that matters depends heavily on scale. A homelab running four servers for friends probably won't notice much difference in panel request latency. A hosting provider managing hundreds of nodes, on the other hand, sees it in CPU and memory: the panel holds its resting footprint under load where PHP-FPM grows into it, and on the daemon side the file manager's metadata work (directory listings, stat calls) costs several times less CPU per operation, as the [daemon benchmarks](/docs/about/daemon-benchmarks) show.

## Feature Comparison

The tables below are based on the [full feature reference](/docs/about/features) and cover what ships with each panel. Pterodactyl 2.0 also has a marketplace, where third-party extensions fill some of the rows marked No.

::: details What differs on Pterodactyl 1.x?
Pterodactyl 1.x has no native extension system and no admin audit log, so those rows are No there. It organizes eggs into nests, where 2.0 uses tags, and its admin area is a separate, older interface. 1.x was still receiving security fixes in December 2026.
:::

**Platform**

| Feature                          | Calagopus | Pterodactyl |
| -------------------------------- | :-------: | :---------: |
| Free & Open Source               |  <Yes />  |   <Yes />   |
| Native Extension System          |  <Yes />  |   <Yes />   |
| Support for Multiple Nodes       |  <Yes />  |   <Yes />   |
| Extra Allocations                |  <Yes />  |   <Yes />   |
| Mount Management                 |  <Yes />  |   <Yes />   |
| Private Server-to-Server Network |  <Yes />  |   <No />    |
| Per-Server Bandwidth Limits      |  <Yes />  |   <No />    |
| Device Passthrough               |  <Yes />  |   <No />    |
| Bulk Server Transfers            |  <Yes />  |   <No />    |

**Servers and Files**

| Feature                    | Calagopus | Pterodactyl |
| -------------------------- | :-------: | :---------: |
| Live Console               |  <Yes />  |   <Yes />   |
| Resource Usage History     |  <Yes />  |   <No />    |
| File Manager               |  <Yes />  |   <Yes />   |
| File Edit History          |  <Yes />  |   <No />    |
| Archive Browsing Support   |  <Yes />  |   <No />    |
| File Trash Bin             |  <Yes />  |   <No />    |
| SFTP Support               |  <Yes />  |   <Yes />   |
| SSH Console Access         |  <Yes />  |   <No />    |
| Schedule Tasks             |  <Yes />  |   <Yes />   |
| Advanced Schedule Triggers |  <Yes />  |   <No />    |
| Schedule Import/Export     |  <Yes />  |   <No />    |

**Databases**

| Feature                               | Calagopus | Pterodactyl |
| ------------------------------------- | :-------: | :---------: |
| Database Management                   |  <Yes />  |   <Yes />   |
| MySQL/MariaDB Server-Database Support |  <Yes />  |   <Yes />   |
| PostgreSQL Server-Database Support    |  <Yes />  |   <No />    |
| MongoDB Server-Database Support       |  <Yes />  |   <No />    |
| Redis Server-Database Support         |  <Yes />  |   <No />    |
| ClickHouse Server-Database Support    |  <Yes />  |   <No />    |
| In-Panel Database Explorer            |  <Yes />  |   <No />    |

**Backups**

| Feature                      | Calagopus | Pterodactyl |
| ---------------------------- | :-------: | :---------: |
| Backups                      |  <Yes />  |   <Yes />   |
| Backup Browsing Support      |  <Yes />  |   <No />    |
| Advanced Backup Drivers      |  <Yes />  |   <No />    |
| Dynamic Backup Configuration |  <Yes />  |   <No />    |

**Users and Administration**

| Feature                       | Calagopus | Pterodactyl |
| ----------------------------- | :-------: | :---------: |
| User Management               |  <Yes />  |   <Yes />   |
| Subuser Management            |  <Yes />  |   <Yes />   |
| Teams with Permission Presets |  <Yes />  |   <No />    |
| Role Management               |  <Yes />  |   <No />    |
| WebAuthn Authentication       |  <Yes />  |   <No />    |
| Built-in OAuth Login          |  <Yes />  |   <No />    |
| Session Management            |  <Yes />  |   <No />    |
| User Impersonation            |  <Yes />  |   <No />    |
| Admin-Action Audit Log        |  <Yes />  |   <Yes />   |
| Asset Management              |  <Yes />  |   <No />    |
| Editable Email Templates      |  <Yes />  |   <No />    |
| Outgoing Webhooks             |  <No />   |   <No />    |

## How the Extension Systems Differ

Both panels now have a first-party extension system, and both let extensions add backend routes, database migrations, commands, scheduled work, settings and UI, and change the interface that ships with the panel.

**Pterodactyl 2.0** extensions are PHP and React packages. An admin uploads one and enables it, with no rebuild. Extensions can wrap or replace 78 named views covering the login, dashboard, account and server pages; in the admin area they add slots, columns and form fields instead. There is a separate theme system with previews, and an official marketplace.

**Calagopus** extensions are written against Rust traits and compiled into the panel. They can hook the shared UI elements the whole interface is built from and swap out entire pages, including admin pages, and they can call each other through an inter-extension API. Installing one rebuilds the panel, which the `heavy` Docker image does from the admin area with live build logs.

On Pterodactyl 1.x there is no native system. [Blueprint](https://blueprint.zip/), an unofficial project, fills the gap by patching the panel's source files, and its maintainers have limited it to security releases for 1.x. Neither Blueprint nor Pterodactyl 2.0 extensions run on Calagopus, so what they did has to be rebuilt.

## Where Calagopus Goes Further

### File Management

Both panels have a browser-based file manager. Calagopus adds file edit history with diffs, real-time collaborative editing, a trash bin, search by name or content, cross-server file copying, and browsing `.zip` and `.7z` archives without extracting them first. Since 1.3.0 it can also apply git and bsdiff patches to server files.

Pterodactyl's file manager covers the basics but has none of these. Outside the browser, both panels support SFTP, and Calagopus also gives you the server console over SSH.

### Authentication

Pterodactyl supports username-and-password authentication, with optional TOTP-based two-factor authentication. For 2.0 there is also an official [SSO extension](https://github.com/pterodactyl/SSO-Extension) for Discord, GitHub, Google, GitLab, Microsoft and Steam, which signs in users who already have an account.

Calagopus has passwords and TOTP too, and builds in **WebAuthn** for passkeys and hardware security keys, plus **OAuth** sign-in through GitHub, Google, Discord, or any OAuth2/OIDC provider with a userinfo endpoint. Steam sign-in isn't supported. It can also create accounts and assign roles and subuser access based on claims returned during OAuth login.

### Teams

On Pterodactyl, sharing servers means adding each person as a subuser on each server. Calagopus has subusers as well, and 1.3.0 adds teams: you group servers, invite people once, and give each of them a preset of permissions that applies to every server in the team.

### Scheduling

Both panels run cron-style scheduled tasks. Calagopus adds eight more trigger types, including power-state changes, crashes, backup results, sustained resource thresholds, matching console output, and schedules triggered by the outcome of other schedules. It also supports conditional branching within a schedule.

Pterodactyl's scheduler is time-based, so anything more needs an external script that talks to its API.

### Databases

Pterodactyl supports MySQL/MariaDB as a server database. Calagopus adds PostgreSQL, MongoDB, Redis and ClickHouse, and its [database agent](/docs/db-agent/overview) can run each database in its own container. MySQL/MariaDB and PostgreSQL databases can be browsed, edited and queried from the panel.

### Backups

Both panels support scheduled server backups. Pterodactyl stores them on the node or in S3-compatible storage, with one driver for the whole panel. Calagopus has eight backup drivers, including Btrfs/ZFS snapshots, S3-compatible storage, Restic, Kopia, and dedicated Proxmox Backup Server integration.

On Calagopus, administrators can define several named backup targets, pick one per server, node or location, and set backup policies that run across servers. Since 1.3.0, a running backup or restore can be cancelled.

Backups can be browsed without restoring them on the Restic, Kopia, Proxmox Backup Server, Btrfs, ZFS and ddup-bak drivers, and on local backups stored as zip or 7z. S3 backups and the default tar.gz format can't be browsed.

### Administration

Pterodactyl 2.0 added an admin activity log with filters by user, IP and event. Administrator access is still a single on/off flag, so everyone who gets into the admin area can do everything in it.

Calagopus has role-based access control for administrators next to its audit log, plus user impersonation for support, asset management, editable email templates, and admin API keys that aren't tied to one person's account.

## Where Pterodactyl Is Stronger

- **Track record.** Pterodactyl has been in production since December 2015. Calagopus's first release was June 2025.
- **Community.** More guides and answers are written for Pterodactyl, and its extension catalog is larger. The official marketplace listed 249 extensions for 2.0 in December 2026.
- **Installing extensions.** Pterodactyl 2.0 enables an uploaded extension without rebuilding the panel. Calagopus compiles extensions in.
- **Themes.** Pterodactyl 2.0 has a theme system with previews and child themes. On Calagopus, theming is part of the extension API.
- **Large file transfers.** Streaming large file transfers is where Wings currently uses less memory than the Calagopus daemon. The [daemon benchmarks](/docs/about/daemon-benchmarks) chart both.

## Migrating from Pterodactyl

Calagopus has a built-in importer that reads a Pterodactyl 1.x or 2.x database and writes the users, servers, nodes, eggs, subusers, schedules, databases and backup records into a fresh Calagopus installation. Existing user logins continue to work, and server data doesn't need to be moved. Pterodactyl 2.x sorts eggs by tags, so the importer creates matching nests.

API keys aren't imported. Calagopus's API isn't compatible with Pterodactyl's, so integrations need changes and new keys anyway.

For the complete standalone and Docker migration walkthroughs, see the [Pterodactyl migration guide](/docs/additional/migrations/pterodactyl). For a new installation, see [installing Calagopus](/docs/panel/installation/).

<CompareFaq />
