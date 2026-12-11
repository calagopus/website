---
title: DB Agent Next Steps
description: 'What to do after installing DB Agent: connect it to the Panel, then secure the management API and database connections with TLS or a reverse proxy.'
---

<script setup>
import { faCertificate, faPlug, faShieldHalved } from '@fortawesome/free-solid-svg-icons'
import LinkCards from '../../../../.vitepress/components/ui/LinkCards.vue'

const connect = [
  {
    icon: faPlug,
    title: 'Connecting the Agent',
    text: 'Create the database agent host in the Panel and copy its generated configuration to the machine.',
    href: '/docs/panel/features/admin/database-agent-hosts#connecting-the-agent',
  },
]

const secure = [
  {
    icon: faCertificate,
    title: 'Setting up SSL',
    badge: 'Covers both',
    text: "Encrypt the management API and the database proxies with DB Agent's built-in TLS.",
    href: '/docs/db-agent/next-steps/ssl',
  },
  {
    icon: faShieldHalved,
    title: 'Setting up a Reverse Proxy',
    text: 'Put the management API behind a proxy that already runs on the machine, or manage certificates in one place. Database connections still use built-in TLS.',
    href: '/docs/db-agent/next-steps/reverse-proxy',
  },
]
</script>

# Next Steps

DB Agent is installed. Next, connect it to the Panel and decide how to secure its connections.

## Connect the Agent to the Panel

Register the agent as a database agent host in the Panel and drop the generated configuration onto the machine.

<LinkCards :items="connect" />

## Secure the Connections

The Panel talks to the agent's management API with the host token, and users connect to their databases through the agent's database proxies. Pick how to encrypt them:

<LinkCards :items="secure" :columns="2" />
