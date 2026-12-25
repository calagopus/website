<script setup lang="ts">
import { faCode, faLink, faRocket } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import { useData } from 'vitepress';
import { computed } from 'vue';

const { page } = useData();
const sections = [
  { title: 'Installation & Setup', short: 'Setup', href: '/docs', icon: faRocket },
  { title: 'Integrations', href: '/docs/integrations/', icon: faLink, match: /^docs\/integrations\// },
  {
    title: 'Development',
    short: 'Develop',
    href: '/docs/panel/extensions/',
    icon: faCode,
    match: /^docs\/panel\/extensions\//,
  },
  { title: 'About', href: '/docs/about/what-is-calagopus', icon: null, match: /^docs\/(about|releases)\// },
];
const active = computed(() => sections.find((section) => section.match?.test(page.value.relativePath)) ?? sections[0]);
</script>

<template>
  <div v-if="page.relativePath.startsWith('docs/')" class="docs-strip">
    <nav aria-label="Documentation sections">
      <a
        v-for="section in sections"
        :key="section.href"
        :href="section.href"
        :aria-current="active === section ? 'location' : undefined"
      >
        <FontAwesomeIcon v-if="section.icon" :icon="section.icon" />
        <img v-else src="/icon.svg" width="18" height="18" alt="" />
        <template v-if="section.short">
          <span class="long-title">{{ section.title }}</span>
          <span class="short-title">{{ section.short }}</span>
        </template>
        <template v-else>{{ section.title }}</template>
      </a>
    </nav>
  </div>
</template>
