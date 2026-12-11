---
title: Wings Backup Configurations
description: Set up where the Panel and Wings send server backups, from local disk and S3 to restic, Proxmox Backup Server, Kopia, and filesystem snapshots.
---

# Setting up Backup Configurations

A backup configuration says where server backups are stored: on the node's disk, in an S3 bucket, a restic repository, a Proxmox Backup Server, a Kopia repository, or as a filesystem snapshot.

You create a configuration once and assign it to a **location**, a **node** or a **server**. When a backup is created, the Panel uses the server's configuration, then the node's, then the location's. If none of them has one, the backup fails. So a location-wide default can be overridden for single nodes or servers.

Since Panel 1.2.11, [database backups](../../panel/features/server/backups.md#database-backups) check one more place between the server and the node: the [database agent host](../../panel/features/admin/database-agent-hosts.md#backup-configuration) the managed database runs on. Btrfs and ZFS configurations can't be used for database backups, so they can't be assigned to a database agent host.

## Backup Disks

Each configuration uses one **backup disk**, the backend that stores the data. There are eight:

| Backup Disk               | Stores to                                                                                               | Extra config required                                                                |
| ------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| **Local**                 | The Wings node's local filesystem as a plain tarball                                                    | None                                                                                 |
| **Ddup-Bak**              | The Wings node's local filesystem, deduplicated via [ddup-bak](https://github.com/0x7d8/ddup-bak)       | None                                                                                 |
| **Btrfs**                 | A Btrfs snapshot on the Wings node                                                                      | None (host filesystem must be Btrfs)                                                 |
| **ZFS**                   | A ZFS snapshot on the Wings node                                                                        | None (host filesystem must be ZFS)                                                   |
| **S3**                    | An S3 (or S3-compatible) bucket                                                                         | S3 credentials and bucket details                                                    |
| **Restic**                | A [restic](https://restic.net) repository (any backend restic supports)                                 | Restic repository URL, password, and any backend-specific environment variables      |
| **Proxmox Backup Server** | A [Proxmox Backup Server](https://www.proxmox.com/en/products/proxmox-backup-server/overview) datastore | PBS server URL, datastore, API token, and optionally a server fingerprint            |
| **Kopia**                 | A [Kopia](https://kopia.io) repository, via a running Kopia repository server                           | Kopia server URL, username, repository password, and optionally a server fingerprint |

The four node-local disks (**Local**, **Ddup-Bak**, **Btrfs**, **ZFS**) need no credentials. [`system.backup_directory`](../configuration.md#system-backup-directory) controls the backup storage directory, with a default of `{root_directory}/backups`: `/var/lib/calagopus-wings/backups` on a fresh Linux installation (migrated or custom configurations may use another path). ZFS snapshots remain attached to the server's dataset, with backup metadata stored in the backup directory.

The four remote disks (**S3**, **Restic**, **Proxmox Backup Server** and **Kopia**) need credentials, which the Panel encrypts with its encryption key.

Like **Restic** and **Ddup-Bak**, both **Proxmox Backup Server** and **Kopia** deduplicate at the chunk level. They also deduplicate _incrementally against the previous snapshot of the same server_, so a backup only uploads the chunks that changed since last time. Proxmox Backup Server stores each backup as a `pxar` archive in a PBS datastore; Kopia stores a snapshot in a Kopia repository, reached through a [Kopia repository server](https://kopia.io/docs/repository-server/). Kopia requires the `kopia` binary to be installed on the Wings node; PBS talks to the server over its HTTP API and needs no extra binary.

**Ddup-Bak** is **experimental** and stores deduplicated backups locally without a repository password or a separate initialization step. Fresh Wings configurations use Zstd compression; existing configurations keep their selected format. Set [`system.backups.ddup_bak.compression_format`](../configuration.md#system-backups-ddup-bak-compression-format) to `none`, `deflate`, `gzip`, `brotli`, or `zstd`. See [ddup-bak on GitHub](https://github.com/0x7d8/ddup-bak) for details on the format.

**Btrfs** and **ZFS** store backups as filesystem snapshots and need the matching [disk limiter](../disk-limiters/index.md) on the Wings node, because that's what puts each server on its own subvolume or dataset to snapshot. See the [Btrfs](../disk-limiters/btrfs-subvolume.md) and [ZFS](../disk-limiters/zfs-dataset.md) disk limiter guides for the host-side setup. Servers created before their node switched to `btrfs_subvolume` or `zfs_dataset` can't use these backups until you transfer them off the node and back.

Restoring a Btrfs or ZFS backup copies the files back out of the snapshot. Since Wings 1.2.10 they keep their permissions and modification times. Older versions restored every file as `0644` with the time of the restore, so scripts and binaries lost their execute bit and a server that runs one failed to start with `Permission denied`.

## Browsing Backups from the Client UI

Users can [browse](../../panel/features/server/backups.md#browse) **Ddup-Bak**, **Btrfs**, **ZFS**, **Restic**, **Proxmox Backup Server** and **Kopia** backups in the client UI: open the file tree and download single files or folders without downloading the whole backup.

**Local** backups can only be browsed in an archive format with random access, `zip` or `seven_zip`. With the default `tar_gz` (or any other `tar_*` variant) the whole archive has to be streamed to read anything from it, so browsing is off. To browse local backups, set [`system.backups.wings.archive_format`](../configuration.md#system-backups-wings-archive-format) to `zip` or `seven_zip`.

**S3** backups can't be browsed. They're stored as compressed tarballs and have to be downloaded in full.

## Creating a Backup Configuration

1. Go to [**Admin → Backup Configurations**](../../panel/features/admin/backup-configurations.md#creating-a-configuration) and click **Create**.
2. Fill in the common fields:

| Field                   | Value                                                                                                                                                             |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Name**                | A label, e.g. `Hetzner S3`                                                                                                                                        |
| **Backup Disk**         | One of the disks from the table above                                                                                                                             |
| **Description**         | Optional                                                                                                                                                          |
| **Maintenance Enabled** | Leave off. Turn it on to stop the configuration being used for a while, see [Maintenance Mode](#maintenance-mode)                                                 |
| **Shared**              | Turn on for remote disks that every node can reach. Backups then stay where they are when a server moves to another node, see [Troubleshooting](#troubleshooting) |

3. Fill in the disk-specific fields (see [Disk-specific Settings](#disk-specific-settings) below for S3, Restic, Proxmox Backup Server and Kopia; the node-local disks have no extra fields).
4. Click **Save**.

Before you save, **Test** checks the configuration from a node of your choice. See [Testing a Configuration](#testing-a-configuration).

## Testing a Configuration

The create and edit forms have a **Test** button. Pick a node and click **Run Test**, and that node tries the values currently in the form the way a backup would, so you don't have to save first. The dialog then shows whether the node can use the configuration and how long the check took. If it fails, you also get the error Wings ran into.

| Disk                      | What the test does                                                                                                     |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **Local**, **Ddup-Bak**   | Wings writes a small file to the node's backup directory, then deletes it.                                             |
| **Btrfs**                 | Wings does the same write check and runs `btrfs filesystem df` on the backup and data directories.                     |
| **ZFS**                   | Wings does the same write check and runs `zfs list` on the data directory.                                             |
| **S3**                    | The node uploads a small object under `.calagopus-test/` through a presigned URL, and the panel deletes it afterwards. |
| **Restic**                | Wings runs `restic cat config` against the repository. This checks the password without taking a lock.                 |
| **Proxmox Backup Server** | Wings lists the datastore's backup groups with the API token, inside the namespace if one is set.                      |
| **Kopia**                 | Wings connects to the repository server with the username and password, using a throwaway client config.               |

The test runs on one node. If the configuration is assigned to a location, test a node from each network your backups will come from. For Btrfs and ZFS it only checks the tools and the filesystem; whether each server sits on its own subvolume or dataset is checked when a backup runs. If the node has its own restic password file in its Wings config, backups use the node's repository instead of the configured one, and so does the test. For a full check, run a small backup of a server that uses the configuration.

Testing needs the `backup-configurations.create` or `backup-configurations.update` [admin permission](../../panel/features/dashboard/permissions.md#admin-permissions). Nodes running a Wings version without the test endpoint answer with "this node does not support backup tests" (before Panel 1.2.9: "node's wings version does not support backup tests").

## Removing Saved Provider Settings

Switching **Backup Disk** can leave the previous provider settings saved as additional configurations. On the edit form, use the **X** on an inactive provider section, confirm removal, then click **Save** to persist it. The active provider cannot be removed this way.

Keep old provider settings while backups still depend on them. Removing credentials does not migrate or delete those backups, and can prevent Wings from accessing them.

## Disk-specific Settings

Pick the disk you configured above:

::::tabs
=== S3

Use the **S3** disk for AWS S3, MinIO, Backblaze B2's S3-compatible endpoint, Cloudflare R2, Wasabi, Hetzner Object Storage, or any other S3-compatible provider.

| Field                     | Value                                                                                                                                                                                                            |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Access Key**            | The S3 access key ID                                                                                                                                                                                             |
| **Secret Key**            | The S3 secret access key (encrypted at rest; appears blank on re-edit)                                                                                                                                           |
| **Bucket**                | The bucket name to store backups in                                                                                                                                                                              |
| **Region**                | The S3 region, e.g. `eu-central-1`, `us-east-1`, or whatever your provider specifies                                                                                                                             |
| **Endpoint**              | The full S3 endpoint URL, e.g. `https://s3.eu-central-1.amazonaws.com` or `https://s3.infra.rjns.dev`                                                                                                            |
| **Using path-style URLs** | Turn on for providers that need path-style URLs (`endpoint/bucket/key`) instead of virtual-hosted ones (`bucket.endpoint/key`). MinIO and some self-hosted setups need it; AWS and most managed providers don't. |
| **Part Size**             | Multipart upload chunk size in bytes. `1073741824` (1 GB) works for most providers. Raise it for very large backups on fast links; S3's minimum is 5 MB.                                                         |
| **Compression Type**      | How the backup archive is compressed: **None**, **Gzip**, **XZ**, **Lzip**, **Bzip2**, **LZ4** or **Zstandard**. New configurations start at **Zstandard**.                                                      |

![Create Backup Configuration form with the S3 disk, an example bucket and endpoint, Zstandard compression and path-style URLs on](./images/backup-configurations/s3.webp)

::: info
If you're unsure whether your provider needs **Using path-style URLs**, try it off first. If uploads fail with DNS or certificate errors, turn it on.
:::

Wings tries a streaming upload for server-file S3 backups, then falls back to buffering if the Panel does not support it. Set [`system.backups.s3.streaming`](../configuration.md#system-backups-s3-streaming) to `false` on the node to skip that probe and buffer directly. This setting does not change the database-dump upload path.

=== Restic

Use the **Restic** disk for deduplicated, encrypted backups to any backend restic supports (S3, B2, Azure Blob Storage, Google Cloud Storage, SFTP, a REST server, local disk, etc.). See the [restic backend documentation](https://restic.readthedocs.io/en/stable/030_preparing_a_new_repo.html) for the full list and the repository URL format for each.

An `sftp:` repository makes restic run `ssh` on the node, so the login has to work without a prompt for the user Wings runs as, usually with a key in that user's `~/.ssh`. In the Docker image Wings runs as root inside the container, so `ssh` looks in the container's `/root/.ssh`: bind-mount a directory with the key, `known_hosts` and any `config` there, for example `- "/etc/calagopus-wings/ssh/:/root/.ssh/:ro"` under `volumes` in the compose file. The Wings Docker image ships the OpenSSH client since Wings 1.2.10; with older images, SFTP repositories fail because `ssh` is missing from the container.

| Field                     | Value                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Repository**            | The restic repository URL, e.g. `s3:https://s3.infra.rjns.dev/calagopus-restic`, `b2:bucketname:path/to/repo`, `sftp:user@host:/srv/restic-repo`. Must be at least 3 characters.                                                                                                                                                                                                                       |
| **Retry Lock Seconds**    | How long restic should wait for a repository lock before giving up. `120` is a reasonable default. If a backup, a deletion, or a prune or stats run still fails on a lock, Wings 1.2.6 and newer run `restic unlock` once, which clears only locks restic considers stale (left behind by a crashed or killed process), and retry if that removed any. Locks held by a live process are never touched. |
| **Password**              | The restic repository password. Stored as the `RESTIC_PASSWORD` environment variable and encrypted at rest.                                                                                                                                                                                                                                                                                            |
| **Environment Variables** | Any additional environment variables restic needs for your chosen backend.                                                                                                                                                                                                                                                                                                                             |

![Create Backup Configuration form with the Restic disk, an S3 repository, a retry lock of 120 seconds, and the Prune Jobs section](./images/backup-configurations/restic.webp)

Environment variables are whatever the restic backend requires, within an allowlist that Wings 1.2.7 and newer apply. Wings passes a variable from the panel only if its name starts with `AWS_`, `B2_`, `AZURE_`, `GOOGLE_`, `OS_`, `ST_` or `RESTIC_`, or is `HTTP_PROXY`, `HTTPS_PROXY` or `NO_PROXY` (upper or lower case). Variables that would point restic at files or commands on the node are refused even with an allowed prefix: `RESTIC_PASSWORD_COMMAND`, `RESTIC_PASSWORD_FILE`, `RESTIC_REPOSITORY`, `RESTIC_REPOSITORY_FILE` and their `RESTIC_FROM_` counterparts, `RESTIC_CACHE_DIR`, `AWS_SHARED_CREDENTIALS_FILE`, `AWS_CONFIG_FILE`, `AWS_WEB_IDENTITY_TOKEN_FILE`, `GOOGLE_APPLICATION_CREDENTIALS`, `GOOGLE_EXTERNAL_ACCOUNT_ALLOW_EXECUTABLES`, `AZURE_CONFIG_DIR` and `AZURE_FEDERATED_TOKEN_FILE`. Wings drops any other variable, logs `ignoring disallowed key in panel restic environment` with its name, and runs restic without it. `PATH` is always ignored. Common examples:

| Backend                        | Required environment variables                                                                                                                                                                                                                                                |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| S3, MinIO, R2, Wasabi, Hetzner | `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`                                                                                                                                                                                                                                  |
| Backblaze B2 (native API)      | `B2_ACCOUNT_ID`, `B2_ACCOUNT_KEY`                                                                                                                                                                                                                                             |
| Azure Blob Storage             | `AZURE_ACCOUNT_NAME`, `AZURE_ACCOUNT_KEY` (or `AZURE_ACCOUNT_SAS`)                                                                                                                                                                                                            |
| Google Cloud Storage           | `GOOGLE_ACCESS_TOKEN` (plus `GOOGLE_PROJECT_ID` if restic has to create the bucket). Restic notes these tokens usually expire after an hour, so they don't suit scheduled backups. A service account key file through `GOOGLE_APPLICATION_CREDENTIALS` is refused, see above. |

Refer to the [restic environment variables documentation](https://restic.readthedocs.io/en/stable/040_backup.html#environment-variables) for the complete list.

Restoring a backup onto the server runs `restic dump --archive tar` since Wings 1.2.11, and Wings unpacks that tar stream through the server's filesystem like any other archive. Older versions ran `restic restore` with the server directory as its target, so restic wrote the files itself. If restic fails, the error includes the start of its output.

Deleting a backup only runs `restic forget` for its snapshot. The data it referenced stays in the repository until `restic prune` runs, which **Prune Jobs** schedule. Each job (up to 50 per configuration) has a **Cron Schedule** in six-field form (`second minute hour day month weekday`, e.g. `0 0 3 * * *` for 03:00 daily) and the **Nodes** it runs on. The panel checks every minute and asks each selected node to start the prune in the background; one node per repository is enough, since they all prune the same data.

::: warning Prune jobs before Panel 1.2.7 only dry-run
Panels before 1.2.7 started scheduled prunes with `--dry-run`, so restic only reported what it would remove and nothing was reclaimed. Since Wings 1.2.2 deleting a backup no longer prunes either, so a repository used with an older Panel may have grown; update the Panel, or prune it by hand as described under [Troubleshooting](#troubleshooting).
:::

All environment variable values are encrypted at rest. Secret-looking values (such as `AWS_SECRET_ACCESS_KEY`) are censored when you reopen the configuration. Leave them blank to keep the stored value, or re-enter them to overwrite. Non-secret values (like `AWS_ACCESS_KEY_ID`) are shown as stored.

::: info
Example of a restic configuration pointing at an S3-compatible endpoint:

> - **Repository**: `s3:https://s3.infra.rjns.dev/calagopus-restic`
> - **Retry Lock Seconds**: `120`
> - **Password**: _(your repository password)_
> - **Environment Variables**:
>   - `AWS_ACCESS_KEY_ID`: your access key
>   - `AWS_SECRET_ACCESS_KEY`: your secret key
:::

=== Proxmox Backup Server

Use the **Proxmox Backup Server** disk to store backups in a [Proxmox Backup Server](https://pbs.proxmox.com/docs/) datastore. Each Calagopus backup becomes a PBS snapshot (backup type `host`, backup ID `<prefix>-<server-uuid>`), uploaded as a deduplicated `pxar` archive. Wings authenticates with a PBS [API token](https://pbs.proxmox.com/docs/user-management.html#api-tokens), created in the PBS web UI under **Configuration → Access Control → API Token**.

::: warning Grant permissions to both the user and the token
PBS tokens are created with **Privilege Separation** on by default. A token like that doesn't inherit its user's permissions, and its own permissions are capped by the user's: it can only do what **both** the user and the token are allowed to do. Giving the role to just one of them gets you `HTTP 403` errors from Wings.

Under **Configuration → Access Control → Permissions**, add the same permission twice, once with the user (`calagopus@pbs`) and once with the token (`calagopus@pbs!wings`):

- **Path**: `/datastore/<datastore>`, or `/datastore/<datastore>/<namespace>` if you use a namespace
- **Role**: `DatastorePowerUser`

`DatastoreBackup` alone is enough to create and restore backups but not to delete them, so deleting a backup in the Panel fails. `DatastorePowerUser` adds the prune privilege Wings needs to delete its own snapshots.

If you untick **Privilege Separation** when creating the token, it inherits the user's permissions instead, and only the user needs the permission entry.
:::

| Field                           | Value                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Server URL**                  | The PBS server URL, e.g. `https://pbs.example.com:8007`                                                                                                                                                                                                                                                                                                                                        |
| **Datastore**                   | The name of the PBS datastore to store backups in                                                                                                                                                                                                                                                                                                                                              |
| **Namespace**                   | Optional [namespace](https://pbs.proxmox.com/docs/storage.html#backup-namespaces) within the datastore. Leave blank to use the datastore root.                                                                                                                                                                                                                                                 |
| **Token ID**                    | The API token in the form `user@realm!token-name`, e.g. `calagopus@pbs!wings`                                                                                                                                                                                                                                                                                                                  |
| **Token Secret**                | The secret shown when the token was created (encrypted at rest; appears blank on re-edit)                                                                                                                                                                                                                                                                                                      |
| **TLS Certificate Fingerprint** | Optional. The PBS server's TLS certificate SHA-256 fingerprint (64 hex characters; colons are optional). When set, PBS connections are pinned to this fingerprint. Leave blank to validate the certificate against the Wings node's system trust store instead; only do that if the PBS server presents a certificate from a CA the node already trusts (a self-signed certificate will fail). |
| **Backup ID Prefix**            | Optional prefix for the PBS backup ID. Defaults to `calagopus`. Wings only deletes snapshots whose backup ID matches `<prefix>-<server-uuid>`, so other snapshots in the datastore are never touched.                                                                                                                                                                                          |

![Create Backup Configuration form with the Proxmox Backup Server disk, an example server URL, datastore and token](./images/backup-configurations/pbs.webp)

::: info
You can read the fingerprint from the PBS web UI dashboard (**Show Fingerprint**) or with `proxmox-backup-manager cert info` on the PBS host. Either the colon-separated form (`AB:CD:...`) or the plain 64-character hex string works. PBS generates a self-signed certificate by default, so unless you replaced it with one from a trusted CA, you need the fingerprint.
:::

=== Kopia

Use the **Kopia** disk to store backups in a [Kopia](https://kopia.io) repository. Wings does not connect to the underlying storage directly; instead it talks to a running [Kopia repository server](https://kopia.io/docs/repository-server/) (`kopia server start`), which fronts the actual repository (S3, B2, filesystem, etc.). This means the `kopia` binary must be installed on each Wings node that uses this configuration; Wings shells out to it and keeps its per-repository state (config and cache) under the `.kopia` subdirectory of [`system.backup_directory`](../configuration.md#system-backup-directory).

Backups are created as Kopia snapshots tagged with the backup UUID, deduplicated against the repository. The server's ignored files are kept as an ignore policy on its directory in the repository. Since Wings 1.2.9, Wings reads that policy back first and only rewrites it when the list has changed, because each `policy set` replaces the policy manifest while other snapshots on the repository may be running.

Kopia errors containing `policy not found` or `connection refused` are treated as transient since Wings 1.2.9: Wings retries the snapshot or policy change up to [`system.backups.kopia.retry_limit`](../configuration.md#system-backups-kopia-retry-limit) times, waiting 1, 4, then 9 seconds (plus some jitter) with the default limit of 3. If the ignore policy still can't be updated, Wings 1.2.11 and newer fail the backup with `failed to apply ignore policy for Kopia backup`, so a backup never silently includes files the server's ignore list excludes. Older versions only logged a warning and went ahead. How many files Kopia uploads in parallel is set per node with [`system.backups.kopia.create_threads`](../configuration.md#system-backups-kopia-create-threads). Since Wings 1.2.11, Kopia sends a restore to Wings as a tar stream, which Wings unpacks through the server's filesystem like any other archive. Kopia writes a tar stream with one worker, so [`restore_threads`](../configuration.md#system-backups-kopia-restore-threads) currently has no effect.

Every `kopia` process Wings starts opens its own session on the repository server, and each session makes the server load the repository's whole manifest catalog. Since Wings 1.2.11, Wings therefore checks the repository connection at most once every 5 minutes, and answers backup lookups from one shared snapshot listing per repository that it refreshes after a minute, or when a backup is missing from it. When a lookup fails because the repository server can't be reached, Wings now reports that error instead of treating the backup as missing.

| Field                           | Value                                                                                                                                                                                                                                                                                                                                                                                            |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Kopia Server URL**            | The Kopia repository server URL, e.g. `https://kopia.example.com:51515`                                                                                                                                                                                                                                                                                                                          |
| **Username**                    | The Kopia server username in the form `user@host`, e.g. `wings@node1`. The part after `@` is used as the override hostname when connecting.                                                                                                                                                                                                                                                      |
| **Password**                    | The Kopia server password (encrypted at rest; appears blank on re-edit)                                                                                                                                                                                                                                                                                                                          |
| **TLS Certificate Fingerprint** | Optional. The Kopia server's TLS certificate SHA-256 fingerprint (64 hex characters; colons are optional). When set, the connection is pinned to this fingerprint. Leave blank to validate the certificate against the Wings node's system trust store instead; only do that if the Kopia server presents a certificate from a CA the node already trusts (a self-signed certificate will fail). |
| **Backup Tags**                 | Optional key/value tags (up to 50) added to every snapshot made with this configuration, next to the automatic backup-UUID tag. Use them to group snapshots or target Kopia policies.                                                                                                                                                                                                            |

![Create Backup Configuration form with the Kopia disk, an example server URL, username and password](./images/backup-configurations/kopia.webp)

::: info
The username and password must correspond to a user that the Kopia repository server has been configured to accept (see [configuring allowed users](https://kopia.io/docs/repository-server/#configuring-allowed-users)). The fingerprint is the server's certificate fingerprint, which `kopia server start` prints on startup (and which you pass to clients as `--server-cert-fingerprint`). It is generated self-signed by default, so unless you started the server with a certificate from a trusted CA, you need the fingerprint.
:::
::::

## Assigning a Backup Configuration

A new configuration isn't used until you assign it to a **location**, a **node** or a **server**, or several of them. At backup time the Panel uses the most specific one: server, then node, then location.

### To a Location

1. Go to [**Admin → Locations**](../../panel/features/admin/locations.md#general) and click the location.
2. Set the **Backup Configuration** field to the one you just created and save.

This is the default for every node in the location and every server on them.

### To a Node

1. Go to [**Admin → Nodes**](../../panel/features/admin/nodes.md#general) and click the node.
2. Set the **Backup Configuration** field to the one you want and save.

A node-level assignment overrides whatever the location defines.

### To a Server

1. Go to [**Admin → Servers**](../../panel/features/admin/servers.md#general) and click the server.
2. Set the **Backup Configuration** field and save.

A server-level assignment overrides both the node and the location.

### To a System Backup Policy

A [system backup policy](../../panel/features/admin/system-backup-policies.md) uses the server's configuration by default (**Inherit from Server**). Set its **Backup Configuration** field to write the policy's backups somewhere else.

::: info
A common setup is one restic repository per location (covering most servers) with per-node overrides for specialized hosts, for example a node that backs up to a Btrfs snapshot locally for faster restore, while the rest of the location goes to remote restic.
:::

## Maintenance Mode

**Maintenance Enabled** stops a configuration from being used without deleting it, for example while you rotate credentials, run `restic prune` or `restic check` by hand, or move to a new bucket.

While it's on, every backup that would use the configuration fails. The Panel doesn't fall back to a less specific configuration.

Since Panel 1.2.10, scheduled restic prune jobs also skip a configuration while its maintenance is on, so a manual `restic prune` or `restic check` no longer races a scheduled one.

## Comparing the Disks

| Driver                      | Off-node storage | Deduplicates             | Incremental (changed chunks only) | Browse support                        | Extra node software                                                                                  |
| --------------------------- | ---------------- | ------------------------ | --------------------------------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| **Local**                   | No               | No                       | N/A                               | Only with `zip` or `seven_zip` format | None                                                                                                 |
| **Ddup-Bak** (experimental) | No               | Yes                      | No                                | Yes                                   | None                                                                                                 |
| **Btrfs**                   | No               | No (filesystem snapshot) | N/A                               | Yes                                   | Btrfs [disk limiter](../disk-limiters/index.md)                                                      |
| **ZFS**                     | No               | No (filesystem snapshot) | N/A                               | Yes                                   | ZFS [disk limiter](../disk-limiters/index.md)                                                        |
| **S3**                      | Yes              | No                       | N/A                               | No, full download only                | None                                                                                                 |
| **Restic**                  | Yes              | Yes                      | No                                | Yes                                   | `restic` binary                                                                                      |
| **Proxmox Backup Server**   | Yes              | Yes                      | Yes                               | Yes                                   | None (reached over HTTP)                                                                             |
| **Kopia**                   | Yes              | Yes                      | Yes                               | Yes                                   | `kopia` binary, plus a reachable [Kopia repository server](https://kopia.io/docs/repository-server/) |

A node-local backup is lost if the node is, so use a remote disk for backups that have to survive the node.

## Troubleshooting

::: details S3 backups fail with `failed to initiate multipart upload`, `417 Expectation Failed`, or `SignatureDoesNotMatch` {open}
Usually one of these:

- The bucket name is in **Endpoint** as well as **Bucket**, which doubles it in the request path. **Endpoint** should be the bare service URL.
- The clock on the Wings host or the panel host is off by a few seconds, which breaks request signing. Check `timedatectl` on both.
- The key has no permission on the bucket.

Endpoints with a path, like `https://minio.example.com/s3`, aren't supported. Cloudflare R2 works through its S3 endpoint, not through a custom domain on the bucket.
:::

::: details Restic backups fail with `repository is already locked exclusively`, then succeed on retry {open}
A backup ran while a deletion or prune held the repository's exclusive lock. Since Wings 1.2.7, each node queues operations on a repository: backups and stats runs share it, while deletions and prunes wait until they're alone.

Collisions are still possible between nodes that share a repository, or with restic run by hand:

- Raise **Retry Lock Seconds** on the configuration, so the backup waits instead of failing.
- Schedule prune jobs away from scheduled backups.

A lock left behind by a crashed restic process clears itself on Wings 1.2.6 and newer. On older versions, run `restic unlock` against the repository.
:::

::: details Restic storage keeps growing even though old backups are deleted {open}
Deleting a backup only forgets the snapshot. The data stays until `restic prune` runs. Add a [prune job](#disk-specific-settings) to the configuration; on Panels before 1.2.7 those only did a dry run. To reclaim the space right away, turn on **Maintenance Enabled** for the configuration, run `restic prune` against the repository (and `restic unlock` first if a stale lock is reported), then turn maintenance off.
:::

::: details Restoring a **Shared** restic, Kopia or Proxmox Backup Server backup onto a server on a different node fails with `internal server error`, because Wings answered `backup not found` {open}
Panels before 1.2.8 only let the node that made a backup fetch its repository details, so cross-node restores of shared backups failed. Update the Panel. Reattaching the backup first is no workaround for Proxmox Backup Server, which looks the snapshot up by server.
:::

::: details Restic says the repository doesn't exist {open}
The repository setting points at a directory inside the repository, or at a parent of it. It must be the repository root, the directory that contains `config` and `keys`.
:::

::: details A backup is stuck at "creating" or "deleting" with no way to remove it {open}
Restart Wings. Anything still in progress is marked failed, and failed backups can be deleted. Proxmox Backup Server deletions that got stuck because of missing permissions clear themselves after a while.
:::

::: details Proxmox Backup Server fails with `PBS denied access (HTTP 403)` even though the token has a role on the datastore {open}
With **Privilege Separation** on (the PBS default), a token can only do what both it and its user are allowed to do. Add the permission for the user as well as the token. See [the PBS settings](#disk-specific-settings). Deleting backups also needs `DatastorePowerUser` (or anything with `Datastore.Prune`), not just `DatastoreBackup`.
:::

::: details Backups disappeared after a server transfer or after deleting an old node {open}
Backups belong to the node that made them. When [transferring a server](../../panel/features/admin/servers.md#transfer), select the backups in the transfer dialog, or they stay behind and are lost when that node is deleted. For remote drivers (S3, restic and Kopia), turn on **Shared** on the configuration so every node can see the same backups and a transferred server keeps them without copying anything.

It's off by default, so an existing configuration almost certainly needs the change.
:::

::: details ZFS or Btrfs backups fail with `failed to parse dataset name`, `server volume ... is not its own ZFS dataset`, or `Failed to get ZFS dataset name ...` followed by whatever `zfs list` printed {open}
Snapshot backups need the server to live on its own dataset or subvolume, which means `system.disk_limiter_mode` set to `zfs_dataset` or `btrfs_subvolume` and existing servers converted with `sudo wings migrate-disk-limiter`.

See [Disk Limiters](../disk-limiters/index.md). When Wings runs in a container, it also needs to see the pool: bind-mount the dataset at its real mountpoint and pass `/dev/zfs` through to the container, otherwise `zfs list` fails inside the container and its complaint is what ends up in the error.
:::

::: details Backups drag the server's TPS down {open}
The first snapshot of a server is expensive with any driver, and later ones are incremental. `system.backups.read_limit` and `system.backups.write_limit` throttle the local, S3, restic and Proxmox Backup Server drivers. Kopia, ddup-bak and the ZFS and Btrfs snapshot drivers ignore them.
:::

::: details Large backup downloads fail with a `524` from Cloudflare or a `504` from the proxy {open}
Cloudflare's proxy caps request time and upload size. Serve the node's hostname with the orange cloud off, or download through a hostname that bypasses Cloudflare. See [Cloudflare](../../panel/next-steps/reverse-proxy.md#cloudflare).
:::
