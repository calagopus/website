---
title: Calagopus vs AMP - Game Server Panel Comparison
description: 'Calagopus and CubeCoders AMP compared: a free, open-source, Rust-based panel against a commercial, closed-source C#/.NET platform.'
head:
  - - meta
    - name: robots
      content: index, follow
pageClass: compare-page compare-versus
---

# Calagopus vs AMP

AMP (Application Management Panel) by CubeCoders has been in development since 2014 and works quite differently from the Pterodactyl family. It runs natively on Windows and Linux, can run many applications without containers, and has per-game integrations on top of a server console. In return, AMP is closed source and commercially licensed, priced by the number of game-server instances.

Calagopus is the opposite on licensing: it's MIT-licensed, free at any scale, and uses the same Docker-per-server model as Pterodactyl and Pelican, written from scratch in Rust. The two are different kinds of products, so this page compares them on licensing, architecture and feature depth. It covers Calagopus 1.3.0 and AMP 2.8, the stable release as of December 2026. AMP 3, a full rewrite, is in beta and will change some of what follows.

## Quick Summary

|                           | Calagopus         | AMP                                        |
| ------------------------- | ----------------- | ------------------------------------------ |
| **Language**              | Rust              | C# (.NET)                                  |
| **First release**         | June 2025         | 2015                                       |
| **License**               | MIT (open source) | Proprietary (closed source)                |
| **Price**                 | Free              | Paid, one-time, tiered by instance count   |
| **Reselling Hosting**     | Allowed           | Requires Enterprise Edition (subscription) |
| **Extension System**      | <Yes />           | <Yes />                                    |
| **Windows Panel Support** | <Yes />           | <Yes />                                    |
| **ARM64 Support**         | <Yes />           | <Yes />                                    |

## Which Should You Choose?

::: info Choose AMP
If you run game servers as native Windows processes, want configuration editors built for specific games, or need commercial support, and you're fine paying for a proprietary license with an instance cap.
:::

::: tip Choose Calagopus
If you want a free, open-source panel at any scale, Docker isolation for every server, or to resell hosting without a separate commercial agreement.
:::

## Architecture

Calagopus uses the same basic architecture as Pterodactyl and Pelican: a panel communicates with a Wings node daemon, which runs each game server inside its own Docker container.

AMP can run applications as native processes on the host or inside containers. On Linux it has preferred Podman since version 2.7, with Docker still supported. Docker gives Calagopus per-server isolation by default, while AMP's process model suits operators on Windows and games that have no Linux build.

AMP isn't in our [benchmarking suite](/docs/about/benchmarks), so we don't have a direct throughput comparison like we do for Pterodactyl and Pelican.

## Feature Comparison

The tables below are based on the [full feature reference](/docs/about/features). AMP is closed source, so they only list features we could confirm from CubeCoders' own documentation, release notes, issue tracker or interface texts. Some of them depend on the AMP edition.

**Platform**

| Feature                    | Calagopus |   AMP   |
| -------------------------- | :-------: | :-----: |
| Free & Open Source         |  <Yes />  | <No />  |
| Support for Multiple Nodes |  <Yes />  | <Yes /> |
| Extra Allocations          |  <Yes />  | <Yes /> |
| One-Click Panel Update     |  <No />   | <Yes /> |

**Servers and Files**

| Feature                    | Calagopus |   AMP   |
| -------------------------- | :-------: | :-----: |
| Live Console               |  <Yes />  | <Yes /> |
| File Manager               |  <Yes />  | <Yes /> |
| Archive Browsing Support   |  <Yes />  | <No />  |
| File Trash Bin             |  <Yes />  | <Yes /> |
| SFTP Support               |  <Yes />  | <Yes /> |
| Schedule Tasks             |  <Yes />  | <Yes /> |
| Advanced Schedule Triggers |  <Yes />  | <Yes /> |

**Databases**

| Feature             | Calagopus |   AMP   |
| ------------------- | :-------: | :-----: |
| Database Management |  <Yes />  | <Yes /> |
| MySQL/MariaDB       |  <Yes />  | <Yes /> |
| PostgreSQL          |  <Yes />  | <Yes /> |
| MongoDB             |  <Yes />  | <Yes /> |
| Redis               |  <Yes />  | <Yes /> |

**Backups**

| Feature                 | Calagopus |   AMP   |
| ----------------------- | :-------: | :-----: |
| Backups                 |  <Yes />  | <Yes /> |
| Backup Browsing Support |  <Yes />  | <No />  |

**Users and Administration**

| Feature                 | Calagopus |   AMP   |
| ----------------------- | :-------: | :-----: |
| User Management         |  <Yes />  | <Yes /> |
| Subuser Management      |  <Yes />  | <Yes /> |
| WebAuthn Authentication |  <Yes />  | <Yes /> |
| Built-in OAuth Login    |  <Yes />  | <Yes /> |
| Role Management         |  <Yes />  | <Yes /> |
| Session Management      |  <Yes />  | <Yes /> |
| Admin-Action Audit Log  |  <Yes />  | <Yes /> |

## Where Calagopus Goes Further

### Licensing and Cost

This is the biggest difference between the two.

Calagopus is MIT-licensed and free for personal or commercial use. There are no per-instance fees and no limits on the number of servers or nodes you can operate.

AMP's Standard, Professional, and Advanced editions are one-time purchases that include 5, 15 and 50 instances respectively. Some features depend on the edition: managing several machines needs Professional, and OIDC single sign-on needs Advanced. You can charge players for access to servers you run yourself on any of them, but you can't use them to resell game-server hosting. See the [AMP site](https://cubecoders.com/AMP) for current prices.

Reselling requires AMP Enterprise Edition, which is a subscription. For a hosting business, that matters more than the entry-level price.

### File Management

Both panels have a file manager with a trash bin. On Calagopus you can also browse `.zip` and `.7z` archives, and backups on most drivers (not S3 or the default tar.gz format), without extracting or restoring them first. CubeCoders [said in November 2025](https://github.com/CubeCoders/AMP/issues/844) that this wasn't practical in AMP 2. Calagopus keeps an edit history with diffs, lets several people edit a file at once, and copies files between servers.

AMP has configuration editors built for specific games, so many settings never need a text file.

### Databases

Calagopus attaches databases to a game server. A user creates one from the server's page and gets the credentials, and through the [database agent](/docs/db-agent/overview) that works for MySQL/MariaDB, PostgreSQL, MongoDB, Redis and ClickHouse.

AMP has official templates for MySQL, MariaDB, PostgreSQL, MongoDB and, since December 2026, Redis. Each one runs as an application instance of its own, and you create the users and databases inside it yourself.

### Single Sign-On

AMP added OIDC login in 2025 for its Advanced and Enterprise editions, and can match roles to OIDC groups. Calagopus supports any OAuth2/OIDC provider with a userinfo endpoint at no cost, and claims can assign both roles and access to individual servers. Both panels support WebAuthn.

## Where AMP Is Stronger

- **Per-game management.** AMP integrates deeply with the games it supports and has configuration editors built for specific games, where Calagopus treats every game the same way through eggs.
- **Native Windows game servers.** AMP runs games as native Windows processes. Calagopus runs the panel on Windows, but game servers in Docker.
- **Commercial support.** AMP is a commercial product with priority support on its higher editions. Calagopus is community supported.
- **Panel updates.** AMP can update itself and its instances from the web interface. Calagopus can upgrade its nodes from the panel, but not the panel itself.
- **Track record.** AMP has been in development since 2014 and was released in 2015. Calagopus's first release was June 2025.

## Migrating from AMP

There is no AMP importer like the ones for Pterodactyl and Pelican. AMP's instance model doesn't map cleanly onto Calagopus's nodes and servers, so moving means [installing Calagopus](/docs/panel/installation/) and recreating your servers by hand. For small and medium setups that is manageable.

If AMP's per-game integrations or native Windows processes are central to how you work, that is a good reason to stay on it. The two do different things.

<CompareFaq />
