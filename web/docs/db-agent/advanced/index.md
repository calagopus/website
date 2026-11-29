---
title: Advanced DB Agent Setups
description: 'Advanced DB Agent setups: running DB Agent rootless as an unprivileged user under Podman.'
---

<script setup>
import { faUserShield } from '@fortawesome/free-solid-svg-icons'
import LinkCards from '../../../../.vitepress/components/ui/LinkCards.vue'

const guides = [
  {
    icon: faUserShield,
    title: 'Running DB Agent Rootless',
    text: 'Run DB Agent and its database containers as a normal user under rootless Podman.',
    href: '/docs/db-agent/advanced/running-db-agent-rootless',
  },
]
</script>

# Advanced

Setup tasks for less common situations, such as running DB Agent without root.

<LinkCards :items="guides" />
