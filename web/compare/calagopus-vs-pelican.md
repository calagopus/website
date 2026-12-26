---
title: Calagopus vs Pelican Panel - Game Server Panel Comparison
description: 'Calagopus and Pelican Panel compared: Rust against PHP/Laravel on performance, features, and extensibility.'
head:
  - - meta
    - name: robots
      content: index, follow
pageClass: compare-page compare-versus
---

# Calagopus vs Pelican Panel

Pelican started in 2024 as a fork of Pterodactyl and reached version 1.0 in December 2026. The team rebuilt the interface with Filament and added OAuth and passkey login, role-based admin permissions, webhooks, an admin activity log and a first-party plugin system.

Calagopus doesn't build on Pterodactyl's PHP codebase; it was written from scratch in Rust. That gives it a faster runtime, and its extensions are compiled into the panel, where Pelican loads PHP plugins.

This page compares Calagopus 1.3.0 with Pelican 1.0.

## Quick Summary

|                           | Calagopus            | Pelican                            |
| ------------------------- | -------------------- | ---------------------------------- |
| **Language**              | Rust                 | PHP (Laravel)                      |
| **Based on**              | Original rewrite     | Pterodactyl fork                   |
| **First release**         | June 2025            | March 2024                         |
| **License**               | MIT                  | AGPL-3.0                           |
| **Price**                 | Free                 | Free                               |
| **Extension System**      | Native (Rust traits) | Native (PHP plugins)               |
| **Windows Panel Support** | <Yes />              | <No />                             |
| **Panel Database**        | PostgreSQL           | MySQL, MariaDB, PostgreSQL, SQLite |
| **ARM64 Support**         | <Yes />              | <Yes />                            |

## Which Should You Choose?

::: info Stay on Pelican
If you want to keep PHP/Laravel, you need the panel itself on MySQL or SQLite, or you rely on webhooks or plugins from the Pelican Hub.
:::

::: tip Move to Calagopus
If many people use your panel at the same time, you need PostgreSQL, MongoDB, Redis or ClickHouse for game servers, or you want teams, file history, backup browsing and event-driven schedules built in.
:::

## Technology and Performance

Pelican inherited Pterodactyl's PHP/Laravel foundation and has modernized parts of it. The UI now uses Filament, and the panel itself supports PostgreSQL and SQLite in addition to MySQL. Its node daemon is a Go fork of Pterodactyl's Wings with its own additions, such as file search, node diagnostics and creating a new server from a backup.

In Calagopus, both the panel and the node daemon are written from scratch in Rust. There's no PHP interpreter or request-per-process worker pool, and memory safety is enforced at compile time instead of being left to runtime checks.

Under the same CPU limits, Calagopus 1.2.11 serves between **358x and 1552x** the panel API throughput of Pelican 1.0.0-rc.4, depending on the hardware (November 2026). The final Pelican 1.0 release hasn't been benchmarked yet. The figure is measured on the public settings endpoint under concurrent load, the one scenario both panels answer with real `200`s rather than rate-limit rejections. It says nothing about game-server tick rate or player capacity. The [benchmarks page](/docs/about/benchmarks) has the full methodology and raw results, and lets you compare specific panels and hardware.

This only matters once the workload is large enough. A Discord community running a handful of servers won't put much load on either panel. A hosting provider with hundreds of customers online at once is far more likely to notice.

## Feature Comparison

The tables below are based on the [full feature reference](/docs/about/features) and cover what ships with each panel. Plugins from the Pelican Hub fill some of the rows marked No.

**Platform**

| Feature                          | Calagopus | Pelican |
| -------------------------------- | :-------: | :-----: |
| Free & Open Source               |  <Yes />  | <Yes /> |
| Native Extension System          |  <Yes />  | <Yes /> |
| Support for Multiple Nodes       |  <Yes />  | <Yes /> |
| Extra Allocations                |  <Yes />  | <Yes /> |
| Mount Management                 |  <Yes />  | <Yes /> |
| Private Server-to-Server Network |  <Yes />  | <No />  |
| Per-Server Bandwidth Limits      |  <Yes />  | <No />  |
| Device Passthrough               |  <Yes />  | <No />  |
| Bulk Server Transfers            |  <Yes />  | <Yes /> |
| One-Click Panel Update           |  <No />   | <Yes /> |

**Servers and Files**

| Feature                    | Calagopus | Pelican |
| -------------------------- | :-------: | :-----: |
| Live Console               |  <Yes />  | <Yes /> |
| Resource Usage History     |  <Yes />  | <No />  |
| File Manager               |  <Yes />  | <Yes /> |
| File Edit History          |  <Yes />  | <No />  |
| Archive Browsing Support   |  <Yes />  | <No />  |
| File Trash Bin             |  <Yes />  | <No />  |
| SFTP Support               |  <Yes />  | <Yes /> |
| SSH Console Access         |  <Yes />  | <No />  |
| Schedule Tasks             |  <Yes />  | <Yes /> |
| Advanced Schedule Triggers |  <Yes />  | <No />  |
| Schedule Import/Export     |  <Yes />  | <Yes /> |

**Databases**

| Feature                               | Calagopus | Pelican |
| ------------------------------------- | :-------: | :-----: |
| Database Management                   |  <Yes />  | <Yes /> |
| MySQL/MariaDB Server-Database Support |  <Yes />  | <Yes /> |
| PostgreSQL Server-Database Support    |  <Yes />  | <No />  |
| MongoDB Server-Database Support       |  <Yes />  | <No />  |
| Redis Server-Database Support         |  <Yes />  | <No />  |
| ClickHouse Server-Database Support    |  <Yes />  | <No />  |
| In-Panel Database Explorer            |  <Yes />  | <No />  |

**Backups**

| Feature                      | Calagopus | Pelican |
| ---------------------------- | :-------: | :-----: |
| Backups                      |  <Yes />  | <Yes /> |
| Backup Browsing Support      |  <Yes />  | <No />  |
| Advanced Backup Drivers      |  <Yes />  | <No />  |
| Dynamic Backup Configuration |  <Yes />  | <Yes /> |

**Users and Administration**

| Feature                       | Calagopus | Pelican |
| ----------------------------- | :-------: | :-----: |
| User Management               |  <Yes />  | <Yes /> |
| Subuser Management            |  <Yes />  | <Yes /> |
| Teams with Permission Presets |  <Yes />  | <No />  |
| Role Management               |  <Yes />  | <Yes /> |
| WebAuthn Authentication       |  <Yes />  | <Yes /> |
| Built-in OAuth Login          |  <Yes />  | <Yes /> |
| Session Management            |  <Yes />  | <Yes /> |
| Self-Service Account Deletion |  <Yes />  | <Yes /> |
| User Impersonation            |  <Yes />  | <No />  |
| Admin-Action Audit Log        |  <Yes />  | <Yes /> |
| Asset Management              |  <Yes />  | <No />  |
| Editable Email Templates      |  <Yes />  | <No />  |
| Outgoing Webhooks             |  <No />   | <Yes /> |

Pelican has closed many of the gaps between Pterodactyl-based panels and Calagopus: passkeys, OAuth, role management, backup targets and an admin activity log are all there now. The remaining differences are mostly in file management, scheduling, database types, teams and networking.

## How the Extension Systems Differ

Both panels have a first-party extension system that can add routes, database migrations, commands, pages and themes.

**Pelican** plugins are PHP packages. An admin can browse the Pelican Hub from inside the panel and install, update or remove plugins there, with queued jobs handling the work. Plugins can register their own pages, tabs and widgets, and change the forms and tables of many built-in pages.

**Calagopus** extensions are written against Rust traits and compiled into the panel. They can hook or replace the shared UI elements the whole interface is built from, swap out entire pages, and call each other through an inter-extension API. Installing one rebuilds the panel, which the `heavy` Docker image does from the admin area with live build logs. There is no built-in catalog to browse.

## Where Calagopus Goes Further

### File Management

Both panels have a browser-based file manager. Calagopus adds file edit history and a side-by-side diff viewer, real-time collaborative editing, a trash bin, search inside file contents, cross-server file copying, and browsing `.zip` and `.7z` archives without extracting them first. Since 1.3.0 it can also apply git and bsdiff patches to server files.

Pelican's file manager covers uploads, downloads, in-browser editing and search by file name. Outside the browser, both panels support SFTP, and Calagopus also gives you the server console over SSH.

### Authentication

Pelican's login options are close to Calagopus: it supports passkeys, has 11 built-in OAuth providers, and can turn password login off entirely. An official plugin adds generic OIDC providers.

Calagopus supports WebAuthn and OAuth too, and works with any OAuth2/OIDC provider that has a userinfo endpoint, without an extension. Steam sign-in isn't supported, while Pelican has it built in. OAuth claims can also assign a user's role or subuser access. On Pelican, an administrator sets that up by hand.

### Teams

On Pelican, sharing servers means adding each person as a subuser on each server. Calagopus has subusers as well, and 1.3.0 adds teams: you group servers, invite people once, and give each of them a preset of permissions that applies to every server in the team.

### Scheduling

Both panels run scheduled tasks on cron-style triggers. Calagopus adds eight more trigger types, including power-state changes, crashes, backup results, sustained resource thresholds, matching console output, and triggers based on the result of another schedule. It also supports conditional branching within a schedule's steps.

Pelican's scheduler is time-based, with a timezone per schedule. Anything event-driven needs a plugin or an external script that talks to its API. Both panels can export schedules and import them on another server.

### Databases

Pelican's own panel database can use MySQL, MariaDB, PostgreSQL or SQLite, where Pterodactyl requires MySQL or MariaDB.

For databases provisioned **for game servers**, however, Pelican still limits the available options to MySQL/MariaDB.

Calagopus adds PostgreSQL, MongoDB, Redis and ClickHouse as server databases, and its [database agent](/docs/db-agent/overview) can run each database in its own container. MySQL/MariaDB and PostgreSQL databases can be browsed, edited and queried from the panel.

### Backups

Pelican lets administrators define several named backup targets, local or S3, and assign one to each node. It can also create a new server from a backup.

Calagopus has eight backup drivers, including Btrfs/ZFS snapshots, S3-compatible storage, Restic, Kopia, and dedicated Proxmox Backup Server integration. A target can be chosen per server as well as per node or location. Since 1.3.0 a running backup or restore can be cancelled.

Backups can be browsed without restoring them on the Restic, Kopia, Proxmox Backup Server, Btrfs, ZFS and ddup-bak drivers, and on local backups stored as zip or 7z. S3 backups and the default tar.gz format can't be browsed.

## Where Pelican Is Stronger

- **Familiar stack.** Pelican is PHP/Laravel. If you already administer Laravel applications or know Pterodactyl, there is little to relearn.
- **In-place move from Pterodactyl.** Pelican upgrades an existing Pterodactyl 1.x database in place, API keys included.
- **Panel database choice.** Pelican's panel can run on MySQL, MariaDB, PostgreSQL or SQLite. Calagopus's panel needs PostgreSQL.
- **Plugin catalog.** The Pelican Hub listed 134 plugins in December 2026 and can be browsed from inside the panel. Plugins install without a rebuild.
- **Webhooks.** Pelican sends webhooks for panel and server events. Calagopus has no webhook system; a schedule can send an HTTP request, but only for the events schedules react to.
- **Panel updates.** Outside Docker, Pelican can update itself from the dashboard. Calagopus can upgrade its nodes from the panel, but not the panel itself.
- **Track record.** Pelican's first release was March 2024, and its lineage goes back to Pterodactyl. Calagopus's first release was June 2025.

## Migrating from Pelican

Calagopus has a built-in importer that reads a Pelican database and writes the users, servers, nodes, eggs, subusers, schedules, databases and backup records into a fresh Calagopus installation. Existing passwords and authenticator codes keep working, and server data doesn't need to be moved. Passkeys and linked OAuth accounts have to be set up again. The importer doesn't carry over schedule timezones yet, so [check your schedule times](/docs/additional/migrations/pelican) after the import.

API keys aren't imported. Calagopus's API isn't compatible with Pelican's, so integrations need changes and new keys anyway.

For the complete standalone and Docker migration instructions, see the [Pelican migration guide](/docs/additional/migrations/pelican). For a new installation, see [installing Calagopus](/docs/panel/installation/).

<CompareFaq />
