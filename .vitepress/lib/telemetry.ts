export interface Stats {
  status: string;
  generated_at: string;
  window_hours: number;
  instances: number;
  totals: Record<string, number>;
}

export const telemetryApi = 'https://calagopus.com/api/telemetry';

export async function fetchStats(): Promise<Stats | null> {
  return fetch(`${telemetryApi}/stats`, { headers: { accept: 'application/json' } })
    .then((result) => (result.ok ? (result.json() as Promise<Stats>) : null))
    .catch(() => null);
}

export function formatMemory(bytes: number): string {
  const memory = bytes / 1024 ** 4;
  return `${memory.toFixed(memory >= 10 ? 0 : 1)} TiB`;
}
