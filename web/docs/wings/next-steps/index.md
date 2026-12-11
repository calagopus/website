---
title: Wings Next Steps
description: 'What to do after installing Wings: set up IP and port allocations so the panel can place game servers on your node.'
---

<script setup>
import { faCertificate, faEthernet, faShieldHalved } from '@fortawesome/free-solid-svg-icons'
import LinkCards from '../../../../.vitepress/components/ui/LinkCards.vue'

const allocations = [
  {
    icon: faEthernet,
    title: 'Setting up Allocations',
    text: 'Create the IP and port allocations that decide how players connect to servers on this node.',
    href: '/docs/wings/next-steps/setting-up-allocations',
  },
]

const https = [
  {
    icon: faCertificate,
    title: 'Setting up SSL',
    badge: 'Most nodes',
    text: "Serve the node over HTTPS with Wings' built-in SSL.",
    href: '/docs/wings/next-steps/ssl',
  },
  {
    icon: faShieldHalved,
    title: 'Setting up a Reverse Proxy',
    text: 'Put Wings behind a proxy, if one already runs on the node or you want Wings on port 443.',
    href: '/docs/wings/next-steps/reverse-proxy',
  },
]
</script>

# Next Steps

Wings is installed and connected to the panel. Next, create allocations for the ports your game servers will use, and serve the node over HTTPS.

## Set Up Allocations

Allocations are the IP and port combinations the panel assigns to game servers so players can connect to them. The Panel also allows creating a server without an allocation after confirmation, but a publicly reachable game server normally needs one.

<LinkCards :items="allocations" />

## Serve Wings over HTTPS

Browsers connect to Wings directly for the console, uploads and downloads, so a panel served over HTTPS needs its nodes on HTTPS too. Pick one way:

<LinkCards :items="https" :columns="2" />
