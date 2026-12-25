<script setup lang="ts">
import { faCircleArrowRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import { onMounted, ref } from 'vue';
import { formatCount } from '../lib/format.ts';
import { fetchStats, formatMemory, type Stats } from '../lib/telemetry.ts';

const stats = ref<Stats | null>(null);
onMounted(async () => {
  const snapshot = await fetchStats();
  if (snapshot?.status === 'ok') stats.value = snapshot;
});
</script>

<template>
  <section class="usage" aria-labelledby="usage-heading">
    <h2 id="usage-heading">Calagopus in numbers</h2>
    <dl v-if="stats">
      <div>
        <dt>Reporting panels</dt>
        <dd>{{ formatCount(stats.instances) }}</dd>
      </div>
      <div>
        <dt>Managed servers</dt>
        <dd>{{ formatCount(stats.totals.servers) }}</dd>
      </div>
      <div>
        <dt>Total node memory</dt>
        <dd>{{ formatMemory(stats.totals.node_memory_bytes) }}</dd>
      </div>
    </dl>
    <p v-else>See how many panels, servers and nodes are running Calagopus.</p>
    <a href="/docs/about/telemetry"><FontAwesomeIcon :icon="faCircleArrowRight" /> Explore usage and telemetry</a>
  </section>
</template>

<style scoped>
.usage {
  --heading-size: clamp(22px, 2vw, 28px);
  display: grid;
  place-items: center;
  align-content: center;
  gap: 30px;
  min-height: 296px;
  padding: 36px 16px;
  text-align: center;
  border-radius: 20px;
  background: linear-gradient(62deg, #00879d, #004bb8 20%, #006ab6 70%, #0052b5);
  color: #fff;
}
dl {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  width: min(100%, 1280px);
}
dl div {
  display: flex;
  flex-direction: column-reverse;
  gap: 8px;
}
dd {
  font: 750 clamp(32px, 4vw, 60px)/1.15 var(--vp-font-family-base);
  letter-spacing: -0.035em;
}
dt {
  font-size: clamp(15px, 1.35vw, 19px);
}
a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
}
a:hover {
  text-decoration: underline;
}
@media (max-width: 680px) {
  dl {
    grid-template-columns: 1fr;
    gap: 22px;
  }
}
</style>
