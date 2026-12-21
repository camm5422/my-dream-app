"use client";

import { useState, type ReactNode } from "react";
import { countries, countryById } from "@/lib/grids";
import type { Zone } from "@/lib/nav";
import { Chips } from "./parts";

const headings: Record<Zone, string> = {
  kids: "Where shall Cori go?",
  students: "Explore the countries",
  pros: "Compare supplies",
};

function Socket({ type }: { type: string }) {
  const dot = (cx: number, cy: number, r = 6) => (
    <circle key={`${cx}-${cy}`} className="solid" cx={cx} cy={cy} r={r} />
  );
  const line = (x1: number, y1: number, x2: number, y2: number) => (
    <line key={`${x1}-${y1}`} className="slot" x1={x1} y1={y1} x2={x2} y2={y2} />
  );
  const shapes: Record<string, ReactNode> = {
    A: [line(28, 27, 28, 49), line(52, 27, 52, 49)],
    B: [line(28, 22, 28, 42), line(52, 22, 52, 42), dot(40, 58)],
    C: [dot(27, 40), dot(53, 40)],
    D: [dot(40, 24, 7), dot(25, 53, 5), dot(55, 53, 5)],
    F: [dot(28, 40), dot(52, 40), line(36, 14, 44, 14), line(36, 66, 44, 66)],
    G: [line(40, 18, 40, 30), line(18, 52, 30, 52), line(50, 52, 62, 52)],
    I: [line(24, 24, 32, 38), line(56, 24, 48, 38), line(40, 50, 40, 62)],
    M: [dot(40, 22, 9), dot(21, 55, 7), dot(59, 55, 7)],
    O: [dot(26, 34), dot(54, 34), dot(40, 52)],
  };
  return (
    <figure>
      <svg viewBox="0 0 80 80" role="img" aria-label={`Type ${type} socket`}>
        <rect className="plate" x="3" y="3" width="74" height="74" rx="14" />
        {shapes[type]}
      </svg>
      <figcaption>Type {type}</figcaption>
    </figure>
  );
}

/** One tenth of a second of supply: more waves at a higher frequency, taller at a higher voltage. */
function Wave({ volts, hz }: { volts: number; hz: number }) {
  const height = (36 * volts) / 240;
  const cycles = hz / 10;
  let path = "";
  for (let x = 0; x <= 300; x += 2) {
    const v = 45 - height * Math.sin((2 * Math.PI * cycles * x) / 300);
    path += `${x ? "L" : "M"}${x + 10} ${v.toFixed(1)}`;
  }
  return (
    <svg
      className="trace"
      viewBox="0 0 320 90"
      role="img"
      aria-label={`${cycles} waves in one tenth of a second`}
    >
      <line className="guide" x1="10" y1="45" x2="310" y2="45" />
      <path className="wave" d={path} />
    </svg>
  );
}

export default function CountryExplorer({ track }: { track: Zone }) {
  const [id, setId] = useState("SG");
  const country = countryById(id);
  const kids = track === "kids";
  return (
    <section className="lab" aria-label="Country explorer">
      <h3>{headings[track]}</h3>
      <Chips
        label="Country"
        options={countries.map((c): [string, string] => [c.id, c.name])}
        value={id}
        onPick={setId}
      />
      <div className="stats" aria-live="polite">
        <div>
          <span>{kids ? "Push" : "Voltage"}</span>
          <b>{country.volts} V</b>
          <span>
            {kids ? `${country.volts} volts` : track === "pros" ? country.high : "at a home socket"}
          </span>
        </div>
        <div>
          <span>{kids ? "Swings each second" : "Frequency"}</span>
          <b>{country.hz} Hz</b>
          <span>{kids ? `${country.hz} hertz` : "cycles per second"}</span>
        </div>
      </div>
      <div className="sockets">
        {country.plugs.map((type) => (
          <Socket key={type} type={type} />
        ))}
      </div>
      <Wave volts={country.volts} hz={country.hz} />
      <p className="hint">
        A picture of one tenth of a second: more waves means a higher frequency, taller waves mean
        more voltage. Illustrative.
      </p>
      <p>
        <strong>{kids ? "Did you know?" : "Why it matters"}</strong>{" "}
        {kids ? country.kids : country.why}
      </p>
    </section>
  );
}
