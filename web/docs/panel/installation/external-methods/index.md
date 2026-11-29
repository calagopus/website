---
description: Install Calagopus on TrueNAS SCALE, Unraid, umbrelOS, Runtipi, ZimaOS, Proxmox VE, or Hostinger, which bundle the Panel and Wings in a single container.
---

<script setup>
import { faCloud, faCubes, faHardDrive, faHouse } from '@fortawesome/free-solid-svg-icons'
import LinkCards from '../../../../../.vitepress/components/ui/LinkCards.vue'

const platforms = [
  {
    icon: faHardDrive,
    title: 'TrueNAS SCALE',
    text: 'Install from the TrueNAS Community Apps catalog without any manual Docker setup.',
    href: '/docs/panel/installation/external-methods/truenas',
  },
  {
    icon: faHardDrive,
    title: 'Unraid',
    text: 'Install from a Community Applications template.',
    href: '/docs/panel/installation/external-methods/unraid',
  },
  {
    icon: faHouse,
    title: 'umbrelOS',
    text: 'Install from the Calagopus Community App Store without any manual Docker setup.',
    href: '/docs/panel/installation/external-methods/umbrelos',
  },
  {
    icon: faHouse,
    title: 'Runtipi',
    text: 'Install from the Calagopus Tipi App Store without any manual Docker setup.',
    href: '/docs/panel/installation/external-methods/runtipi',
  },
  {
    icon: faHardDrive,
    title: 'ZimaOS',
    text: 'Install from the Calagopus ZimaOS App Store without any manual Docker setup.',
    href: '/docs/panel/installation/external-methods/zimaos',
  },
  {
    icon: faCubes,
    title: 'Proxmox VE',
    badge: 'No extensions',
    badgeColor: 'gray',
    text: 'The Proxmox VE Community Scripts helper creates a Debian LXC container and installs the All-in-One binary in it.',
    href: '/docs/panel/installation/external-methods/proxmox',
  },
  {
    icon: faCloud,
    title: 'Hostinger',
    text: 'Deploy on a Hostinger VPS as a one-click application without any manual Docker setup.',
    href: '/docs/panel/installation/external-methods/hostinger',
  },
]
</script>

# External Installation Methods

These methods install Calagopus through a specific NAS, homelab platform, or hosting provider's own app system, bundling the Panel and Wings together, instead of following the generic [Docker](../docker.md), [Package Manager](../pkgmanager.md), or [Binary](../binary.md) installation guides.

::: info Single-container setups
Game servers are CPU- and RAM-intensive workloads that compete with the Panel and Wings for resources in these single-container setups. They are well suited for homelab use or small deployments. For larger production hosting, consider running Wings on a dedicated machine connected to a standalone Panel instead, see the [main installation guide](../index.md).
:::

Choose your platform:

<LinkCards :items="platforms" />
