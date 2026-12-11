---
description: 'Pick how to install the Calagopus Panel: Docker, APT/RPM/APK packages, a standalone binary, or a NAS or homelab platform.'
---

<script setup>
import { faBoxesStacked, faBoxOpen, faHardDrive, faTerminal } from '@fortawesome/free-solid-svg-icons'
import LinkCards from '../../../../.vitepress/components/ui/LinkCards.vue'

const methods = [
  {
    icon: faBoxesStacked,
    title: 'Docker',
    badge: 'Recommended',
    text: 'Runs the panel and its dependencies as containers. The only method that supports extensions.',
    href: '/docs/panel/installation/docker',
  },
  {
    icon: faBoxOpen,
    title: 'Package manager',
    badge: 'No extensions',
    badgeColor: 'gray',
    text: 'Install from the Calagopus repository with APT (Debian/Ubuntu), RPM (RHEL/Fedora) or APK (Alpine).',
    href: '/docs/panel/installation/pkgmanager',
  },
  {
    icon: faTerminal,
    title: 'Binary',
    badge: 'No extensions',
    badgeColor: 'gray',
    text: 'Download and run the panel binary directly on Linux or Windows.',
    href: '/docs/panel/installation/binary',
  },
  {
    icon: faHardDrive,
    title: 'External methods',
    badge: 'Includes Wings',
    badgeColor: 'gray',
    text: 'TrueNAS SCALE, Unraid, umbrelOS, Runtipi, ZimaOS, Proxmox VE and other NAS and homelab platforms.',
    href: '/docs/panel/installation/external-methods/',
  },
]
</script>

# Panel Installation

For a fresh Linux VPS, [Your first VPS](./first-vps.md) walks through the All-in-One installation, optional Caddy HTTPS, and your first game server.

Before installing, check the [minimum requirements](../overview.md#minimum-requirements).

Choose your installation method:

<LinkCards :items="methods" :columns="2" />
