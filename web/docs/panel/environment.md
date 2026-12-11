---
title: Environment
description: Reference for every environment variable the Calagopus Panel is configured through, in a .env file or the system environment.
---

# Environment

The Panel is configured through environment variables, either in a `.env` file or directly in the system environment. The Panel looks for the `.env` in the directory you run it from, which for the service is `/etc/calagopus`, so run CLI commands from there too. This page documents every variable.

## REDIS_MODE <Badge type="info" text="Optional" />

How the Panel connects to the Redis/Valkey cache.

- `redis` - Single instance. Also requires `REDIS_URL`.
- `sentinel` - Redis Sentinel cluster for high availability. Also requires `REDIS_SENTINEL_CLUSTER` and `REDIS_SENTINELS`.

Default: `REDIS_MODE=redis`

## REDIS_URL <Badge type="warning" text="Recommended" />

Connection URL for a single Redis/Valkey instance when `REDIS_MODE=redis`.

```plaintext
redis://[:password@]host:port/db_number
```

If unset, the Panel will not connect to Redis and all caching falls back to in-memory (see `APP_USE_INTERNAL_CACHE`). Not recommended for production due to rate-limiting limitations.

## REDIS_SENTINEL_CLUSTER <Badge type="tip" text="Required for sentinel" />

The name of the Redis Sentinel cluster when `REDIS_MODE=sentinel`. Used to identify the master node.

## REDIS_SENTINELS <Badge type="tip" text="Required for sentinel" />

Comma-separated list of Sentinel nodes when `REDIS_MODE=sentinel`. Each node in `host:port` format:

```plaintext
sentinel1.example.com:26379,sentinel2.example.com:26379,sentinel3.example.com:26379
```

## REDIS_KEY_PREFIX <Badge type="info" text="Optional" />

A prefix for every key the Panel writes to Redis, so several Panels can share one Redis/Valkey instance without reading each other's cache, rate limits or locks. Works with both `REDIS_MODE` values. The Panel adds the `::` separator itself, so `REDIS_KEY_PREFIX=panel1` stores keys like `panel1::ratelimit::...`. Unset by default, which keeps keys unprefixed.

```plaintext
REDIS_KEY_PREFIX=panel1
```

All instances in a clustered setup must use the same prefix. Changing the prefix on an existing install leaves the old keys in Redis until they expire. They only hold cached data, rate limit counters and locks, so nothing is lost.

## SENTRY_URL <Badge type="info" text="Optional" />

Sentry DSN for error tracking. Leave unset to disable.

```plaintext
https://<public_key>@sentry.io/<project_id>
```

## SENTRY_TRACING_SAMPLE_RATE <Badge type="info" text="Optional" />

The fraction of requests traced for Sentry performance monitoring, from `0.0` (none) to `1.0` (all). Lower this on busy instances to stay within your Sentry quota. Error reporting is unaffected. Has no effect when `SENTRY_URL` is unset, and the Panel refuses to start if the value is not a number in that range.

Default: `SENTRY_TRACING_SAMPLE_RATE=1.0`

## DATABASE_MIGRATE <Badge type="info" text="Optional" />

Whether the Panel runs database migrations on startup. In a clustered environment with multiple backend instances, set this to `true` on exactly one instance and `false` on the rest to avoid migration conflicts.

Default: `DATABASE_MIGRATE=false`

## DATABASE_URL <Badge type="tip" text="Required" />

PostgreSQL connection URL.

```plaintext
postgresql://username:password@host:port/database_name
```

The provided credentials must have permission to create tables and run migrations.

## DATABASE_URL_PRIMARY <Badge type="info" text="Optional" />

Used in read-replica setups. When set, the Panel uses this URL for writes and `DATABASE_URL` for reads. If unset, all operations use `DATABASE_URL`.

```plaintext
postgresql://username:password@host:port/database_name
```

## DATABASE_WRITE_POOL_SIZE <Badge type="info" text="Optional" />

The maximum number of connections the Panel keeps open to the database it writes to. Defaults to `50`, or `20` when `DATABASE_URL_PRIMARY` is set. Every Panel instance opens its own pool, so PostgreSQL's `max_connections` has to cover all of them.

## DATABASE_READ_POOL_SIZE <Badge type="info" text="Optional" />

The maximum number of connections the Panel keeps open to `DATABASE_URL` for reads. Only used when `DATABASE_URL_PRIMARY` is set.

Default: `DATABASE_READ_POOL_SIZE=50`

## BIND <Badge type="info" text="Optional" />

The IP address the Panel binds to for incoming HTTP requests. Can also be a path to a Unix socket.

Default: `BIND=0.0.0.0`

## PORT <Badge type="info" text="Optional" />

The port the Panel listens on.

Default: `PORT=8000`

## APP_PRIMARY <Badge type="info" text="Optional" />

Designates this instance as the primary in a clustered environment. The primary instance is responsible for background jobs. Set to `false` on all secondary instances.

Default: `APP_PRIMARY=true`

## APP_DEBUG <Badge type="info" text="Optional" />

Enables debug mode with more detailed error messages and logging. Set to `false` in production to avoid exposing sensitive information.

Default: `APP_DEBUG=false`

## APP_REQUEST_LOG_LIMIT <Badge type="info" text="Optional" />

The number of HTTP requests the Panel writes a log line for each second, so a traffic spike cannot bury everything else in the log. Once the budget for a second is spent the remaining requests are counted rather than logged, and the count is reported as a `suppressed N http request log lines (APP_REQUEST_LOG_LIMIT = 250)` line the next time a request gets through. If traffic stops, the summary waits until it resumes. The budget covers the whole process, not each route or client. Set to `0` to log every request. A value that is not a number stops the Panel from starting.

Default: `APP_REQUEST_LOG_LIMIT=250`

## APP_PASSWORD_ALGORITHM <Badge type="info" text="Optional" />

The algorithm the Panel hashes user passwords with.

- `bcrypt` - Uses about 4 KB per hash. Passwords longer than 72 bytes only count their first 72 bytes. Tune with `APP_PASSWORD_BCRYPT_COST`.
- `argon2id` - Memory-hard and uses the whole password, up to the 512 characters the Panel accepts, but every login or SFTP password check allocates `APP_PASSWORD_ARGON2_MEMORY`. Tune with `APP_PASSWORD_ARGON2_MEMORY` and `APP_PASSWORD_ARGON2_ITERATIONS`.

Existing hashes keep working whichever algorithm they were written with. When a user logs in, the Panel rewrites their hash with the current algorithm and parameters, so changing this setting or a cost value takes effect one login at a time. Changing back is safe for the same reason. Use the same values on every Panel instance sharing a database, otherwise each login rewrites the hash back and forth.

::: warning
Panel versions without argon2id support cannot verify argon2id hashes. If you switch to `argon2id` and later downgrade the Panel, every user who logged in after the switch has to reset their password.
:::

Default: `APP_PASSWORD_ALGORITHM=bcrypt`

## APP_PASSWORD_BCRYPT_COST <Badge type="info" text="Optional" />

The bcrypt cost factor when `APP_PASSWORD_ALGORITHM=bcrypt`, between `10` and `16`. Each step doubles the time a hash takes, and cost `12` takes around 170ms on a modern CPU. A value outside the range stops the Panel from starting.

Default: `APP_PASSWORD_BCRYPT_COST=12`

## APP_PASSWORD_ARGON2_MEMORY <Badge type="info" text="Optional" />

The memory in MiB each argon2id hash uses when `APP_PASSWORD_ALGORITHM=argon2id`, between `19` and `1024`. Concurrent hashes share a 1024 MiB budget, so at the default at most 16 can run at once and further logins wait. Independently of the algorithm, no more than twice the number of CPU threads hash at the same time.

Default: `APP_PASSWORD_ARGON2_MEMORY=64`

## APP_PASSWORD_ARGON2_ITERATIONS <Badge type="info" text="Optional" />

The number of argon2id passes over the memory when `APP_PASSWORD_ALGORITHM=argon2id`, between `1` and `16`. Hashing time grows linearly with it.

Default: `APP_PASSWORD_ARGON2_ITERATIONS=3`

## APP_ENABLE_WINGS_PROXY <Badge type="info" text="Optional" />

When enabled, the Panel proxies traffic between users and Wings. This simplifies homelab setups but routes all Wings traffic through the panel, which can be a bottleneck in high-traffic environments. Typically leave this `false` in production.

Default: `APP_ENABLE_WINGS_PROXY=false`

## APP_DISABLE_FRONTEND <Badge type="info" text="Optional" />

When enabled, the Panel stops serving the bundled frontend assets and only exposes the API. Useful when the frontend is hosted separately (e.g. on a CDN or a dedicated web server). Non-API requests will return a 404.

Default: `APP_DISABLE_FRONTEND=false`

## APP_DISABLE_EXTENSION_MANAGEMENT <Badge type="info" text="Optional" />

When enabled, the Panel no longer lets admins install, remove or rebuild extensions from the web interface in the heavy image, and the extensions page hides the management controls. Restarting the panel, viewing build logs, and reading the build status through the web interface or API are blocked too. Installed extensions keep running and can still be turned on or off, and a toggle applies the next time you restart the container. The `panel-rs extensions` CLI inside the container still works, so use this if extension changes should only happen through shell access. The regular images never offer web management, so the variable does nothing there.

Default: `APP_DISABLE_EXTENSION_MANAGEMENT=false`

## APP_USE_DECRYPTION_CACHE <Badge type="info" text="Optional" />

When enabled, decrypted secrets are kept in the Panel process memory for 30 seconds so repeated reads skip the decryption step. They are never written to Redis. Improves performance but means decrypted values stay in memory longer, so weigh it against your threat model before enabling it.

Default: `APP_USE_DECRYPTION_CACHE=false`

## APP_USE_INTERNAL_CACHE <Badge type="info" text="Optional" />

Whether the Panel uses an in-memory cache for frequently accessed data with short TTLs. Reduces Redis load and can significantly improve response times. Consider memory usage on resource-constrained systems.

Default: `APP_USE_INTERNAL_CACHE=true`

## APP_TRUSTED_PROXIES <Badge type="info" text="Optional" />

Comma-separated list of trusted proxy IP addresses or CIDR ranges. Required when running behind a reverse proxy or load balancer, so the Panel uses the correct client IP addresses for logging and rate limiting.

```plaintext
APP_TRUSTED_PROXIES=192.168.178.0/24,10.0.0.0/8
```

Since Panel 1.2.10, spaces around the entries are ignored, and an entry that isn't a valid IP or CIDR stops the Panel from starting with `Invalid APP_TRUSTED_PROXIES value`. Older versions silently dropped such entries, including any written with a space after the comma, so a typo left the proxy untrusted without any warning. The admin [Health](./features/admin/index.md#reverse-proxy) tab shows addresses that look like an untrusted proxy.

## APP_RATELIMIT_IPV6_PREFIX <Badge type="info" text="Optional" />

The prefix length that groups IPv6 addresses into one client for rate limiting, from `0` to `128`. At the default, all addresses in the same `/64` share a limit, because one machine usually gets a whole `/64` and could otherwise dodge the limit by switching addresses. Set `128` to limit each IPv6 address separately. IPv4 clients are always limited per address.

Default: `APP_RATELIMIT_IPV6_PREFIX=64`

## APP_BLOCKED_CIDRS <Badge type="info" text="Optional" />

Comma-separated list of IP ranges the Panel refuses to connect to when it fetches a URL someone supplied through the UI, such as importing an egg from a URL, discovering an OpenID provider, signing in through an OAuth provider (since Panel 1.2.11), importing a user's avatar from an OAuth provider, or syncing an egg repository over git. Hostnames are resolved first and every resulting address is checked, so a name pointing at an internal address is rejected too. A URL that names an IP address directly, such as `http://192.168.1.10/egg.json`, is checked against the same list before any connection is made. This keeps an administrator from using the Panel as a proxy to reach services on its own network.

The default blocks the unspecified and loopback addresses, the private ranges, carrier-grade NAT, link-local, IETF-reserved and benchmarking ranges, multicast, 6to4 and the remaining reserved space:

```plaintext
APP_BLOCKED_CIDRS=0.0.0.0/8,127.0.0.0/8,10.0.0.0/8,100.64.0.0/10,172.16.0.0/12,192.168.0.0/16,169.254.0.0/16,192.0.0.0/24,198.18.0.0/15,224.0.0.0/4,240.0.0.0/4,::/128,::1/128,fe80::/10,fc00::/7,2002::/16,ff00::/8
```

Set your own list if you host an internal egg repository, egg mirror or OAuth provider that the Panel has to reach, remove only the range it lives in, rather than the whole list. Setting the variable to an empty value disables the protection entirely and lets the Panel connect anywhere.

## APP_LOG_DIRECTORY <Badge type="info" text="Optional" />

Directory where the Panel writes log files. Unset by default (logs are not persisted to disk). Set it to a directory writable by the Panel process to enable log files.

## APP_ENCRYPTION_KEY <Badge type="tip" text="Required" />

The encryption key used to protect sensitive data such as tokens. Must be set; the Panel will not start without it. Keep this value secret and do not lose it; rotating it requires re-encrypting all stored secrets.

::: danger Never leak this key
The Panel encrypts its stored secrets with this key: node tokens, database host and DB Agent credentials, server database passwords, backup storage credentials (S3, restic, Proxmox Backup Server), egg repository credentials, OAuth provider secrets, SMTP and S3 storage settings, and users' TOTP secrets. Anyone holding the key and a copy of your database, such as a leaked backup, can decrypt all of them. It also signs the tokens issued during the two-factor login step. Keep it out of version control, screenshots and support chats, and store it separately from your database backups.
:::

## SERVER_NAME <Badge type="info" text="Optional" />

A label for this Panel instance, used for identification in multi-panel setups and Sentry error tracking. When set, it is also shown to users in the footer as "Connected to {name}", which is handy for identifying which backend instance you are talking to. Unset by default.

## AIO_BASE_WINGS_CONFIGURATION <Badge type="info" text="Optional" />

Only used by the all-in-one distribution. Path to a base Wings configuration file (YAML) that the Panel uses as a starting point for the bundled Wings instance. The Panel merges in the generated node UUID and tokens on top of this base. If unset, a minimal configuration is generated in the system temp directory.

## Other Settings

All other Panel settings are configured through the Admin UI after installation and are shared across all instances using the same database. See [Admin settings](./features/admin/settings.md) for every option.
