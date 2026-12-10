---
title: Panel Next Steps
description: 'What to do after installing the Calagopus panel: use your existing node or connect Wings, add game server templates, serve the panel over HTTPS, set up email, and configure backups.'
---

<script setup>
import { faBoxArchive, faEgg, faEnvelope, faServer, faShieldHalved } from '@fortawesome/free-solid-svg-icons'
import LinkCards from '../../../../.vitepress/components/ui/LinkCards.vue'

const node = [
  {
    icon: faServer,
    title: 'Configuring a New Node',
    text: 'Register the node in the panel and connect Wings with a pairing code, an enrollment command or a manual configuration.',
    href: '/docs/wings/next-steps/configure-node',
  },
]

const eggs = [
  {
    icon: faEgg,
    title: 'Adding Egg Repositories',
    text: 'Connect Git repositories full of eggs, then browse, import and update eggs from the admin area.',
    href: '/docs/panel/next-steps/egg-repos',
  },
]

const proxy = [
  {
    icon: faShieldHalved,
    title: 'Setting up a Reverse Proxy',
    text: 'Put Nginx, Apache, Caddy, Traefik or Nginx Proxy Manager in front of the panel and serve it over HTTPS.',
    href: '/docs/panel/next-steps/reverse-proxy',
  },
]

const mail = [
  {
    icon: faEnvelope,
    title: 'Setting up Email',
    text: 'Connect the panel to a mail server over SMTP or sendmail.',
    href: '/docs/panel/next-steps/mail',
  },
]

const backups = [
  {
    icon: faBoxArchive,
    title: 'Backup Configurations',
    text: 'Store server backups on local disk, S3, restic, Proxmox Backup Server, Kopia or filesystem snapshots.',
    href: '/docs/wings/advanced/backup-configurations',
  },
]
</script>

# Next Steps

The panel is installed and the OOBE is complete. Next, set up a node, add egg repositories, put the panel behind HTTPS, set up email, and configure backups.

## Add a Node

The panel manages servers, while Wings runs their game containers. If setup already created your node, continue with egg repositories below. The All-in-One image creates **Integrated Node** automatically, so you don't need to register it or install Wings separately.

If you still need a node, register it and connect Wings to the panel:

<LinkCards :items="node" />

## Add Egg Repositories

Eggs define how a specific type of game server is installed and configured. Calagopus has a built-in egg repository system that lets you browse and import eggs from Git repositories.

<LinkCards :items="eggs" />

## Set Up a Reverse Proxy

Passkeys, secure session cookies and several browser features only work when the panel is served over HTTPS. A reverse proxy in front of the panel serves it on port 443 with a certificate.

<LinkCards :items="proxy" />

## Set Up Email

Password resets, email verification and email login codes need a mail server.

<LinkCards :items="mail" />

## Set Up Backups

Server backups go to a backup configuration, which decides where they're stored.

<LinkCards :items="backups" />
