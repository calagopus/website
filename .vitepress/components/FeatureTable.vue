<script setup lang="ts">
import { faCheck, faMinus, faXmark } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import { computed } from 'vue';
import { featureCategories } from '../data/features.ts';

const props = defineProps<{ id: string }>();

const panels = ['calagopus', 'pterodactyl', 'pelican', 'amp'] as const;

const category = computed(() => featureCategories.find((c) => c.id === props.id));

function mark(value: boolean | null) {
  if (value === true) return { icon: faCheck, class: 'feature-yes', label: 'Yes' };
  if (value === false) return { icon: faXmark, class: 'feature-no', label: 'No' };
  return { icon: faMinus, class: 'feature-unknown', label: 'Not verified' };
}
</script>

<template>
  <div v-if="category" class="feature-category">
    <p v-if="category.description" class="feature-category-description">{{ category.description }}</p>

    <div v-if="category.rows?.length" class="m-table">
      <table class="feature-table">
        <thead>
          <tr>
            <th class="feature-col-name">Feature</th>
            <th>Calagopus</th>
            <th>Pterodactyl 2.0</th>
            <th>Pelican</th>
            <th>AMP</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in category.rows" :key="row.name">
            <td class="feature-col-name">{{ row.name }}</td>
            <td v-for="panel in panels" :key="panel">
              <FontAwesomeIcon :icon="mark(row[panel]).icon" :class="mark(row[panel]).class" />
              <span class="visually-hidden">{{ mark(row[panel]).label }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-if="category.rows?.length" class="feature-legend">
      <FontAwesomeIcon :icon="faMinus" class="feature-unknown" /> = not independently verified for that product
    </p>

    <ul v-if="category.bullets?.length" class="feature-bullets">
      <li v-for="b in category.bullets" :key="b.name">
        <FontAwesomeIcon :icon="faCheck" class="feature-yes feature-bullet-icon" />
        <span><strong>{{ b.name }}</strong> - {{ b.description }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.feature-category {
  margin: 24px 0 40px;
}

.feature-category-description {
  color: var(--vp-c-text-2);
}

.feature-table thead th {
  text-align: center;
  white-space: nowrap;
}

.feature-table thead th.feature-col-name,
.feature-table td.feature-col-name {
  text-align: left;
}

.feature-table tbody td {
  text-align: center;
}

.feature-table td.feature-col-name {
  font-weight: 500;
  color: var(--vp-c-text-1);
  white-space: nowrap;
}

.feature-yes {
  color: var(--mantine-color-green-6);
}

.feature-no {
  color: var(--mantine-color-red-6);
}

.feature-unknown {
  color: var(--vp-c-text-3);
}

.feature-legend {
  margin: 8px 0 0;
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.feature-bullets {
  list-style: none;
  margin: 16px 0 0;
  padding: 0;
  display: grid;
  gap: 10px;
}

@media (min-width: 768px) {
  .feature-bullets {
    grid-template-columns: repeat(2, 1fr);
    column-gap: 24px;
  }
}

.feature-bullets li {
  display: flex;
  align-items: baseline;
  gap: 10px;
  line-height: 22px;
  color: var(--vp-c-text-2);
}

.feature-bullet-icon {
  flex-shrink: 0;
  font-size: 12px;
  transform: translateY(-1px);
}

.feature-bullets strong {
  color: var(--vp-c-text-1);
}
</style>
