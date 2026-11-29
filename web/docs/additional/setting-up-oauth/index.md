---
description: Let users sign in to the Calagopus panel with GitHub, Google, Discord, or any generic OAuth identity provider.
---

<script setup>
import { faIdBadge, faRightToBracket } from '@fortawesome/free-solid-svg-icons'
import LinkCards from '../../../../.vitepress/components/ui/LinkCards.vue'

const providers = [
  {
    icon: faRightToBracket,
    title: 'GitHub',
    text: 'Register an OAuth app on GitHub and add it as a provider.',
    href: '/docs/additional/setting-up-oauth/github',
  },
  {
    icon: faRightToBracket,
    title: 'Google',
    text: 'Create a Google Cloud project and consent screen, then add it as a provider.',
    href: '/docs/additional/setting-up-oauth/google',
  },
  {
    icon: faRightToBracket,
    title: 'Discord',
    text: 'Register an application in the Discord developer portal and add it as a provider.',
    href: '/docs/additional/setting-up-oauth/discord',
  },
  {
    icon: faIdBadge,
    title: 'Generic (OIDC)',
    text: 'Any OpenID Connect compatible provider, such as Authentik or Pocket-ID.',
    href: '/docs/additional/setting-up-oauth/generic',
  },
]
</script>

# Setting up OAuth

OAuth allows users to sign in to the panel using an existing identity provider instead of a panel-specific password.

Supported providers:

<LinkCards :items="providers" :columns="2" />
