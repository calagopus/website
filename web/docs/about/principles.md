---
title: Principles
description: How Calagopus is built and how the project handles security, telemetry, branding, translations and licensing.
---

<script setup>
import { faChartLine, faLanguage, faPalette, faScaleBalanced, faShieldHalved, faSitemap } from '@fortawesome/free-solid-svg-icons'
import LinkCards from '../../../.vitepress/components/ui/LinkCards.vue'

const pages = [
  {
    icon: faSitemap,
    title: 'Architecture',
    text: 'How the Panel, Wings, DB Agent, database, cache and container runtime fit together.',
    href: '/docs/about/architecture',
  },
  {
    icon: faShieldHalved,
    title: 'Security',
    text: 'How game servers are isolated and how the panel and daemon are protected.',
    href: '/docs/about/security',
  },
  {
    icon: faChartLine,
    title: 'Telemetry',
    text: 'What panels report, what gets published from it, and how to turn it off.',
    href: '/docs/about/telemetry',
  },
  {
    icon: faPalette,
    title: 'Branding',
    text: 'Official logos, icons and banners to download.',
    href: '/docs/about/branding',
  },
  {
    icon: faLanguage,
    title: 'Translations',
    text: 'Help translate Calagopus on Crowdin.',
    href: '/docs/about/translations',
  },
  {
    icon: faScaleBalanced,
    title: 'Licenses',
    text: 'The license of every repository and the third-party code they include.',
    href: '/docs/about/licenses',
  },
]
</script>

# Principles

How Calagopus is built, and the project's rules for security, data, branding and licensing.

<LinkCards :items="pages" :columns="2" />
