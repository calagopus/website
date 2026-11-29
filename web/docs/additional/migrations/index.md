---
description: Migrate to Calagopus from Pterodactyl or Pelican, or move an existing Calagopus install between Docker and standalone deployments.
---

<script setup>
import { faBoxesStacked, faFileImport, faServer, faTerminal } from '@fortawesome/free-solid-svg-icons'
import LinkCards from '../../../../.vitepress/components/ui/LinkCards.vue'

const fromPanels = [
  {
    icon: faFileImport,
    title: 'From Pterodactyl',
    text: 'Import users, servers, nodes and eggs from a Pterodactyl database into a fresh Calagopus install.',
    href: '/docs/additional/migrations/pterodactyl',
  },
  {
    icon: faFileImport,
    title: 'From Pelican',
    text: 'Import users, servers, nodes and eggs from a Pelican database into a fresh Calagopus install.',
    href: '/docs/additional/migrations/pelican',
  },
  {
    icon: faServer,
    title: 'Wings nodes',
    text: 'Replace Pterodactyl or Pelican Wings with Calagopus Wings on an existing node.',
    href: '/docs/additional/migrations/wings',
  },
]

const betweenInstalls = [
  {
    icon: faBoxesStacked,
    title: 'Standalone to Docker Compose',
    text: 'Move a standalone Calagopus install into Docker Compose.',
    href: '/docs/additional/migrations/calagopus/docker',
  },
  {
    icon: faTerminal,
    title: 'Docker to standalone',
    text: 'Move a Calagopus install in Docker to a standalone install.',
    href: '/docs/additional/migrations/calagopus/standalone',
  },
]
</script>

# Migrations

Coming from Pterodactyl or Pelican:

<LinkCards :items="fromPanels" :columns="3" />

Moving an existing Calagopus install:

<LinkCards :items="betweenInstalls" :columns="2" />

## Resetting the Calagopus Database

::: danger This wipes the Calagopus database
Only do this if you want to discard everything in it and start fresh, for example after clicking through the OOBE on a new install. It isn't needed after a failed import that reports a rollback.
:::

Pick the tab that matches how Calagopus is installed:

::::tabs
=== Docker
From the directory with your Calagopus compose file:

```bash
sudo docker compose down
sudo rm -r postgres
sudo docker compose up -d
```

=== APT/RPM, Binary

On Linux:

```bash
sudo systemctl stop calagopus-panel
sudo -u postgres psql <<'SQL'
DROP DATABASE panel WITH (FORCE);
CREATE DATABASE panel OWNER calagopus;
GRANT ALL PRIVILEGES ON DATABASE panel TO calagopus;
SQL
sudo systemctl start calagopus-panel
```

On Windows, run `nssm stop "Calagopus Panel"`, then run the three SQL lines above in the SQL Shell (the Windows tab of the [binary guide](../../panel/installation/binary.md) shows how to open it), and finish with `nssm start "Calagopus Panel"`.

::::
