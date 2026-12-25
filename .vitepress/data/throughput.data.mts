import { defineLoader } from 'vitepress';
import { chartSystems, panels, type PanelId } from './benchmarks/index.ts';

function throughput(panel: PanelId, system: string) {
  const bench = panels[panel].systems.find((entry) => entry.system === system);
  const variant = bench?.report.variants.find((entry) => entry.limit.cpus === 1);
  const result = variant?.results.find((entry) => entry.scenario.name === 'settings (unauth)');
  if (result?.kind !== 'load') throw new Error(`Missing settings benchmark for ${panel} on ${system}`);
  return result.throughput;
}

function load() {
  return chartSystems
    .map(({ id, shortName }) => ({
      name: shortName,
      calagopus: Math.round(throughput('calagopus', id)),
      pterodactyl: Math.round(throughput('pterodactyl', id)),
    }))
    .sort((a, b) => b.calagopus - a.calagopus);
}

declare const data: ReturnType<typeof load>;
export { data };
export default defineLoader({ load });
