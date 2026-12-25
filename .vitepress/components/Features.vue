<script setup lang="ts">
import { data as systems } from '../data/throughput.data.mts';
import { formatCount } from '../lib/format.ts';
</script>

<template>
  <section class="performance" aria-labelledby="performance-heading">
    <div>
      <h2 id="performance-heading">API performance</h2>
      <p>
        We limited each panel to one CPU core and measured how many requests per second it could serve on its public
        settings endpoint.
      </p>
      <a href="/docs/about/benchmarks">See all benchmarks and test conditions</a>
    </div>
    <table>
      <caption>
        Requests per second
      </caption>
      <thead>
        <tr>
          <th scope="col">CPU</th>
          <th scope="col">Calagopus</th>
          <th scope="col">Pterodactyl</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="system in systems" :key="system.name">
          <th scope="row">{{ system.name }}</th>
          <td>
            <span class="meter" aria-hidden="true">
              <span :style="{ width: (system.calagopus / systems[0].calagopus) * 100 + '%' }"></span>
            </span>
            {{ formatCount(system.calagopus) }}
          </td>
          <td>{{ formatCount(system.pterodactyl) }}</td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<style scoped>
.performance {
  display: grid;
  grid-template-columns: 32% minmax(0, 1fr);
  gap: 8%;
  align-items: center;
  padding-block: clamp(32px, 4vw, 64px);
  border-block: 1px solid var(--vp-c-divider);
}
p {
  margin: 20px 0;
  color: var(--vp-c-text-2);
  line-height: 1.55;
}
a {
  color: var(--vp-c-brand-1);
}
a:hover {
  text-decoration: underline;
}
table {
  border-collapse: collapse;
  font-variant-numeric: tabular-nums;
  text-align: right;
}
caption {
  text-align: left;
  font-weight: 600;
  font-size: 18px;
  margin-bottom: 12px;
}
th,
td {
  padding: 10px 0;
}
th {
  font-weight: 500;
  text-align: inherit;
}
tr > :first-child {
  text-align: left;
}
tr > :last-child {
  padding-left: 12px;
}
thead {
  font-size: 14px;
  color: var(--vp-c-text-2);
}
tbody tr {
  border-top: 1px solid var(--vp-c-divider);
}
td:nth-child(2) {
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
.meter {
  display: inline-block;
  vertical-align: middle;
  width: clamp(72px, 22vw - 100px, 225px);
  margin-right: 16px;
  background: var(--vp-c-default-soft);
}
.meter,
.meter span {
  border-radius: 3px;
  height: 6px;
}
.meter span {
  display: block;
  background: var(--vp-c-brand-2);
}
@media (max-width: 760px) {
  .performance {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}
@media (max-width: 540px) {
  .meter {
    display: none;
  }
  table,
  thead {
    font-size: 13px;
  }
}
</style>
