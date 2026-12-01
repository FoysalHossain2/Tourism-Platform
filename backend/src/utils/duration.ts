const UNITS: Record<string, number> = { s: 1000, m: 60_000, h: 3_600_000, d: 86_400_000 };

/** "15m" -> 900000. Supports s, m, h, d. */
export function durationToMs(value: string): number {
  const match = /^(\d+)\s*([smhd])$/.exec(value.trim());
  if (!match) throw new Error(`Invalid duration "${value}". Use formats like 15m, 12h, 7d.`);
  return Number(match[1]) * UNITS[match[2]];
}
