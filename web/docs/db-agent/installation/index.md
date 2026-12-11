---
description: Install Calagopus DB Agent with Docker, APT/RPM/APK package managers, or a standalone binary, then connect it to your panel.
---

<script setup>
import { faBoxesStacked, faBoxOpen, faTerminal } from '@fortawesome/free-solid-svg-icons'
import LinkCards from '../../../../.vitepress/components/ui/LinkCards.vue'

const methods = [
  {
    icon: faBoxesStacked,
    title: 'Docker',
    badge: 'Recommended',
    text: 'Runs DB Agent itself as a Docker container. The recommended path for most deployments.',
    href: '/docs/db-agent/installation/docker',
  },
  {
    icon: faBoxOpen,
    title: 'Package manager',
    text: 'Install from the Calagopus repository with APT (Debian/Ubuntu), RPM (RHEL/Fedora) or APK (Alpine).',
    href: '/docs/db-agent/installation/pkgmanager',
  },
  {
    icon: faTerminal,
    title: 'Binary',
    text: 'Download and run the DB Agent binary directly on Linux.',
    href: '/docs/db-agent/installation/binary',
  },
]
</script>

# DB Agent Installation

Before installing, check the [minimum requirements](../overview.md#minimum-requirements).

Choose your installation method:

<LinkCards :items="methods" :columns="3" />
