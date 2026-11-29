---
title: Documentation
description: 'Official Calagopus documentation: install the panel, deploy Wings on game server nodes, and build custom extensions.'
prev: false
next: false
---

<script setup>
import {
  faCircleInfo,
  faComments,
  faDatabase,
  faDesktop,
  faDownload,
  faPlug,
  faRocket,
  faScrewdriverWrench,
  faServer,
} from '@fortawesome/free-solid-svg-icons'
import LinkCards from '../../.vitepress/components/ui/LinkCards.vue'

const start = [
  {
    icon: faCircleInfo,
    title: 'What is Calagopus?',
    text: 'What it is, how it differs from Pterodactyl and Pelican, and which games it runs.',
    href: '/docs/about/what-is-calagopus',
  },
  {
    icon: faRocket,
    title: 'Your first VPS',
    badge: 'Recommended',
    text: 'From a fresh server to a running Minecraft server, with or without a domain.',
    href: '/docs/panel/installation/first-vps',
  },
  {
    icon: faDownload,
    title: 'Installation guide',
    text: 'Every install method: Docker, packages, the binary and app stores.',
    href: '/docs/panel/installation/',
  },
]

const sections = [
  {
    icon: faDesktop,
    title: 'Panel',
    text: 'The web interface and API that you and your users work with.',
    href: '/docs/panel/',
  },
  {
    icon: faServer,
    title: 'Wings',
    text: 'The daemon on each node that runs game servers in Docker containers.',
    href: '/docs/wings/',
  },
  {
    icon: faDatabase,
    title: 'DB Agent',
    badge: 'Optional',
    badgeColor: 'gray',
    text: 'Provisions databases for your servers in containers.',
    href: '/docs/db-agent/',
  },
  {
    icon: faScrewdriverWrench,
    title: 'Additional',
    text: 'SSL certificates, reverse proxies, OAuth, and migrating from Pterodactyl or Pelican.',
    href: '/docs/additional/',
  },
  {
    icon: faPlug,
    title: 'Integrations',
    text: 'Billing panels (WHMCS, Blesta, Paymenter) and other tools for hosting providers.',
    href: '/docs/integrations/',
  },
]

const help = [
  {
    icon: faComments,
    title: 'Discord',
    text: 'Ask questions and get help from the community.',
    href: 'https://discord.gg/uSM8tvTxBV',
  },
]
</script>

![Calagopus Logo](/fulllogo.svg)

# Documentation

Guides for installing and running Calagopus: the Panel, the Wings daemon on your nodes, and the optional DB Agent.

## Get started

<LinkCards :items="start" :columns="3" />

## Sections

<LinkCards :items="sections" />

## Help

<LinkCards :items="help" />
