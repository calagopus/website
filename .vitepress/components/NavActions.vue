<script setup lang="ts">
import { faCircleArrowRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
</script>

<template>
  <div class="site-actions">
    <a href="/docs/additional/migrations/pterodactyl">Import Pterodactyl</a>
    <a class="start" href="/docs/panel/installation/"><FontAwesomeIcon :icon="faCircleArrowRight" /> Get Started</a>
  </div>
</template>
