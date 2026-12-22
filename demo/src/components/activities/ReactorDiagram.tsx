"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";
import parts from "../../../content/data/reactor-parts.json";
import type { Zone } from "@/lib/nav";
import { Chips } from "./parts";

type Id = (typeof parts.parts)[number]["id"];

/** Where each part sits in the drawing: [shape, label position, label]. Generic layout, made up. */
const shapes: Record<Id, { shape: ReactNode; lx: number; ly: number; text: string }> = {
  pool: {
    shape: <rect x="8" y="30" width="150" height="230" rx="14" />,
    lx: 83,
    ly: 252,
    text: "Pool",
  },
  core: {
    shape: <rect x="40" y="110" width="86" height="100" rx="12" />,
    lx: 83,
    ly: 168,
    text: "Core",
  },
  rods: {
    shape: <rect x="62" y="48" width="42" height="52" rx="6" />,
    lx: 83,
    ly: 79,
    text: "Rods",
  },
  sg: {
    shape: <rect x="190" y="110" width="70" height="100" rx="12" />,
    lx: 225,
    ly: 165,
    text: "Steam",
  },
  turbine: {
    shape: <rect x="196" y="30" width="148" height="56" rx="12" />,
    lx: 270,
    ly: 63,
    text: "Turbine + generator",
  },
  cond: {
    shape: <rect x="270" y="230" width="76" height="60" rx="12" />,
    lx: 308,
    ly: 265,
    text: "Cooler",
  },
};

export default function ReactorDiagram({ track }: { track: Zone }) {
  const [id, setId] = useState<Id>("core");
  const part = parts.parts.find((p) => p.id === id)!;
  const onKey = (e: KeyboardEvent, next: Id) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setId(next);
    }
  };
  return (
    <section className="lab" aria-label="Reactor diagram">
      <h3>Tap a part</h3>
      <svg
        className="reactor"
        viewBox="0 0 360 330"
        role="group"
        aria-label="Generic small modular reactor, simplified. Tap a part."
      >
        {parts.parts.map((p) => {
          const s = shapes[p.id as Id];
          return (
            <g
              key={p.id}
              className={`part part-${p.id}`}
              tabIndex={0}
              role="button"
              aria-pressed={p.id === id}
              aria-label={p.name}
              onClick={() => setId(p.id as Id)}
              onKeyDown={(e) => onKey(e, p.id as Id)}
            >
              {s.shape}
              <text x={s.lx} y={s.ly} textAnchor="middle">
                {s.text}
              </text>
            </g>
          );
        })}
        <path
          className="flow"
          d="M126 150 H190 M126 190 H190 M225 110 V86 M300 86 V110 L300 230 M270 262 H225 V210"
        />
        <text className="note" x="180" y="318" textAnchor="middle">
          Dashed lines: heat and water flow. Illustrative.
        </text>
      </svg>
      <div className="partinfo" aria-live="polite">
        <strong>{part.name}</strong>
        <p>{part[track]}</p>
      </div>
      <Chips
        label="Parts"
        options={parts.parts.map((p): [Id, string] => [p.id as Id, p.name])}
        value={id}
        onPick={setId}
      />
    </section>
  );
}
