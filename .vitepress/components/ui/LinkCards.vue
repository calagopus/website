<script setup lang="ts">
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import Badge from './Badge.vue';
import Card from './Card.vue';
import ThemeIcon from './ThemeIcon.vue';

export interface LinkCard {
  title: string;
  text: string;
  href: string;
  icon?: IconDefinition;
  badge?: string;
  badgeColor?: string;
}

const { items, columns = 1 } = defineProps<{
  items: LinkCard[];
  columns?: 1 | 2 | 3;
}>();

const external = (href: string) => /^https?:\/\//.test(href);
</script>

<template>
  <div class="link-cards" :data-columns="columns">
    <div class="grid">
      <Card
        v-for="item in items"
        :key="item.href"
        :href="item.href"
        :target="external(item.href) ? '_blank' : undefined"
        :rel="external(item.href) ? 'noreferrer' : undefined"
        padding="md"
        class="card"
      >
        <ThemeIcon v-if="item.icon" variant="light" size="lg" class="icon" aria-hidden="true">
          <FontAwesomeIcon :icon="item.icon" />
        </ThemeIcon>
        <div class="text">
          <strong>
            {{ item.title }}
            <Badge v-if="item.badge" size="sm" variant="light" :color="item.badgeColor ?? 'blue'">
              {{ item.badge }}
            </Badge>
          </strong>
          <span class="description">{{ item.text }}</span>
        </div>
        <FontAwesomeIcon :icon="faChevronRight" class="arrow" aria-hidden="true" />
      </Card>
    </div>
  </div>
</template>

<style scoped>
.link-cards {
  container-type: inline-size;
  margin-top: 16px;
}

.grid {
  display: grid;
  gap: 12px;
}

.card {
  flex-direction: row;
  align-items: center;
  gap: 16px;
}

.text {
  flex: 1;
  min-width: 0;
}

.text strong {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  color: var(--vp-c-brand-1);
}

.description {
  display: block;
  margin-top: 2px;
  font-size: 13px;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.icon :deep(svg) {
  transition: transform 250ms ease;
}

.arrow {
  flex-shrink: 0;
  font-size: 12px;
  color: var(--vp-c-text-3);
  transition:
    color 190ms ease,
    transform 190ms ease;
}

.card:hover .icon :deep(svg),
.card:focus-visible .icon :deep(svg) {
  transform: scale(1.1);
}

.card:hover .arrow,
.card:focus-visible .arrow {
  color: var(--mantine-primary-color-filled);
  transform: translateX(4px);
}

@container (min-width: 600px) {
  [data-columns='2'] .grid {
    grid-template-columns: repeat(2, 1fr);
  }

  [data-columns='3'] .grid {
    grid-template-columns: repeat(3, 1fr);
  }

  [data-columns='3'] .card {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  [data-columns='3'] .text {
    padding-inline-end: 1.25rem;
  }

  [data-columns='3'] .arrow {
    position: absolute;
    top: var(--mantine-spacing-md);
    right: var(--mantine-spacing-md);
  }
}

@media (prefers-reduced-motion: reduce) {
  .card:hover .icon :deep(svg),
  .card:hover .arrow,
  .card:focus-visible .icon :deep(svg),
  .card:focus-visible .arrow {
    transform: none;
  }
}
</style>
