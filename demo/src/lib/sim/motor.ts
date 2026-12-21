/*
 * "Start the big pump": a large motor starting on a strong or weak grid.
 * The voltage dip is a first estimate from the starting power and the grid's fault level;
 * the motor's torque falls with the square of the voltage. Limits are chosen for a game.
 */
export type MethodId = "dol" | "sd" | "soft" | "vsd";

type Method = {
  name: string;
  /** Starting draw as a multiple of the motor rating */
  draw: number;
  /** Starting torque at full grid voltage, as a share of rated torque */
  torque: number;
  /** Short extra draw at a star to delta changeover */
  spike?: number;
  /** Seconds the start takes */
  seconds: number;
  note: string;
};

export const methods: Record<MethodId, Method> = {
  dol: {
    name: "Direct-on-line",
    draw: 6,
    torque: 1.5,
    seconds: 2.5,
    note: "Switch it straight on.",
  },
  sd: {
    name: "Star-delta",
    draw: 2,
    torque: 0.5,
    spike: 3.5,
    seconds: 5,
    note: "Start connected in star, then switch to delta.",
  },
  soft: {
    name: "Soft starter",
    draw: 2.5,
    torque: 0.26,
    seconds: 6,
    note: "Electronics raise the voltage gently.",
  },
  vsd: {
    name: "Variable speed drive",
    draw: 1.2,
    torque: 1.5,
    seconds: 6,
    note: "Raises the frequency gently too.",
  },
};

/* Listed cheapest first */
export const methodIds: MethodId[] = ["dol", "sd", "soft", "vsd"];

export type LevelId = 1 | 2 | 3;

const weak = "cut off on its own, with only your SMR and a small gas turbine (weak)";

export const levels: Record<
  LevelId,
  { megawatts: number; load: "pump" | "conveyor"; faultLevel: number; grid: string }
> = {
  1: {
    megawatts: 2,
    load: "pump",
    faultLevel: 250,
    grid: "connected to the national grid (strong)",
  },
  2: { megawatts: 5, load: "pump", faultLevel: 60, grid: weak },
  3: { megawatts: 5, load: "conveyor", faultLevel: 60, grid: weak },
};

/** Torque needed to get moving, as a share of rated torque */
export const torqueNeeded = { pump: 0.15, conveyor: 0.9 };

/** The deepest dip this made-up town accepts */
export const DIP_LIMIT = 0.22;

export function simulateStart(levelId: LevelId, methodId: MethodId) {
  const level = levels[levelId];
  const method = methods[methodId];
  const rating = level.megawatts / 0.8; // MVA: divide by efficiency x power factor
  const draw = method.draw * rating;
  const dip = draw / (level.faultLevel + draw);
  const spike = method.spike
    ? (method.spike * rating) / (level.faultLevel + method.spike * rating)
    : 0;
  const torque = method.torque * (1 - dip) ** 2;
  const stalls = torque <= torqueNeeded[level.load];
  const worst = Math.max(dip, stalls ? 0 : spike);
  const run = stalls ? 7 : method.seconds;
  const gentle = methodId === "soft" || methodId === "vsd";

  const points: [number, number][] = [];
  for (let i = 0; i <= 500; i++) {
    const t = i / 50;
    let volts = 1;
    if (t >= 1 && t < 1 + run) {
      volts = 1 - dip * (gentle ? Math.min(1, (t - 1) / 1.2) : 1 - (0.25 * (t - 1)) / run);
      const changeover = 1 + run * 0.7;
      if (spike && !stalls && t > changeover && t < changeover + 0.25) volts = 1 - spike;
    } else if (t >= 1 + run) {
      volts = 0.99;
    }
    points.push([t, volts * 100]);
  }
  return { rating, draw, dip, worst, torque, stalls, points };
}

export function startPasses(result: ReturnType<typeof simulateStart>) {
  return !result.stalls && result.worst <= DIP_LIMIT;
}

export function cheapestMethod(level: LevelId) {
  return methodIds.find((id) => startPasses(simulateStart(level, id)));
}
