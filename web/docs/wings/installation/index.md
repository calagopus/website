---
description: Install Calagopus Wings on your game server nodes with Docker, APT/RPM/APK package managers, or a standalone binary.
---

<script setup>
import { faBoxesStacked, faBoxOpen, faTerminal } from '@fortawesome/free-solid-svg-icons'
import LinkCards from '../../../../.vitepress/components/ui/LinkCards.vue'

const methods = [
  {
    icon: faBoxesStacked,
    title: 'Docker',
    badge: 'Recommended',
    text: 'Runs Wings itself as a Docker container. The recommended path for most deployments.',
    href: '/docs/wings/installation/docker',
  },
  {
    icon: faBoxOpen,
    title: 'Package manager',
    text: 'Install from the Calagopus repository with APT (Debian/Ubuntu), RPM (RHEL/Fedora) or APK (Alpine).',
    href: '/docs/wings/installation/pkgmanager',
  },
  {
    icon: faTerminal,
    title: 'Binary',
    text: 'Download and run the Wings binary directly on Linux.',
    href: '/docs/wings/installation/binary',
  },
]
</script>

# Wings Installation

Before installing, check the [minimum requirements](../overview.md#minimum-requirements). Moving an existing Pterodactyl or Pelican node? You don't need a fresh install, follow [Migrating Wings Nodes](../../additional/migrations/wings.md).

Choose your installation method:

<LinkCards :items="methods" :columns="3" />
