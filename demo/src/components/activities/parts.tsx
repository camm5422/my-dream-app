/* Shared pieces of the grid activities: choice buttons, a row of streets and a line chart. */

export function Chips<T extends string | number>({
  label,
  options,
  value,
  onPick,
}: {
  label: string;
  options: [T, string][];
  value: T;
  onPick: (value: T) => void;
}) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {options.map(([option, text]) => (
        <button
          key={option}
          type="button"
          className="choice"
          aria-pressed={option === value}
          onClick={() => onPick(option)}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

/** Ten houses; the last `dark` of them have no power. */
export function Town({ dark }: { dark: number }) {
  return (
    <div
      className="town"
      role="img"
      aria-label={
        dark === 0 ? "All ten streets have power" : `${dark} of ten streets have no power`
      }
    >
      {Array.from({ length: 10 }, (_, i) => (
        <svg key={i} viewBox="0 0 40 36" className={i < 10 - dark ? "lit" : "unlit"}>
          <path className="house" d="M4 16 20 4l16 12v18H4z" />
          <rect className="window" x="15" y="20" width="10" height="9" />
        </svg>
      ))}
    </div>
  );
}

export function Trace({
  points,
  min,
  max,
  guides,
  unit,
  seconds,
  label,
}: {
  points: [number, number][];
  min: number;
  max: number;
  /** Dashed lines: [value, name] */
  guides: [number, string][];
  unit: string;
  seconds: number;
  label: string;
}) {
  const x = (t: number) => 44 + (t / seconds) * 268;
  const y = (v: number) => 10 + ((max - Math.max(min, Math.min(max, v))) / (max - min)) * 130;
  const path = points
    .map(([t, v], i) => `${i ? "L" : "M"}${x(t).toFixed(1)} ${y(v).toFixed(1)}`)
    .join("");
  return (
    <svg className="trace" viewBox="0 0 320 162" role="img" aria-label={label}>
      {guides.map(([value, name]) => (
        <g key={name}>
          <line className="guide" x1="44" y1={y(value)} x2="312" y2={y(value)} />
          <text x="4" y={y(value) + 4}>
            {value}
          </text>
          <text x="310" y={y(value) - 6} textAnchor="end">
            {name}
          </text>
        </g>
      ))}
      <path className="line" d={path} pathLength={1} />
      <text x="44" y="156">
        0 s
      </text>
      <text x="312" y="156" textAnchor="end">
        {seconds} s
      </text>
      <text x="178" y="156" textAnchor="middle">
        {unit}
      </text>
    </svg>
  );
}
