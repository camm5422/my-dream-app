/*
 * "Hold the frequency": a made-up town grid where a wind farm trips.
 * Frequency follows the swing equation; gas and hydro governors answer with droop.
 * Numbers are chosen for a game. Real power stations respond more slowly.
 */
const F0 = 50; // Hz
const STORED = 3600; // MW·s of spinning energy
const LOAD = 650; // MW
export const LOSS = 100; // MW from the wind farm
export const GAS_RATING = 300;
const HYDRO_RATING = 200;
const HYDRO_SPARE = 40;
const SHED_BLOCK = 65; // MW switched off per stage, a tenth of the town

export type FrequencyChoice = { spare: number; gasDroop: number; hydroDroop: number };

export function rateOfFall() {
  return (F0 * LOSS) / (2 * STORED);
}

/** Extra gas power, in MW, for every 0.1 Hz the frequency drops. */
export function gasPerTenthHertz(droop: number) {
  return (0.1 / F0 / (droop / 100)) * GAS_RATING;
}

export function simulateFrequency({ spare, gasDroop, hydroDroop }: FrequencyChoice) {
  const dt = 0.02;
  const points: [number, number][] = [];
  let df = 0;
  let gas = 0;
  let hydro = 0;
  let shed = 0;
  let stages = 0;
  let low = F0;
  let blackout = false;
  for (let i = 0; i <= 3000; i++) {
    const t = i * dt;
    if (i % 10 === 0) points.push([t, blackout ? 47.5 : F0 + df]);
    if (blackout || t < 2) continue;
    const wanted = (droop: number, rating: number) =>
      Math.max(0, (-df / F0 / (droop / 100)) * rating);
    gas += ((Math.min(spare, wanted(gasDroop, GAS_RATING)) - gas) * dt) / 2;
    hydro += ((Math.min(HYDRO_SPARE, wanted(hydroDroop, HYDRO_RATING)) - hydro) * dt) / 4;
    // Loads such as motors draw a little less when the frequency falls
    const imbalance = -LOSS + gas + hydro + shed - (1.5 * LOAD * df) / F0;
    df += (F0 / (2 * STORED)) * imbalance * dt;
    low = Math.min(low, F0 + df);
    if (stages === 0 && F0 + df < 48.8) {
      stages = 1;
      shed += SHED_BLOCK;
    }
    if (stages === 1 && F0 + df < 48.4) {
      stages = 2;
      shed += SHED_BLOCK;
    }
    if (F0 + df < 47.5) blackout = true;
  }
  return { points, low, stages, blackout, gas, hydro };
}
