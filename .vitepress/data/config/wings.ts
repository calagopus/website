import { type ConfigDoc, float } from './types.ts';

export const wingsConfigDoc: ConfigDoc = {
  outFile: 'docs/wings/configuration.md',
  sourceFile: '.vitepress/data/config/wings.ts',
  title: 'Configuration',
  pageTitle: 'Wings Configuration',
  description:
    'Reference for every Wings configuration option in config.yml, with defaults, explanations, and a full example file.',
  intro:
    'This page is a reference for all Wings configuration options. The configuration file is located at `/etc/calagopus-wings/config.yml` on Linux (`C:\\ProgramData\\Calagopus-Wings\\config.yml` on Windows).\n\n::: info Migrating from Pterodactyl/Pelican\nIf no `-c`/`--config` flag is passed and `/etc/calagopus-wings/config.yml` doesn\'t exist, Wings automatically looks for a config at `/etc/pterodactyl/config.yml`, then `/etc/pelican/config.yml`, then `./config.yml`, in that order, and uses the first one it finds. This means an existing Pterodactyl or Pelican Wings install keeps working without moving its config file, though it\'s recommended to migrate to the `calagopus-wings` path when convenient.\n:::\n\n## Environment Overrides\n\nWings accepts configuration overrides through environment variables prefixed with `CALAGOPUS_`. Uppercase the key and replace dots with underscores: `api.port` becomes `CALAGOPUS_API_PORT`, and `system.backups.s3.streaming` becomes `CALAGOPUS_SYSTEM_BACKUPS_S3_STREAMING`.\n\n```yaml\nenvironment:\n  CALAGOPUS_API_PORT: "8080"\n  CALAGOPUS_SYSTEM_BACKUPS_S3_STREAMING: "false"\n  CALAGOPUS_ALLOWED_DEVICES: "[/dev/dri/renderD128]"\n```\n\nThis example belongs under the Wings service in Docker Compose. For a native service, set the variables in its service environment. String fields take the value literally; other fields accept YAML values such as `false`, `8080`, or a list. Set a whole map or list when adding entries. Unknown variable names produce a warning and are ignored; invalid values for a recognized option prevent the configuration from loading.\n\nOverrides apply when Wings loads or replaces its configuration, including updates from the Panel, and are saved into `config.yml`. Removing a variable leaves its last saved value in the file; edit the file as well if you want to undo the override.\n\nOn a fresh installation without a configuration file, Wings waits for [pairing with the Panel](./next-steps/configure-node.md). `WINGS_ENROLL_PANEL_URL` and `WINGS_ENROLL_CODE` can enroll it automatically during that first start. These enrollment variables are separate from `CALAGOPUS_` configuration overrides. Pairing and enrollment write `uuid`, `token_id`, `token` and `remote` for you.',
  sections: [
    {
      title: 'Core Configuration',
      options: [
        {
          key: 'debug',
          description: 'Enables debug mode for Wings. When enabled, detailed logs are printed for troubleshooting.',
          default: false,
        },
        {
          key: 'app_name',
          description: 'A human-readable name for this Wings instance used to identify the node in log outputs.',
          default: 'Calagopus',
        },
        {
          key: 'uuid',
          description: 'Unique identifier for this Wings node.',
          required: true,
          example: 'UUID_HERE',
        },
        {
          key: 'token_id',
          description:
            'The identifier half of the credentials Wings uses to validate requests from the Panel. Written by `wings configure`.',
          required: true,
          example: 'TOKEN_ID_HERE',
        },
        {
          key: 'token',
          description:
            'The secret half of the credentials Wings uses to validate requests from the Panel. Must be kept secret. Written by `wings configure`.',
          required: true,
          example: 'TOKEN_HERE',
        },
      ],
    },
    {
      title: 'API Settings',
      options: [
        {
          key: 'api.host',
          description:
            'The IP address Wings binds its internal API to. Alternatively, a Unix socket path can be specified here.',
          default: '0.0.0.0',
        },
        {
          key: 'api.port',
          description: 'The port used by the Wings internal API.',
          default: 8080,
        },
        {
          key: 'api.ssl.enabled',
          description: 'Whether the Wings API is served over HTTPS.',
          default: false,
        },
        {
          key: 'api.ssl.ktls_enabled',
          description:
            "Whether to hand HTTPS connections off to the kernel's TLS implementation (kTLS) once the handshake completes, so the kernel encrypts and decrypts records instead of userspace. This mainly speeds up large file transfers and backup downloads. Linux only, and it requires the `tls` kernel module; Wings probes for kernel support on boot, warns once and stays on userspace TLS if the kernel cannot do it, and falls back per connection when the negotiated cipher suite isn't kTLS compatible. Has no effect unless `api.ssl.enabled` is `true`.",
          default: false,
        },
        {
          key: 'api.ssl.cert',
          description: 'The absolute filesystem path to the SSL certificate file used for API encryption.',
          required: 'SSL',
          example: '',
        },
        {
          key: 'api.ssl.key',
          description: 'The absolute filesystem path to the SSL private key file corresponding to the certificate.',
          required: 'SSL',
          example: '',
        },
        {
          key: 'api.redirects',
          description: 'Custom HTTP redirects for the API server (e.g. `/ → Panel URL`).',
          default: {},
        },
        {
          key: 'api.disable_openapi_docs',
          description: 'Controls the availability of the `/openapi.json` endpoint.',
          default: false,
        },
        {
          key: 'api.disable_remote_download',
          description:
            'Whether to prevent servers from downloading files directly through remote URLs via the file manager or API.',
          default: false,
        },
        {
          key: 'api.remote_download_blocked_cidrs',
          description:
            'A security list of CIDR ranges blocked for remote downloads to prevent SSRF (Server-Side Request Forgery) attacks.',
          default: [
            '0.0.0.0/8',
            '127.0.0.0/8',
            '10.0.0.0/8',
            '100.64.0.0/10',
            '172.16.0.0/12',
            '192.168.0.0/16',
            '169.254.0.0/16',
            '192.0.0.0/24',
            '198.18.0.0/15',
            '224.0.0.0/4',
            '240.0.0.0/4',
            '::',
            '::1',
            'fe80::/10',
            'fc00::/7',
            '2002::/16',
            'ff00::/8',
          ],
        },
        {
          key: 'api.disable_directory_size',
          description: 'Whether to disable the calculation of total directory sizes in the file manager.',
          default: false,
        },
        {
          key: 'api.directory_entry_limit',
          description:
            'The maximum number of files/folders returned in a single `/list-directory` API call (`0` = unlimited).',
          default: 10000,
        },
        {
          key: 'api.send_offline_server_logs',
          description:
            'When enabled, Wings will transmit cached logs from an offline server immediately upon a websocket connection. This only works when containers are not removed on stop.',
          default: false,
        },
        {
          key: 'api.file_search_threads',
          description:
            'The number of concurrent worker threads Wings spawns to crawl and scan through server files during a search request.',
          default: 4,
        },
        {
          key: 'api.file_search_context.max_matches',
          description:
            'The largest number of context blocks per file a search request may ask for. A request above this limit (or asking for `0`) is rejected outright rather than trimmed, so raising it lets clients pull more of each file into a single response.',
          default: 100,
        },
        {
          key: 'api.file_search_context.max_response_size',
          description:
            'The total size (in bytes) of preview context Wings will return across a whole search response. Context blocks are added until the budget is spent; files past it are still listed as matches but come back without preview content and are flagged as truncated. This is the effective ceiling on how large a preview-enabled search response can get.',
          default: 8388608,
        },
        {
          key: 'api.file_copy_threads',
          description:
            'The number of concurrent worker threads allocated for duplicating files and directories within the file manager. Set to `0` to use every available core.',
          default: 4,
        },
        {
          key: 'api.file_delete_threads',
          description:
            "The number of concurrent worker threads used to walk and remove a directory tree. Applies to deleting a directory from the file manager and to wiping a server's volume when it is deleted or reinstalled. Set to `0` to use every available core.",
          default: 2,
        },
        {
          key: 'api.file_decompression_threads',
          description:
            'The number of threads used for extracting archives. Applies to `.tar.xz`, `.tar.lz`, `.zip`, `.ddup`, `.7z`. Set to `0` to use every available core.',
          default: 4,
        },
        {
          key: 'api.file_compression_threads',
          description:
            'The number of threads used for creating archives. Applies to `.tar.xz`, `.tar.lz`, `.zip`, `.ddup`, `.7z`. Set to `0` to use every available core.',
          default: 2,
        },
        {
          key: 'api.file_fingerprint_threads',
          description:
            'The number of files Wings fingerprints in parallel for one request, for checksums from the file manager and the CurseForge hashes mod tooling asks for. Set to `0` to use every available core.',
          default: 4,
        },
        {
          key: 'api.upload_limit',
          description:
            'The maximum file size in `MiB` that can be uploaded through the web-based file manager. `0` means no limit, which is the default from Wings 1.2.6; earlier versions defaulted to `100`, which only affected enrolled or hand-written configs, since configs generated by the Panel always set this key (to `0` since Panel 1.1.1). SFTP uploads are not affected.',
          default: 0,
        },
        {
          key: 'api.max_jwt_uses',
          description:
            'The number of times a single JWT can be used for a download or backup before it is invalidated. This limits how often a temporary access token for a file or backup download can be reused.',
          default: 5,
        },
        {
          key: 'api.request_log_limit',
          description:
            'The number of HTTP requests Wings writes a log line for each second, which keeps a busy node from drowning its own log. Once the budget for a second is spent the remaining requests are counted rather than logged, and the count is reported as a `suppressed N http request log lines (api.request_log_limit = 250)` line the next time a request gets through; if traffic stops, the summary waits until it resumes. The budget covers the whole process, not each route or client. Set to `0` to log every request.',
          default: 250,
        },
        {
          key: 'api.trusted_proxies',
          description:
            'A list of trusted IP addresses from proxy servers (like Cloudflare, NGINX, or a Load Balancer) that Wings uses to resolve the actual IP address of a user using the `X-Forwarded-For` or `X-Real-IP` header.',
          default: [],
        },
      ],
    },
    {
      title: 'Schedule Steps',
      body: 'These options govern the `HTTP Request` step that server schedules can run. The step sends a request to an arbitrary URL from the node, optionally storing the response status and body into schedule variables.',
      options: [
        {
          key: 'api.schedule.steps.http_request.enabled',
          description:
            'Whether servers on this node are allowed to run the `HTTP Request` schedule step at all. When disabled, any schedule reaching such a step fails with an error instead of sending the request.',
          default: true,
        },
        {
          key: 'api.schedule.steps.http_request.requests',
          description:
            'The number of `HTTP Request` steps a single server may execute per rate limit window. Once the limit is hit, further requests fail until the window rolls over.',
          default: 5,
        },
        {
          key: 'api.schedule.steps.http_request.window_seconds',
          description:
            'The length (in seconds) of the rate limit window that `api.schedule.steps.http_request.requests` is counted against. The window is per server and restarts once it elapses.',
          default: 60,
        },
        {
          key: 'api.schedule.steps.http_request.max_response_size',
          description:
            'The maximum size (in bytes) of a response body captured by the step. Only relevant when the step stores the body into a schedule variable; anything past this limit is truncated. This should be kept at or below the 16 KiB schedule variable size limit, since a captured body larger than a variable may hold would fail the step outright.',
          default: 16384,
        },
        {
          key: 'api.schedule.steps.http_request.blocked_cidrs',
          description:
            'A security list of CIDR ranges that `HTTP Request` steps may not connect to, preventing SSRF (Server-Side Request Forgery) attacks against services reachable from the node. Enforced both on the URL host and on every address DNS resolves to, so a public hostname pointing at a private address is blocked as well.',
          default: [
            '0.0.0.0/8',
            '127.0.0.0/8',
            '10.0.0.0/8',
            '100.64.0.0/10',
            '172.16.0.0/12',
            '192.168.0.0/16',
            '169.254.0.0/16',
            '192.0.0.0/24',
            '198.18.0.0/15',
            '224.0.0.0/4',
            '240.0.0.0/4',
            '::',
            '::1',
            'fe80::/10',
            'fc00::/7',
            '2002::/16',
            'ff00::/8',
          ],
        },
      ],
    },
    {
      title: 'System Configuration',
      body: "::: info Path placeholders\n`data`, `diffs_directory`, `vmount_directory`, `log_directory`, `archive_directory`, `backup_directory` and `tmp_directory` accept the `{root_directory}` placeholder in their value. It's substituted with the configured `system.root_directory` every time the path is used, so these default to living under `root_directory` and move together if you repoint it. This is also how a freshly generated `config.yml` writes these values: literally as `{root_directory}/...`, not pre-resolved, so editing `root_directory` alone is enough to relocate everything else that still uses the placeholder. `log_directory` defaults to a fixed, independent path on Unix; see its entry below.\n:::",
      options: [
        {
          key: 'system.root_directory',
          description:
            'This is the root directory where Wings stores its own persistent data (mainly state of servers so it can restore them on restart).',
          default: '/var/lib/calagopus-wings',
          platformDefaults: { windows: 'C:\\ProgramData\\Calagopus-Wings' },
        },
        {
          key: 'system.log_directory',
          description: 'This is the directory where Wings stores its logs.',
          default: '/var/log/calagopus-wings',
          platformDefaults: { windows: '{root_directory}\\logs' },
          notesAfter: [
            {
              type: 'info',
              body: 'Unlike the other directories on this page, `log_directory` defaults to a fixed path on Unix and does **not** move with `root_directory`. On Windows, it defaults to `{root_directory}\\logs` and does follow it.',
            },
          ],
        },
        {
          key: 'system.data',
          description:
            'This is the directory where Wings stores server data. This is the directory that gets bind-mounted to server containers and is where all server files are stored.',
          default: '{root_directory}/volumes',
          platformDefaults: { windows: '{root_directory}\\volumes' },
        },
        {
          key: 'system.diffs_directory',
          description:
            'This is the directory where Wings stores the per-server SQLite databases used by [file history](#system-file-history-enabled) to track diffs/revisions of edited files.',
          default: '{root_directory}/diffs',
          platformDefaults: { windows: '{root_directory}\\diffs' },
        },
        {
          key: 'system.vmount_directory',
          description:
            'This is the directory where Wings stores virtual mounts for servers. Currently mainly used for spoofing hardware UUIDs for containers. This directory **should not** be located on a tmpfs (temporary filesystem).',
          default: '{root_directory}/vmounts',
          platformDefaults: { windows: '{root_directory}\\vmounts' },
        },
        {
          key: 'system.archive_directory',
          description:
            "This is the directory where Wings stores server archives. This is 100% unused in current code and is simply there for compatibility with Pterodactyl's codebase; it may be used in the future.",
          default: '{root_directory}/archives',
          platformDefaults: { windows: '{root_directory}\\archives' },
        },
        {
          key: 'system.backup_directory',
          description:
            'This is the directory where Wings stores server backups. This applies to backups using the `Wings` backup driver; `btrfs` and `zfs` backups also use this directory for snapshots.',
          default: '{root_directory}/backups',
          platformDefaults: { windows: '{root_directory}\\backups' },
        },
        {
          key: 'system.tmp_directory',
          description:
            'This is the directory where Wings stores temporary files, such as the staging directories of installation scripts and binaries it extracts for its own use. Wings empties it on every start, except for the staging directories of installations it is about to resume.',
          default: '{root_directory}/tmp',
          platformDefaults: { windows: '{root_directory}\\tmp' },
          notesAfter: [
            {
              type: 'info',
              title: 'Moved from /tmp',
              body: 'Older versions defaulted to `/tmp/calagopus-wings`. When Wings runs in a container that path is a bind mount, and a host cleaner deleting it left the mount stale, which broke every installation until the container was recreated. A config that still holds `/tmp/calagopus-wings` or `/tmp/pterodactyl` is rewritten to `{root_directory}/tmp` on start, with a warning that the old directory can be removed. If you run Wings with Docker Compose, the separate `/tmp/calagopus-wings` volume is no longer needed.',
            },
          ],
        },
        {
          key: 'system.username',
          description:
            'The operating system user account that the Wings process runs under on the host. In a container, Wings takes it from `WINGS_USERNAME` instead.',
          default: 'calagopus',
        },
        {
          key: 'system.timezone',
          description:
            'The timezone passed into server containers. Generated from `TZ`, then the first line of `/etc/timezone`, then the current local UTC offset. The example uses `+00:00`; the generated value depends on the host. A `TZ` variable on the server takes precedence, then a per-server timezone set in the Panel.',
          example: '+00:00',
        },
        {
          key: 'system.user.rootless.enabled',
          description:
            'Enables rootless container execution, allowing Wings to run containers without requiring root privileges on the host. When enabled, Wings takes `system.username`, `system.user.uid` and `system.user.gid` from the user it runs as and derives `docker.userns_mode` from the container UID/GID below.',
          default: false,
        },
        {
          key: 'system.user.rootless.container_uid',
          description:
            "The UID the server process runs as inside rootless containers. Left at `0` the server runs as container root, which the default rootless mapping already points at the user running Wings; setting it to that user's own UID works too, since Wings derives a matching `docker.userns_mode`. Unlike the other user settings, this one is never filled in automatically.",
          default: 0,
        },
        {
          key: 'system.user.rootless.container_gid',
          description:
            'The GID the server process runs as inside rootless containers. Follows the same rules as `system.user.rootless.container_uid`.',
          default: 0,
        },
        {
          key: 'system.user.uid',
          description:
            'The User ID (UID) on the host system that Wings uses when managing server files. Wings sets this on startup from `system.username`, or from `WINGS_UID` in a container (`988` if unset), so you do not set it yourself.',
          example: 995,
        },
        {
          key: 'system.user.gid',
          description:
            'The Group ID (GID) on the host system that Wings uses when managing server files. Wings sets this on startup from `system.username`, or from `WINGS_GID` in a container (`988` if unset), so you do not set it yourself.',
          example: 985,
        },
        {
          key: 'system.passwd.enabled',
          description:
            'Whether to enable dynamic generation of `/etc/passwd` files inside containers, so usernames resolve correctly.',
          default: false,
          platforms: ['unix'],
        },
        {
          key: 'system.passwd.directory',
          description: 'The absolute filesystem path where Wings generates and stores the dynamic passwd files.',
          default: '/run/calagopus-wings/etc',
          platforms: ['unix'],
        },
        {
          key: 'system.machine_id.enabled',
          description:
            'Controls whether a unique, generated `machine-id` file should be mounted into each server container.',
          default: true,
          platforms: ['unix'],
        },
        {
          key: 'system.disk_check_concurrency',
          description:
            'The number of concurrent allowed disk scans Wings can perform across all servers. This limits the number of simultaneous disk usage checks to prevent excessive background resource consumption on large nodes.',
          default: 2,
        },
        {
          key: 'system.disk_check_interval',
          description:
            'Defines how often (in seconds) Wings performs incremental disk usage checks using inotify. These checks are lightweight and rely on filesystem events rather than scanning the entire disk.',
          default: 150,
        },
        {
          key: 'system.full_disk_check_every',
          description:
            'Number of inotify disk check intervals before performing a full disk scan. Periodic full scans prevent desync between the OS and Wings (e.g. 150s × 4 = 600s / 10 min).',
          default: 4,
        },
        {
          key: 'system.disk_check_use_inotify',
          description:
            'Uses inotify for selective scanning to reduce scanning overhead of large servers. When disabled, Wings will perform a full disk scan every time instead of relying on inotify events. Disabling this can lead to increased CPU and disk usage, especially on servers with large file counts, but may be necessary in environments where inotify is unreliable or unavailable.',
          default: true,
        },
        {
          key: 'system.disk_limiter_mode',
          description:
            'The backend driver used to enforce storage quotas on servers. Available Options:\n\n`none`, `btrfs_subvolume`, `zfs_dataset`, `xfs_quota` or the experimental `fuse_quota`',
          default: 'none',
          notesBefore: [
            {
              type: 'info',
              body: '**Switching between drivers may require additional manual work**. Enabling the quota driver requires specific filesystem support (like `prjquota` on `XFS` or `ext4`) and manual mounting configurations on the host machine. If not configured correctly at the OS level, Wings will fail to start or manage disk limits.',
            },
          ],
        },
        {
          key: 'system.activity_send_interval',
          description:
            'The amount of time (in seconds) that elapses between sending aggregated server activity to the Panel. Wings collects activity over this period and sends it in a single batch.',
          default: 60,
        },
        {
          key: 'system.activity_send_count',
          description:
            'The number of activity events to send per batch to the Panel. This limits how many collected events are transmitted during each interval.',
          default: 100,
        },
        {
          key: 'system.check_permissions_on_boot',
          description:
            'Whether to check and correct file permissions for a server whenever its process is booted. This can cause boot delays if the server has a large amount of files.',
          default: true,
        },
        {
          key: 'system.check_permissions_on_boot_threads',
          description:
            'The number of concurrent threads used to verify and correct file permissions (chown) during the server startup process.',
          default: 4,
        },
        {
          key: 'system.websocket_log_count',
          description:
            'The number of lines to send when a user connects to the server websocket. This provides the initial "backlog" of console history visible in the Panel.',
          default: 150,
        },
        {
          key: 'system.tcp_congestion_control',
          description:
            'The TCP congestion control algorithm applied to the sockets Wings owns: the API listener, the SFTP listener, and the outgoing HTTPS connections used for server transfers and S3 backup uploads (those are routed through a loopback proxy so the algorithm applies to them as well; since Wings 1.2.11, plain `http://` targets bypass the proxy and use the system default). Linux only, and the algorithm has to be available to the kernel: Wings looks it up in `/proc/sys/net/ipv4/tcp_available_congestion_control`, tries `modprobe tcp_<algorithm>` once if it is missing, and keeps the system default with a warning if it still is not there. Set to an empty string to leave congestion control alone entirely.',
          default: 'bbr',
        },
      ],
    },
    {
      title: 'SFTP Configuration',
      options: [
        {
          key: 'system.sftp.enabled',
          description: 'Whether to enable the integrated SFTP (SSH) server.',
          default: true,
        },
        {
          key: 'system.sftp.bind_address',
          description: 'The IP address that the internal SFTP/SSH server binds to.',
          default: '0.0.0.0',
        },
        {
          key: 'system.sftp.bind_port',
          description: 'The port that the internal SFTP/SSH server binds to for incoming connections.',
          default: 2022,
        },
        {
          key: 'system.sftp.read_only',
          description:
            'Whether the SFTP server should operate in read-only mode. If enabled, users can view and download files, but cannot upload, delete, or modify any content.',
          default: false,
        },
        {
          key: 'system.sftp.key_algorithm',
          description: 'The cryptographic algorithm used for generating the SSH host key.',
          default: 'ssh-ed25519',
        },
        {
          key: 'system.sftp.disable_password_auth',
          description: 'If enabled, only SSH key authentication is permitted for SFTP/SSH.',
          default: false,
        },
        {
          key: 'system.sftp.directory_entry_limit',
          description:
            'The maximum number of files and folders returned in a single directory listing. This prevents the SFTP server from hanging when opening folders with massive amounts of data.',
          default: 20000,
        },
        {
          key: 'system.sftp.directory_entry_send_amount',
          description: 'The number of directory entries to send in each response chunk to the SFTP client.',
          default: 500,
        },
        {
          key: 'system.sftp.limits.authentication_password_attempts',
          description:
            'The maximum number of failed password attempts allowed within the cooldown window before the connection is dropped.',
          default: 3,
        },
        {
          key: 'system.sftp.limits.authentication_pubkey_attempts',
          description:
            'The maximum number of failed public key authentication attempts allowed within the cooldown window before the connection is dropped.',
          default: 20,
        },
        {
          key: 'system.sftp.limits.authentication_cooldown',
          description:
            'Cooldown period in seconds once attempts are exceeded. This is a sliding window based on the most recent attempt. (3 failed attempts in 1min = 60s wait time from the last attempt)',
          default: 60,
        },
        {
          key: 'system.sftp.limits.max_connections_per_user',
          description:
            'The maximum number of simultaneous SFTP connections allowed per user account. This prevents a single user from opening too many connections and overwhelming the server.',
          default: 10,
        },
        {
          key: 'system.sftp.limits.max_channels_per_connection',
          description:
            'The maximum number of concurrent channels (e.g., SFTP sessions, shell sessions) allowed within a single SSH connection. This limits the resources consumed by a single connection.',
          default: 10,
        },
        {
          key: 'system.sftp.limits.max_handles_per_channel',
          description:
            'The maximum number of open file handles allowed per channel in the SFTP server. This prevents resource exhaustion from too many open files in a single session.',
          default: 32,
        },
        {
          key: 'system.sftp.limits.max_handles_total',
          description:
            'The maximum total number of open file handles across all channels and connections in the SFTP server. This is a global limit to prevent overall resource exhaustion.',
          default: 1024,
        },
        {
          key: 'system.sftp.shell.enabled',
          description:
            'Determines whether to allow server management and command-line access via the Wings remote shell over SSH.',
          default: true,
        },
        {
          key: 'system.sftp.shell.cli.name',
          description:
            'The name used for the internal CLI tool when accessing a server via the remote shell. This is the command users type (e.g., `.wings help`) to interact with the Wings shell helper.',
          default: '.wings',
        },
        {
          key: 'system.sftp.activity.log_logins',
          description: "Whether successful SFTP logins are recorded and displayed in the server's activity log.",
          default: false,
        },
        {
          key: 'system.sftp.activity.log_file_reads',
          description: "Whether reading or downloading files via SFTP is recorded in the server's activity log.",
          default: false,
        },
      ],
    },
    {
      title: 'Crash Detection',
      body: "An egg can turn crash detection off for its servers or set its own `detect_clean_exit_as_crash`, `timeout` and `clean_exit_codes`, which replace the node's values for those servers.",
      options: [
        {
          key: 'system.crash_detection.enabled',
          description: 'Enables or disables the automatic crash detection system for all servers on the node.',
          default: true,
        },
        {
          key: 'system.crash_detection.detect_clean_exit_as_crash',
          description: 'Whether to treat a clean exit (an exit code listed in `clean_exit_codes`) as a server crash.',
          default: true,
        },
        {
          key: 'system.crash_detection.timeout',
          description:
            'The amount of time in seconds, that Wings waits after a server process stops before determining it has crashed and attempting a restart.',
          default: 60,
        },
        {
          key: 'system.crash_detection.clean_exit_codes',
          description:
            'The exit codes that count as a clean exit. A process killed for running out of memory never exits cleanly, whatever its code.',
          default: [0],
        },
      ],
    },
    {
      title: 'File History Configuration',
      options: [
        {
          key: 'system.file_history.enabled',
          description:
            'Enables or disables the file history tracking system. When enabled, Wings records a diff-based changelog of edits made to server files through the file manager and SFTP, allowing users to view and restore previous versions.',
          default: true,
        },
        {
          key: 'system.file_history.zstd_level',
          description:
            'The [Zstandard](https://github.com/meta/zstd) compression level used when storing snapshots and delta entries in the history database. Higher values produce smaller stored history at the cost of more CPU time. Valid range is `1`–`22`.',
          default: 9,
          notesAfter: [
            {
              type: 'info',
              body: 'Wings 1.2.8 lowered the default from `19` to `9`. Wings writes its defaults into `config.yml`, so an existing node keeps `19` until you change it there.',
            },
          ],
        },
        {
          key: 'system.file_history.anchor_interval',
          description:
            'The number of delta (diff) entries written in a chain before Wings stores a full snapshot (anchor) instead. A lower value creates anchors more frequently, making history reconstruction faster at the cost of more disk space.',
          default: 4,
        },
        {
          key: 'system.file_history.keep_chains',
          description:
            'The number of diff chains to retain per file. Once a new chain is started (after an anchor), older chains beyond this count are pruned. Increasing this retains more history depth.',
          default: 5,
        },
        {
          key: 'system.file_history.file_size_cap',
          description:
            'The maximum size (in bytes) of file content that Wings will read and track through the HTTP file manager. File writes whose pre-write or post-write content exceeds this size are silently skipped and not recorded in history.',
          default: 1048576,
        },
        {
          key: 'system.file_history.per_file_disk_budget',
          description:
            'The maximum amount of disk space (in bytes) that the history database may use for a single file. When exceeded, Wings drops the oldest diff chains for that file until the budget is met.',
          default: 5242880,
        },
        {
          key: 'system.file_history.per_server_disk_budget',
          description:
            'The maximum total disk space (in bytes) that the history database may use across all files for a single server. When exceeded, Wings drops the globally oldest diff chains until the budget is met.',
          default: 209715200,
        },
        {
          key: 'system.file_history.maintenance_interval',
          description:
            'The interval (in seconds) between background maintenance runs that clean up stale history entries and enforce disk budgets.',
          default: 3600,
        },
      ],
    },
    {
      title: 'Crash History Configuration',
      options: [
        {
          key: 'system.crash_history.enabled',
          description:
            "Enables or disables crash history. When enabled, Wings stores the exit code, whether the server was killed for running out of memory, and the last lines of console output every time [crash detection](#system-crash-detection-enabled) counts a stop as a crash. Records are kept in `crash_history.db` inside `system.root_directory`, so the Panel can list a server's past crashes and show the console output that led up to each one. When disabled, nothing is recorded, requests to list or read crashes are refused, and old records are no longer pruned. Data already stored stays in the database file.",
          default: true,
          notesBefore: [
            {
              type: 'info',
              body: 'Added in Wings 1.2.10.',
            },
          ],
        },
        {
          key: 'system.crash_history.lines',
          description:
            'How many lines of console output Wings keeps per crash. `0` stores the crash without any console output.',
          default: 2000,
        },
        {
          key: 'system.crash_history.record_size_cap',
          description:
            "The maximum size (in bytes) of a crash's console output before compression. When the lines exceed it, Wings drops the oldest ones first and marks the crash as truncated. The newest line is always kept, even if it is larger on its own. At most `16777216` (16 MiB) is allowed, otherwise Wings refuses to load the configuration.",
          default: 524288,
        },
        {
          key: 'system.crash_history.zstd_level',
          description:
            'The [Zstandard](https://github.com/meta/zstd) compression level used for the stored console output. Higher values produce smaller records at the cost of more CPU time when a crash is stored.',
          default: 3,
        },
        {
          key: 'system.crash_history.max_records',
          description:
            "The maximum number of crashes kept per server. When a new crash goes over it, the oldest records are dropped. `0` removes the limit. The server's most recent crash is always kept.",
          default: 10,
        },
        {
          key: 'system.crash_history.max_age',
          description:
            'How long (in seconds) a crash record is kept before it is deleted. The default is 30 days. `0` keeps records until another limit removes them.',
          default: 2592000,
        },
        {
          key: 'system.crash_history.per_server_disk_budget',
          description:
            "The maximum disk space (in bytes, after compression) the crash records of a single server may use. When exceeded, Wings drops the oldest records until the budget is met, but always keeps the server's most recent crash. `0` removes the limit.",
          default: 2097152,
          notesAfter: [
            {
              type: 'info',
              body: 'All three limits are applied whenever a crash is stored and once an hour in the background. The hourly run also removes the records of servers that are no longer on the node.',
            },
          ],
        },
        {
          key: 'system.crash_history.capture_timeout',
          description:
            'How long (in seconds) Wings waits to read the console output of a crash. If reading takes longer, the crash is stored with the lines read so far. The limit covers only reading the lines: compressing the log and writing it to the database come after it and have no limit of their own. Wings waits for all of this before it logs the crash activity, runs crash schedules, prints the crash message to the console and decides on the automatic restart, so a slow disk can delay those by more than this value.',
          default: 5,
        },
      ],
    },
    {
      title: 'Resource History Configuration',
      options: [
        {
          key: 'system.resource_history.enabled',
          description:
            "Enables or disables resource history. When enabled, Wings samples every server's power state, CPU, memory, disk and network usage once a second and stores the aggregated values in `resource_history.db` inside `system.root_directory`, so the Panel can chart a server's usage over time. When disabled, nothing is recorded and history requests for the node's servers are refused. Data already stored stays in the database file.",
          default: true,
          notesBefore: [
            {
              type: 'info',
              body: 'Added in Wings 1.2.9.',
            },
          ],
        },
        {
          key: 'system.resource_history.flush_interval',
          description:
            'How often (in seconds) Wings writes the samples it has collected in memory to the history database. A lower value loses less history if Wings stops unexpectedly, at the cost of more frequent disk writes.',
          default: 10,
        },
        {
          key: 'system.resource_history.tiers',
          description:
            "The resolutions history is kept at. Each tier stores one bucket every `step` seconds and drops buckets older than `retention` seconds; a `retention` of `0` keeps them forever. With the defaults, the last hour is kept per second, the last week per 10 seconds, the last year per minute, and everything older per 10 minutes. A history request is answered from the coarsest tier whose `step` still fits within one chart point and whose data reaches back to the start of the requested range. Since Wings 1.2.10, when no such tier has data in the range, for example a short window further back than the finest tiers keep, Wings answers from a coarser tier that does and spreads each of its buckets over the chart points it covers. Older versions returned an empty chart there.\n\nAt most 8 tiers are allowed, every `step` must be at least `1` and unique, and `retention` must be `0` or at least the tier's `step`, otherwise Wings refuses to load the configuration. An empty list stops recording, but unlike `enabled: false`, history requests are still answered, with no data, and the Panel shows **No data recorded in this range**.\n\nA tier added later is filled from the existing finer tiers whose `step` divides its own. A removed tier stops being written, but its data is kept and pruned under its last `retention` until it runs empty.",
          default: [
            { step: 1, retention: 3600 },
            { step: 10, retention: 604800 },
            { step: 60, retention: 31536000 },
            { step: 600, retention: 0 },
          ],
        },
      ],
    },
    {
      title: 'File Collaboration Configuration',
      options: [
        {
          key: 'system.file_collaboration.enabled',
          description:
            "Enables or disables the live file collaboration system. When enabled, multiple users can open and edit the same server file simultaneously through the file manager, seeing each other's changes in real time.",
          default: true,
        },
        {
          key: 'system.file_collaboration.file_size_cap',
          description:
            'The maximum size (in bytes) of a file that can be opened for collaborative editing. Files larger than this cannot be opened in a collaborative session.',
          default: 1048576,
        },
        {
          key: 'system.file_collaboration.max_sessions_per_server',
          description:
            'The maximum number of concurrent collaborative editing sessions (distinct open files) allowed per server.',
          default: 16,
        },
        {
          key: 'system.file_collaboration.max_sessions_per_connection',
          description:
            'The maximum number of concurrent collaborative editing sessions a single websocket connection may subscribe to at once.',
          default: 8,
        },
        {
          key: 'system.file_collaboration.max_editors_per_session',
          description:
            'The maximum number of editors (participants actively editing) allowed to join a single collaborative editing session at once.',
          default: 32,
        },
        {
          key: 'system.file_collaboration.max_cursors_per_connection',
          description:
            'The maximum number of remote cursors a single websocket connection will track across its subscribed collaborative sessions.',
          default: 64,
        },
        {
          key: 'system.file_collaboration.session_grace_period',
          description:
            'The amount of time (in seconds) Wings keeps a collaborative session alive after the last participant leaves before tearing it down. This allows a user to briefly disconnect and rejoin without losing the session state.',
          default: 30,
        },
      ],
    },
    {
      title: 'Websocket Configuration',
      options: [
        {
          key: 'system.websocket.max_message_size',
          description:
            'The maximum size (in bytes) of a single websocket message Wings accepts on a server console connection. A larger message closes the connection instead of being processed.',
          default: 1048576,
        },
        {
          key: 'system.websocket.max_frame_size',
          description:
            'The maximum size (in bytes) of a single websocket frame. A message may be split across multiple frames, so this bounds an individual frame rather than the whole message.',
          default: 1048576,
        },
        {
          key: 'system.websocket.read_buffer_size',
          description:
            'The size (in bytes) of the read buffer allocated for each websocket connection. Raising it lowers the number of reads on busy consoles at the cost of memory per open connection.',
          default: 8192,
        },
        {
          key: 'system.websocket.authentication_timeout',
          description:
            'The amount of time (in seconds) a websocket connection may stay unauthenticated before Wings closes it. It is checked on the same 30 second interval as the connection ping, so the close lands on the first ping past the timeout (`0` = unlimited).',
          default: 60,
        },
        {
          key: 'system.websocket.unauthenticated_connections_per_ip',
          description:
            'The number of websocket connections a single IP address may hold open before sending a valid token. The slot is released the moment a connection authenticates, so this only bounds connections sitting in the pre-authentication state. Connections past the limit are rejected with `429 Too Many Requests` (`0` = unlimited).',
          default: 32,
          notesAfter: [
            {
              type: 'info',
              body: 'Connections are counted against the client IP Wings resolved, so `api.trusted_proxies` has to be correct when Wings sits behind a reverse proxy. Without it every connection is attributed to the proxy and a single busy panel exhausts the limit for everyone.',
            },
          ],
        },
        {
          key: 'system.websocket.max_connections_total',
          description:
            'The maximum number of websocket connections Wings holds open across all servers at once, authenticated or not. Connections past the limit are rejected with `429 Too Many Requests` (`0` = unlimited).',
          default: 0,
        },
      ],
    },
    {
      title: 'Backups Configuration',
      options: [
        {
          key: 'system.backups.write_limit',
          description:
            'The maximum disk write speed (in `MiB/s`) for creating backups. This prevents restoration processes from saturating the disk I/O and slowing down the rest of the node (`0` = unlimited).',
          default: 0,
        },
        {
          key: 'system.backups.read_limit',
          description:
            'The maximum disk read speed (in `MiB/s`) when restoring backups. Prevents backups from slowing down the rest of the node (`0` = unlimited).',
          default: 0,
        },
        {
          key: 'system.backups.compression_level',
          description:
            'Defines the CPU vs. compression ratio. Higher compression saves disk space but uses more CPU (`best_speed` = fastest, `best_compression` = smallest file).',
          values: ['best_speed', 'good_speed', 'good_compression', 'best_compression'],
          default: 'best_speed',
        },
        {
          key: 'system.backups.mounting.enabled',
          description:
            'Allows users to browse and interact with backup contents directly via the File Manager without needing to download them first.',
          default: true,
        },
        {
          key: 'system.backups.mounting.path',
          description: 'The path prefix used for the virtual backup mount (e.g., `.backups/<uuid>`).',
          default: '.backups',
        },
        {
          key: 'system.backups.wings.create_threads',
          description:
            'The number of CPU threads used when compressing local backups. This applies specifically to `.tar.gz`, `.tar.xz`, `.tar.lz`, `.tar.zst`, and `.7z`.',
          default: 4,
        },
        {
          key: 'system.backups.wings.restore_threads',
          description:
            'The number of CPU threads used for extracting local backup archives. This applies specifically to `.tar.xz`, `.tar.lz`, `.zip`, `.ddup` and `.7z`.',
          default: 4,
        },
        {
          key: 'system.backups.wings.archive_format',
          description: 'The compression format used for local backups.',
          values: ['tar', 'tar_gz', 'tar_xz', 'tar_lzip', 'tar_bz2', 'tar_lz4', 'tar_zstd', 'zip', 'seven_zip'],
          default: 'tar_gz',
        },
        {
          key: 'system.backups.s3.create_threads',
          description:
            'The number of CPU threads used when compressing backups for S3 storage. This applies specifically to `.tar.gz`, `.tar.xz`, `.tar.lz` and `.tar.zst`.',
          default: 4,
        },
        {
          key: 'system.backups.s3.streaming',
          description:
            'Whether server-file S3 backups try the streaming endpoint before falling back to a buffered upload. Set to `false` to skip the probe and use buffered uploads directly, for example with a Panel that does not support that endpoint. Database dumps use a separate streaming path and are unaffected.',
          default: true,
        },
        {
          key: 'system.backups.s3.part_upload_timeout',
          description: 'The maximum time (in seconds) to wait for a single part of a multipart upload.',
          default: 7200,
          notesAfter: [
            {
              type: 'info',
              body: 'Before Wings 1.2.9 this was also the total time limit for downloading an S3 backup to restore a server backup or a database backup, so a restore that took longer than this failed. Downloads now have a 30-second connect timeout and no total limit.',
            },
          ],
        },
        {
          key: 'system.backups.s3.retry_limit',
          description:
            'The number of retry attempts for each failed upload part. Since Wings 1.2.11 only network errors, `5xx` responses, `408` and `429` are retried. Any other rejection, such as a `403` from an expired presigned URL, fails the backup straight away, and the error includes the start of the S3 response body. A part accepted without an `ETag` header also fails the backup.',
          default: 10,
        },
        {
          key: 'system.backups.ddup_bak.create_threads',
          description: 'The number of threads used for `ddup-bak` backup creation.',
          default: 4,
        },
        {
          key: 'system.backups.ddup_bak.restore_threads',
          description:
            'The number of threads used for restoring `ddup-bak` backups. Each thread restores one file, so with 4 threads, up to 4 files are restored concurrently.',
          default: 4,
        },
        {
          key: 'system.backups.ddup_bak.compression_format',
          description:
            'Compression for DdupBak backups: `none`, `deflate`, `gzip`, `brotli`, or `zstd`. New configurations default to `zstd`; an existing explicit value such as `deflate` is kept.',
          default: 'zstd',
          values: ['none', 'deflate', 'gzip', 'brotli', 'zstd'],
        },
        {
          key: 'system.backups.restic.repository',
          description:
            'The Restic repository path used for backups. This must already be initialized and can be overridden by the panel.',
          default: '{root_directory}/backups/restic',
          platformDefaults: { windows: '{root_directory}\\backups\\restic' },
          notesBefore: [
            {
              type: 'info',
              body: 'On Calagopus, restic is normally configured through a backup configuration in the panel. If the file at `password_file` exists, Wings uses these local options instead, for every restic backup on the node.',
            },
          ],
        },
        {
          key: 'system.backups.restic.password_file',
          description:
            'The local path to the file containing the Restic repository password used for authentication. This can be overridden by the panel.',
          default: '{root_directory}/backups/restic_password',
          platformDefaults: { windows: '{root_directory}\\backups\\restic_password' },
        },
        {
          key: 'system.backups.restic.retry_lock_seconds',
          description:
            'The amount of time (in seconds) Wings will wait if the Restic repository is locked by another process before failing the backup task. This can be overridden by the panel.',
          default: 60,
        },
        {
          key: 'system.backups.restic.environment',
          description:
            'The environment variables passed to the restic process for authentication and configuration. Every variable except `PATH` is passed through. Panel configuration patches cannot change this key.',
          default: {},
        },
        {
          key: 'system.backups.kopia.create_threads',
          description:
            "The number of files Kopia uploads in parallel when creating a server backup, passed to `kopia snapshot create` as `--parallel`. `0` leaves the flag off and uses Kopia's own default.",
          default: 0,
          notesBefore: [
            {
              type: 'info',
              body: 'The `system.backups.kopia` options were added in Wings 1.2.9.',
            },
          ],
        },
        {
          key: 'system.backups.kopia.restore_threads',
          description:
            'The number of files Kopia restores in parallel when a backup is restored onto a server, passed to `kopia restore` as `--parallel`. Since Wings 1.2.11 a restore streams the snapshot out as a tar archive (`--mode tar`), and Kopia restores to a tar stream with a single worker whatever this is set to, so the value currently has no effect.',
          default: 8,
        },
        {
          key: 'system.backups.kopia.retry_limit',
          description:
            'How many times Wings retries a Kopia snapshot or ignore-policy change that failed with a transient error (`policy not found` or `connection refused`). The wait before retry `n` is `n²` seconds plus up to 30% jitter. Set to `0` to fail on the first error.',
          default: 3,
        },
        {
          key: 'system.backups.btrfs.restore_threads',
          description:
            'The number of threads used for restoring Btrfs snapshots. Each thread processes one file, so with 4 threads, up to 4 files are restored concurrently.',
          default: 4,
        },
        {
          key: 'system.backups.btrfs.create_read_only',
          description: 'Whether to create read-only snapshots to prevent data modification after the backup is taken.',
          default: true,
        },
        {
          key: 'system.backups.zfs.restore_threads',
          description:
            'The number of threads used for restoring ZFS snapshots. Each thread processes one file, so with 4 threads, up to 4 files are restored concurrently.',
          default: 4,
        },
        {
          key: 'system.backups.pbs.create_threads',
          description:
            'The number of threads used when creating Proxmox Backup Server (PBS) backups. Each thread processes one file concurrently while the backup is being uploaded.',
          default: 4,
        },
        {
          key: 'system.backups.pbs.download_concurrency',
          description:
            'The number of chunks downloaded concurrently when restoring a Proxmox Backup Server (PBS) backup.',
          default: 4,
        },
      ],
    },
    {
      title: 'Transfers',
      options: [
        {
          key: 'system.transfers.download_limit',
          description: 'The download rate limit for transfers in MiB/s (`0` = unlimited).',
          default: 0,
        },
      ],
    },
    {
      title: 'Docker Configuration',
      options: [
        {
          key: 'docker.socket',
          description: 'The path to the Docker daemon socket or HTTP address.',
          default: '/var/run/docker.sock',
          platformDefaults: { windows: '//./pipe/docker_engine' },
        },
        {
          key: 'docker.server_name_in_container_name',
          description:
            "Whether to include the server's name within the Docker container name for easier identification in tools like `docker ps`.",
          default: false,
        },
        {
          key: 'docker.delete_container_on_stop',
          description:
            'When enabled, containers are deleted as soon as a server stops, is killed, or crashes. This significantly reduces long-term CPU/resource overhead.',
          default: true,
        },
        {
          key: 'docker.network.interface',
          description: 'The specific IP interface used for the Docker network bridge.',
          default: '172.18.0.1',
        },
        {
          key: 'docker.network.disable_interface_binding',
          description: 'Whether to disable binding containers to a specific network interface on the host.',
          default: false,
        },
        {
          key: 'docker.network.dns',
          description: 'The list of DNS servers used by containers for name resolution.',
          default: ['1.1.1.1', '1.0.0.1'],
        },
        {
          key: 'docker.network.dns_options',
          description:
            "Resolver options (as used in `/etc/resolv.conf`'s `options` line) applied to containers alongside `docker.network.dns`.",
          default: ['ndots:0', 'timeout:2', 'attempts:3', 'single-request-reopen'],
        },
        {
          key: 'docker.network.name',
          description: 'The name of the Docker network used by Wings to manage container communication.',
          default: 'calagopus_nw',
        },
        {
          key: 'docker.network.ispn',
          description:
            'The flag that determines if the Docker network used by Wings is "internal", meaning it has no access to the external internet.',
          default: false,
        },
        {
          key: 'docker.network.driver',
          description: 'The Docker network driver used for the container network (e.g. `bridge`).',
          default: 'bridge',
        },
        {
          key: 'docker.network.mode',
          description:
            'The network mode containers are attached to, passed to the Docker daemon as-is. This should match `docker.network.name`; if `name` is changed without changing `mode`, Wings warns on startup that containers are being attached to a network that does not exist. Also accepted under the legacy key `network_mode`.',
          default: 'calagopus_nw',
        },
        {
          key: 'docker.network.is_internal',
          description:
            'Whether to mark the network as internal-only, restricting containers from accessing the outside internet.',
          default: false,
        },
        {
          key: 'docker.network.enable_icc',
          description:
            'Enables Inter-Container Communication, allowing containers on the same network to talk to one another.',
          default: true,
        },
        {
          key: 'docker.network.network_mtu',
          description: 'Sets the Maximum Transmission Unit (MTU) size for the container network.',
          default: 1500,
        },
        {
          key: 'docker.network.interfaces.v4.enabled',
          description:
            'Whether to enable IPv4 on the Docker network bridge. At least one of `docker.network.interfaces.v4.enabled` and `docker.network.interfaces.v6.enabled` must stay `true`; Wings refuses to create the network if both are disabled.',
          default: true,
        },
        {
          key: 'docker.network.interfaces.v4.subnet',
          description: 'The IPv4 subnet range used by the Docker network.',
          default: '172.18.0.0/16',
        },
        {
          key: 'docker.network.interfaces.v4.gateway',
          description:
            'The IPv4 gateway address for the Docker network. This will automatically be incremented if the address is already in use by another network on the host.',
          default: '172.18.0.1',
        },
        {
          key: 'docker.network.interfaces.v6.enabled',
          description:
            'Whether to enable IPv6 on the Docker network bridge. At least one of `docker.network.interfaces.v4.enabled` and `docker.network.interfaces.v6.enabled` must stay `true`; Wings refuses to create the network if both are disabled.',
          default: true,
        },
        {
          key: 'docker.network.interfaces.v6.subnet',
          description: 'The IPv6 subnet range used by the Docker network.',
          default: 'fdba:17c8:6c94::/64',
        },
        {
          key: 'docker.network.interfaces.v6.gateway',
          description: 'The IPv6 gateway address for the Docker network.',
          default: 'fdba:17c8:6c94::1011',
        },
        {
          key: 'docker.firewall.backend',
          description:
            'Which backend Wings uses to apply per-server firewall rules on the host.\n\n- `auto`: pick a backend on boot. Wings prefers `nftables`, falls back to `iptables`, and uses the helper container when it runs inside a container that has its own network namespace.\n- `nftables`: run `nft` directly on the host.\n- `iptables`: run `iptables` directly on the host.\n- `container`: run `nft` through a helper container started from the Wings image, named `calagopus-wings-firewall-` followed by the first 12 characters of the ID of the Wings container (`calagopus-wings-firewall` before Wings 1.2.8). Use this when Wings runs as a container without host networking, where rules applied in its own network namespace would never see server traffic.\n- `disabled`: never apply rules.',
          default: 'auto',
          notesAfter: [
            {
              type: 'warning',
              body: 'Server firewalls are Linux only, and are not supported with a rootless container engine, because published port traffic does not traverse the host netfilter forward path there.\n\nWhen no backend ends up usable (an unsupported platform, a rootless engine, neither `nft` nor `iptables` present, or a helper container that fails to start), a server that has firewall rules configured refuses to start rather than running unprotected. Set this to `disabled` to start such servers anyway, in which case Wings logs a warning per server and leaves its rules unapplied.\n\nThe `container` backend runs `nft` out of the Wings image itself, so that image has to carry the binary. The official Wings and All-in-One images do; a custom image may not, and Wings then reports that `nft` is missing from the image the helper container runs.',
            },
          ],
        },
        {
          key: 'docker.firewall.source_file_max_entries',
          description:
            'The maximum number of entries Wings loads from the source file of a firewall rule. A file holding more than this is rejected as a whole, and the rule keeps the entries it last loaded.',
          default: 10000,
        },
        {
          key: 'docker.firewall.source_file_max_bytes',
          description:
            'The maximum size (in bytes) of the source file of a firewall rule. A file larger than this is rejected as a whole, and the rule keeps the entries it last loaded.',
          default: 1048576,
        },
        {
          key: 'docker.bandwidth.backend',
          description:
            "How Wings enforces the per-server upload and download limits set in the Panel. Limits are applied inside each server's network namespace with `tbf` and `fq_codel`: upload on the container's interface, download through an `ifb` device named `wings-dl` that Wings creates inside the container. They are applied when the server starts and updated live when its limits change, without a restart.\n\n- `auto`: `local` when Wings runs on the host, or in a container that shares the host PID namespace and holds `CAP_NET_ADMIN` and `CAP_SYS_ADMIN`. Otherwise `container`. With `system.user.rootless.enabled` on, the capabilities are not checked.\n- `local`: Wings applies the limits itself. Rootful Wings needs `CAP_NET_ADMIN` and `CAP_SYS_ADMIN`, which it has when it runs as root on the host. Rootless Wings needs user namespaces (`/proc/sys/user/max_user_namespaces` above `0`). Wings in a container without the host PID namespace cannot reach server network namespaces, so limits are unavailable with this backend there.\n- `container`: Wings starts a helper container, named `calagopus-wings-bandwidth-` followed by the first 12 characters of the ID of the Wings container (`calagopus-wings-bandwidth` before Wings 1.2.8), from its own image with the host PID namespace, no network, and `NET_ADMIN` and `SYS_ADMIN`, and applies the limits through it. Only works when Wings itself runs as a container on the Docker engine it manages, and not with rootless container engines.\n- `disabled`: limited servers start without their limits, and Wings logs a warning for each one.",
          default: 'auto',
          values: ['auto', 'local', 'container', 'disabled'],
          notesAfter: [
            {
              type: 'warning',
              body: "Bandwidth limits are Linux only. The Wings Docker Compose file shares the host PID namespace (`pid: host`) since Wings 1.2.6, but the Wings container does not hold `CAP_NET_ADMIN` or `CAP_SYS_ADMIN`. Wings 1.2.8 and newer check for those capabilities and `auto` uses the helper container. On Wings 1.2.6 and 1.2.7, `auto` picks `local` there and limits stay unavailable, so set this option to `container`. Adding `cap_add: [NET_ADMIN, SYS_ADMIN]` to the `wings` service gives Wings the same privileges as the helper container instead, and `auto` then picks `local`. An older Compose file without `pid: host` gets the helper container through `auto`.\n\nEach Wings container gets its own helper, so several Wings containers can share one Docker engine. On startup Wings removes its own old helper, helpers left behind by a Wings container that is gone or no longer running, and the unsuffixed helper older versions created. The firewall helper works the same way.\n\nThe Panel shows the reason on the server's limit fields when a node can't apply limits, and refuses to save a non-zero limit there, including when this option is `disabled`. A limited server needs a bridge network with exactly one interface; `host`, `none` and `container:` network modes are rejected, as is a server container granted `NET_ADMIN`, `NET_RAW` or `SYS_ADMIN`. If limits are unavailable or shaping fails when a limited server starts, the start fails rather than running the server unthrottled. Set this option to `disabled` to start such servers without their limits.",
            },
            {
              type: 'info',
              body: 'This option replaced `docker.bandwidth.enabled` in Wings 1.2.6. On startup Wings turns `enabled: false` into `backend: disabled`, drops the old key from `config.yml`, and logs `migrated docker.bandwidth.enabled to docker.bandwidth.backend`.',
            },
          ],
        },
        {
          key: 'docker.domainname',
          description: 'The domain name assigned to containers, useful for internal networking resolution.',
          default: '',
        },
        {
          key: 'docker.registries',
          description:
            "The Docker registry authentication configurations used for pulling private images, keyed by registry hostname, optionally followed by a path such as `ghcr.io/my-org`. Each entry needs a `username` and a `password`. Since Wings 1.2.11 the host has to equal the image's registry host exactly (ignoring case, port included), a path has to end at a path segment of the image name, and when several keys match, the longest one wins. An image without a registry host, such as `ubuntu:latest` or `myuser/image`, never gets credentials, so write Docker Hub images as `docker.io/myuser/image`. Older versions matched any image whose name started with the key, so `ghcr.io` also sent its credentials to `ghcr.io.example.com`.",
          default: {},
        },
        {
          key: 'docker.registry_image_fetch_cache.enabled',
          description:
            'Whether to enable caching of image metadata (e.g., digests, tags) from Docker registries to reduce API calls and speed up repeated server starts.',
          default: true,
        },
        {
          key: 'docker.registry_image_fetch_cache.duration',
          description:
            'The duration (in seconds) that cached image metadata is considered valid before it is refreshed with a new request to the Docker registry.',
          default: 300,
        },
        {
          key: 'docker.registry_image_fetch_cache.background_refresh',
          description:
            'Whether a stale image is refreshed in the background instead of holding up the server boot. When enabled and the image already exists on the host, Wings boots the server from the local copy right away and pulls the newer image in a background task, so the update only takes effect on the next start. Images that are not on the host yet are still pulled before the server boots.',
          default: false,
        },
        {
          key: 'docker.tmpfs_size',
          description: 'The size (in `MiB`) of the `/tmp` directory mounted as a tmpfs in containers.',
          default: 100,
        },
        {
          key: 'docker.shm_size',
          description:
            "The size (in `MiB`) of `/dev/shm` inside containers. `0` leaves Docker's own default (64 MiB) in place. Raise it for games that map large amounts of shared memory.",
          default: 0,
        },
        {
          key: 'docker.container_pid_limit',
          description:
            'The maximum number of processes (PIDs) allowed to run simultaneously within a single container.',
          default: 5120,
        },
        {
          key: 'docker.container_apply_seccomp',
          description:
            'Whether to apply a modified seccomp profile with additional syscalls toggled from the panel, this can break on podman.',
          default: true,
        },
        {
          key: 'docker.container_no_new_privileges_whitelist',
          description:
            "UUIDs of servers whose containers start without Docker's `no-new-privileges` option. Every other container gets it, which stops processes inside from gaining privileges through setuid binaries such as `sudo`. Only list servers whose users you trust.",
          default: [],
        },
        {
          key: 'docker.container_namespaces_whitelist',
          description:
            'UUIDs of servers whose seccomp profile also allows the syscalls for creating namespaces and mounts (`clone`, `unshare`, `setns`, `mount`, `pivot_root` and related calls), which nested containers and sandboxes inside a server need. Has no effect while `container_apply_seccomp` is off.',
          default: [],
        },
        {
          key: 'docker.container_apparmor_profile',
          description:
            'The name of an AppArmor profile to confine server containers with, passed to Docker as `apparmor=<profile>`. The profile must already be loaded on the host. Leaving this empty lets Docker apply its own `docker-default` profile.',
          default: '',
        },
        {
          key: 'docker.container_ulimits',
          description:
            'Per-container resource limits, applied to every server container Wings creates. Each entry is a `name`, a `soft` limit and a `hard` limit, matching the `--ulimit` flag of `docker run` (`-1` means unlimited). An empty list leaves the daemon defaults in place. A `nofile` hard limit larger than what the host lets Wings raise its own limit to is clamped down to that ceiling, with a warning logged once.',
          default: [],
          notesAfter: [
            {
              type: 'info',
              body: 'Each entry is a map, so a raised file descriptor limit looks like this:\n\n```yaml\ncontainer_ulimits:\n- name: nofile\n  soft: 65535\n  hard: 65535\n```',
            },
          ],
        },
        {
          key: 'docker.container_sysctls',
          description:
            'Kernel parameters set inside every server container, matching the `--sysctl` flag of `docker run`. Only namespaced sysctls can be set this way; the Docker daemon rejects the container outright for anything else. Entries starting with `net.` are skipped for containers that share a foreign network namespace (`host` or `container:<id>` network modes), since those sysctls belong to the namespace owner.',
          default: {},
        },
        {
          key: 'docker.numa_memory_binding',
          description:
            "Whether to bind a container's memory to the NUMA nodes its pinned CPU threads live on, keeping allocations local instead of spread across sockets. Only takes effect on a multi-node host for servers that have CPU pinning set; single-node machines and unpinned servers are unaffected.",
          default: true,
        },
        {
          key: 'docker.cpu_period',
          description:
            "The CFS scheduling period (in microseconds) used for container CPU limits. A server's CPU limit is turned into a quota of `limit% × cpu_period`, so a shorter period hands out CPU time in smaller, more frequent slices, at the cost of more scheduler overhead. Values are clamped to the kernel's accepted range of `1000` - `1000000`.",
          default: 100000,
        },
        {
          key: 'docker.cfs_burst.enabled',
          description:
            'Whether to grant containers CFS burst, letting a server bank unused CPU time within a period and spend it on a later spike instead of being throttled. Requires a kernel with CFS burst support (`cpu.max.burst` on cgroup v2, `cpu.cfs_burst_us` on v1); where it is unsupported, Wings leaves it alone and warns about it once. Servers without a CPU limit are unaffected, they are not throttled to begin with.',
          default: true,
        },
        {
          key: 'docker.cfs_burst.multiple',
          description:
            "The fraction of a server's CPU quota that may be banked as burst. `1.0` allows a full extra period's worth of CPU time, `0.5` half of it, `0` disables bursting for the same effect as turning `enabled` off. The kernel refuses a burst larger than the quota, so values above `1.0` are clamped.",
          default: float(1),
        },
        {
          key: 'docker.startup_boost.enabled',
          description:
            "Whether to lift a server's CPU limit while it is booting. With this on, a starting container runs without a CPU quota until it reports as running (or `docker.startup_boost.timeout` elapses), after which the configured limit and CFS burst are put back. This mainly helps single-threaded boot work like world generation or mod loading. Servers without a CPU limit are unaffected, they are already unthrottled. These are the node-wide defaults and can be overridden by the panel, which may give an individual server its own `enabled` and `timeout` to use in place of the values here.",
          default: false,
        },
        {
          key: 'docker.startup_boost.timeout',
          description:
            'The maximum time (in seconds) a server may stay boosted. Once the server leaves the starting state or this many seconds pass, whichever comes first, its CPU quota is restored.',
          default: 120,
        },
        {
          key: 'docker.startup_boost.max_concurrent',
          description:
            'The number of servers that may be boosted at the same time on this node. Servers that start while this many boosts are already active simply boot with their normal CPU limit, so a mass restart cannot hand out unlimited CPU to every server at once. Unlike the other options in this block, this one is always taken from the node config, a per-server override from the panel cannot raise it.',
          default: 3,
        },
        {
          key: 'docker.runtime_boost.enabled',
          description:
            "Whether to temporarily raise a server's CPU quota when it is pinned against its limit while running. Wings watches the per-second CPU samples it already collects for the stats websocket, and once a server has sat at or above `docker.runtime_boost.threshold` of its limit for `docker.runtime_boost.sustained` samples in a row it hands out extra quota for `docker.runtime_boost.duration` seconds before restoring the configured limit. Unlike `docker.startup_boost`, this applies to a server that is already running, so it covers spikes like a large world save or a burst of players joining rather than boot work. Servers without a CPU limit are unaffected, they are already unthrottled, and a server that is currently startup boosted is never boosted again on top of it. These are the node-wide defaults and can be overridden by the panel, which may give an individual server its own values for every option below except `docker.runtime_boost.max_concurrent`.",
          default: false,
        },
        {
          key: 'docker.runtime_boost.threshold',
          description:
            "The share (`%`) of a server's configured CPU limit that counts as pinned. A server limited to `200%` with the default threshold of `90` has to use at least `180%` CPU for a sample to count towards a boost.",
          default: 90,
        },
        {
          key: 'docker.runtime_boost.sustained',
          description:
            'The number of consecutive one second samples a server must spend at or above the threshold before it is boosted, so brief spikes do not trigger one. The streak resets whenever a sample falls below the threshold, the server leaves the running state, or a boost is granted.',
          default: 10,
        },
        {
          key: 'docker.runtime_boost.multiple',
          description:
            "The multiplier applied to the server's CPU quota while boosted. `2.0` gives it twice its configured limit for the duration of the boost. Values below `1.0` are clamped to `1.0`, since a boost never hands out less CPU than the server already has.",
          default: float(2),
        },
        {
          key: 'docker.runtime_boost.duration',
          description:
            "How long (in seconds) a boost lasts. Once this elapses the server's configured CPU limit and CFS burst are put back, whether or not it is still pinned.",
          default: 60,
        },
        {
          key: 'docker.runtime_boost.cooldown',
          description:
            'How long (in seconds) a server has to wait after a boost ends before it may be boosted again, so a permanently overloaded server cannot simply run at its boosted limit forever.',
          default: 300,
        },
        {
          key: 'docker.runtime_boost.max_concurrent',
          description:
            'The number of servers that may be boosted at the same time on this node. While this many boosts are active, a server that hits the threshold keeps its normal CPU limit and its streak resets, so a node-wide load spike cannot boost every server at once. Unlike the other options in this block, this one is always taken from the node config, a per-server override from the panel cannot raise it.',
          default: 3,
        },
        {
          key: 'docker.lxcfs.enabled',
          description:
            'Bind host lxcfs files into server containers so software reading `/proc` and `/sys` can see container resource limits. Requires lxcfs to be running on the container host; Wings does not start it itself. Installer containers are unaffected. Restart Wings and then each server after changing this setting. See [LXCFS Setup](./installation/binary.md#optional-lxcfs).',
          default: false,
          platforms: ['unix'],
        },
        {
          key: 'docker.lxcfs.directory',
          description:
            'The lxcfs mount directory on the container host. An existing distribution service commonly uses `/var/lib/lxcfs`; `wings service-install --lxcfs` creates a separate service at `/var/lib/calagopus-wings/lxcfs` and saves that path when a Wings configuration is loaded. Change this path locally, because configuration patches from the Panel cannot alter it.',
          default: '/var/lib/lxcfs',
          platforms: ['unix'],
        },
        {
          key: 'docker.installer_limits.timeout',
          description:
            'The maximum time (in seconds) allowed for an installation container to run before it is considered failed (`0` = no limit).',
          default: 1800,
        },
        {
          key: 'docker.installer_limits.memory',
          description:
            "The memory limit (in `MiB`) for installer containers. This will be overwritten with the server's memory limit **if it is higher**.",
          default: 1024,
        },
        {
          key: 'docker.installer_limits.cpu',
          description:
            "The CPU limit (`%`) for installer containers. This will be overwritten with the server's CPU limit **if it is higher**.",
          default: 100,
        },
        {
          key: 'docker.overhead.override',
          description: 'The toggle to enable or disable custom memory overhead multipliers.',
          default: false,
        },
        {
          key: 'docker.overhead.default_multiplier',
          description:
            "The default multiplier applied to a server's memory limit to account for Docker container overhead.",
          default: 1.05,
        },
        {
          key: 'docker.overhead.multipliers',
          description:
            'A map of specific memory thresholds to custom multipliers, so the overhead can vary with server size.',
          default: {},
        },
        {
          key: 'docker.userns_mode',
          description:
            'The user namespace mode for containers, used to isolate container users from host users. Left empty with `system.user.rootless.enabled` on, Wings derives `keep-id:uid=<container_uid>,gid=<container_gid>` from the rootless settings; setting it explicitly opts out of that and is passed through untouched.',
          default: '',
        },
        {
          key: 'docker.mount_options',
          description:
            'Extra options appended to every bind mount of server, installer and script runner containers, such as `idmap`, which together with `docker.userns_mode` keeps file ownership identical inside and outside the container. Options are passed to the container engine untouched and are engine-specific: rootful Podman supports `idmap`, while Docker rejects options it does not know and the container then fails to create. Kernel filesystem sources (`/dev`, `/proc`, `/sys`) and lxcfs mounts never get them. Changes apply to containers created afterwards.',
          default: [],
        },
        {
          key: 'docker.log_config.type',
          description: 'The Docker logging driver type used to capture and store container output.',
          default: 'local',
        },
        {
          key: 'docker.log_config.config.compress',
          description: 'Whether to enable compression for stored log files to save disk space.',
          default: 'false',
        },
        {
          key: 'docker.log_config.config.max-file',
          description: 'The maximum number of log files to retain before the oldest ones are rotated out.',
          default: '1',
        },
        {
          key: 'docker.log_config.config.max-size',
          description: 'The maximum size allowed for a single log file before it is rotated.',
          default: '5m',
        },
        {
          key: 'docker.log_config.config.mode',
          description:
            'The delivery mode for logs (e.g. `non-blocking`), determining how Docker handles log data when the buffer is full.',
          default: 'non-blocking',
        },
      ],
    },
    {
      title: 'Limits',
      body: 'Per-server caps on long-running file operations. An operation over a limit is refused straight away with `417 Expectation Failed` rather than queued, so the user sees the error and can retry once something finishes.',
      options: [
        {
          key: 'limits.server_concurrent_pulls',
          description:
            'The maximum number of remote file pulls (downloads from a URL) one server can run at once. Set to `0` for no limit.',
          default: 3,
          notesAfter: [
            {
              type: 'info',
              body: 'This replaces `api.server_remote_download_limit`. A config that still sets the old key is migrated on start and whenever the panel pushes a config, with a warning in the log: its value moves here, except `0`, which used to block remote pulls entirely and now turns on `api.disable_remote_download` instead, since `0` means unlimited here.',
            },
          ],
        },
        {
          key: 'limits.server_concurrent_operations',
          description:
            'The maximum number of file operations one server can run at once: archiving, extracting, copies (including to other servers), remote pulls and backup exports, whether started from the file manager or a schedule. Pulls count toward this limit as well as their own. Set to `0` for no limit.',
          default: 0,
        },
        {
          key: 'limits.file_patch_size',
          description: 'The largest file, in MiB, that a single file patch can read or write.',
          default: 64,
        },
        {
          key: 'limits.file_patch_total_size',
          description:
            'The maximum amount of data, in MiB, that one patch request can read and write across all its files.',
          default: 256,
        },
      ],
    },
    {
      title: 'Throttles',
      options: [
        {
          key: 'throttles.enabled',
          description: 'The toggle to enable or disable console output throttling for all containers.',
          default: true,
        },
        {
          key: 'throttles.lines',
          description: 'The maximum number of console lines stored in the buffer for each server.',
          default: 2000,
        },
        {
          key: 'throttles.line_reset_interval',
          description: 'The interval (in seconds) at which the console line counters are reset.',
          default: 100,
        },
      ],
    },
    {
      title: 'Private Network',
      body: 'Tundra is the daemon that carries the [private network](../panel/features/server/network/connections.md), the encrypted node-to-node tunnel servers use to reach each other without going over the public internet. It runs as a privileged container Wings manages, and it is **off by default** on every node.\n\nTurning it on here only makes the node capable of it. An administrator still has to put the node on the network from its [Private Network](../panel/features/admin/nodes.md#private-network) tab in the panel. That tab is also where you set the host and UDP port other nodes dial this one on.',
      notes: [
        {
          type: 'warning',
          body: "The private network is Linux only. Rootless Podman carries it, because the daemon runs in the same user namespace that owns the server containers, so it can still bind sockets inside their network namespaces. Rootless Docker cannot: host networking there is RootlessKit's own namespace rather than the host's, so peers never reach the tunnel port. Wings does not check for this, so a rootless Docker node with `enabled` set still reports itself as supported in the panel.",
        },
      ],
      options: [
        {
          key: 'tundra.enabled',
          description:
            'Whether Wings runs the tundra daemon on this node. With this off, servers on the node cannot join the private network, and the panel reports the node as unable to run it.',
          default: false,
        },
        {
          key: 'tundra.data_directory',
          description:
            "Where the daemon's persistent state lives, including the node's local CA, its identity and the control socket Wings talks to it over.",
          default: '{root_directory}/tundra',
          platformDefaults: { windows: '{root_directory}\\tundra' },
        },
        {
          key: 'tundra.binary',
          description:
            'Path to a tundra binary to run instead of the bundled one. Leave empty and Wings extracts the binary from `source_image`.',
          default: '',
        },
        {
          key: 'tundra.image',
          description: 'The base image the daemon container runs on.',
          default: 'debian:trixie-slim',
        },
        {
          key: 'tundra.source_image',
          description:
            'The image the tundra binary is extracted from when `binary` is empty. Pin this to control which tundra version the node runs.',
          default: 'calagopus/tundra:latest',
        },
        {
          key: 'tundra.metrics_port',
          description:
            "The loopback port the daemon serves its metrics on, which is what feeds the node's live peer links in the panel. It is not the port peers connect on; that one is set per node in the panel.",
          default: 7101,
        },
      ],
    },
    {
      title: 'Remote Configuration',
      options: [
        {
          key: 'remote',
          description:
            'The URL of the Panel instance that this Wings node communicates with. Wings refuses to start if it is empty, or does not start with `http://` or `https://`.',
          required: true,
          example: 'https://panel.example.com',
        },
        {
          key: 'remote_headers',
          description: 'Custom HTTP headers that Wings includes in every outgoing HTTP request to the Panel.',
          default: {},
        },
        {
          key: 'remote_query.timeout',
          description:
            'The maximum number of retries for critical API requests. This uses an exponential backoff strategy.',
          default: 30,
        },
        {
          key: 'remote_query.boot_servers_per_page',
          description:
            'The number of servers Wings requests from the Panel API in a single batch during the initial boot sequence.',
          default: 50,
        },
        {
          key: 'remote_query.retry_limit',
          description:
            'The maximum number of times Wings will attempt to re-send a failed request to the Panel before giving up.',
          default: 10,
        },
      ],
    },
    {
      title: 'Security / Behaviour Flags',
      options: [
        {
          key: 'allowed_mounts',
          description:
            "A security whitelist defining which specific directories or files on the host system are permitted to be mounted into a server's Docker container.",
          default: [],
        },
        {
          key: 'allowed_devices',
          description:
            'Host device paths or directories whose devices may be passed into server containers through the Panel [Devices](../panel/features/admin/devices.md) feature. Empty by default, so no Panel-defined device mappings are allowed. Sources must resolve to character or block devices within an allowed path; invalid mappings are skipped with a warning. Prefer individual device paths over broad directories. Change this on the Wings host, because the Panel cannot update it. The separate built-in KVM passthrough setting is unaffected.',
          default: [],
        },
        {
          key: 'allowed_origins',
          description:
            'A list of specific URLs (origins) that are permitted to make cross-origin requests to the Wings API. By default, the URL defined in the `remote:` setting is the only allowed origin.',
          default: [],
        },
        {
          key: 'allow_cors_private_network',
          description:
            'Determines whether Wings permits Cross-Origin Resource Sharing (CORS) requests originating from private network addresses.',
          default: false,
        },
        {
          key: 'ignore_panel_config_updates',
          description: 'When set to `true`, Wings will ignore configuration update commands sent by the Panel.',
          default: false,
          notesAfter: [
            {
              type: 'info',
              title: 'Options the panel can never change',
              body: 'Even with panel config updates enabled, a set of paths is stripped out of every patch the panel sends, so change them locally in `config.yml` or through environment overrides:\n\n- Node identity: `uuid`, `token`, `token_id`, `remote`, `remote_headers`\n- Paths: `system.root_directory`, `system.log_directory`, `system.data`, `system.diffs_directory`, `system.vmount_directory`, `system.archive_directory`, `system.backup_directory`, `system.tmp_directory`, `system.passwd.directory`, `system.backups.restic.repository`, `system.backups.restic.password_file`, `system.backups.restic.environment`, `system.backups.mounting.path`, `docker.lxcfs.directory`, `tundra.data_directory`, `tundra.binary`\n- Host access: `system.username`, `system.user`, `system.passwd`, `docker.socket`, `tundra.image`, `tundra.source_image`, `allowed_mounts`, `allowed_devices`\n- Listener and egress: `api.host`, `api.port`, `api.ssl`, `api.trusted_proxies`, `api.disable_remote_download`, `api.remote_download_blocked_cidrs`, `api.schedule.steps.http_request`\n- The flags themselves: `ignore_panel_config_updates`, `ignore_panel_wings_upgrades`\n\nThe rest of the patch still applies, the forbidden keys are dropped silently rather than failing the whole update.',
            },
          ],
        },
        {
          key: 'ignore_panel_wings_upgrades',
          description: 'When set to `true`, Wings will ignore remote upgrade commands sent by the Panel.',
          default: false,
        },
      ],
    },
    {
      title: 'SSL Configuration',
      body: "::: info\nThis section is a quick reference. [Securing Wings with SSL](./next-steps/ssl.md) covers the full setup, including getting a certificate, Docker installs, pointing the Panel at the node and renewal. Replace `<domain>` with your actual node domain.\n:::\n\n### Enabling SSL\nSSL is disabled by default. To secure Wings' communication, set `enabled` to `true` under `api.ssl` and point `cert`/`key` to your certificate files.\n\nIf you're using Let's Encrypt, your config should look like this:\n\n```yaml\napi:\n  host: 0.0.0.0\n  port: 8080\n  ssl:\n    enabled: true\n    cert: /etc/letsencrypt/live/<domain>/fullchain.pem\n    key: /etc/letsencrypt/live/<domain>/privkey.pem\n```\n\n### Applying Changes\nAfter saving `config.yml`, restart Wings for the new SSL configuration to take effect:\n\n```bash\nsudo systemctl restart wings\n```",
    },
  ],
  example: {
    title: 'Example Config',
    body: 'This is a standard generated `config.yml` for Wings with default values. A handful of defaults differ between platforms (mainly paths and the Unix-only `passwd`/`machine_id` sections), so both are shown below.',
    platforms: [
      { id: 'unix', label: 'Unix' },
      { id: 'windows', label: 'Windows' },
    ],
  },
};
