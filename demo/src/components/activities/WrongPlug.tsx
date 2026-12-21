"use client";

import { useState } from "react";
import Callout from "@/components/ui/Callout";
import { countries, countryById, type Country } from "@/lib/grids";
import type { Zone } from "@/lib/nav";

type Gadget = {
  name: string;
  label: string;
  plug: "A" | "G";
  min: number;
  max: number;
  hz: number[];
  kind: "any" | "heater" | "clock";
};

const gadgets: Record<string, Gadget> = {
  charger: {
    name: "Phone charger",
    label: "100-240 V, 50/60 Hz",
    plug: "G",
    min: 100,
    max: 240,
    hz: [50, 60],
    kind: "any",
  },
  dryer: {
    name: "Hair dryer bought in the US",
    label: "120 V, 60 Hz",
    plug: "A",
    min: 110,
    max: 127,
    hz: [60],
    kind: "heater",
  },
  kettle: {
    name: "Kettle bought in Singapore",
    label: "220-240 V, 50-60 Hz",
    plug: "G",
    min: 220,
    max: 240,
    hz: [50, 60],
    kind: "heater",
  },
  clock: {
    name: "Plug-in clock bought in the US",
    label: "120 V, 60 Hz",
    plug: "A",
    min: 110,
    max: 127,
    hz: [60],
    kind: "clock",
  },
};

const fitsInto = { A: ["A", "B"], G: ["G"] };

const headings: Record<Zone, string> = {
  kids: "Will it work there?",
  students: "Test your packing",
  pros: "Off-rating equipment",
};

type Level = "info" | "warn" | "danger";
type Check = { level: Level; title: string; text: string };

function check(gadget: Gadget, country: Country) {
  const fits = country.plugs.some((p) => fitsInto[gadget.plug].includes(p));
  const plug: Check = fits
    ? { level: "info", title: "Plug", text: "The plug fits a socket used here." }
    : { level: "warn", title: "Plug", text: "The plug does not fit. It needs a plug adapter." };

  let volts: Check = {
    level: "info",
    title: "Voltage",
    text: `${country.volts} V is within what the label allows.`,
  };
  if (country.volts > gadget.max) {
    volts = {
      level: "danger",
      title: "Voltage",
      text: `${country.volts} V is far too much. It can overheat, break or start a fire.`,
    };
  } else if (country.volts < gadget.min) {
    const quarter =
      country.volts < gadget.min / 1.5 ? ": about a quarter of its normal heat, or less" : "";
    volts = {
      level: "warn",
      title: "Voltage",
      text:
        gadget.kind === "heater"
          ? `${country.volts} V is too little. It heats weakly${quarter}.`
          : `${country.volts} V is lower than the label. It may not work properly.`,
    };
  }

  let hz: Check = { level: "info", title: "Frequency", text: `${country.hz} Hz is fine.` };
  if (!gadget.hz.includes(country.hz)) {
    hz =
      gadget.kind === "clock"
        ? {
            level: "warn",
            title: "Frequency",
            text: "This clock counts the waves. At 50 Hz it loses 10 minutes every hour.",
          }
        : {
            level: "info",
            title: "Frequency",
            text: `The label says ${gadget.hz.join("/")} Hz. It matters much less than the voltage for this gadget.`,
          };
  }
  return { fits, checks: [plug, volts, hz] };
}

export default function WrongPlug({ track }: { track: Zone }) {
  const [gadgetId, setGadget] = useState("dryer");
  const [countryId, setCountry] = useState("SG");
  const gadget = gadgets[gadgetId];
  const { fits, checks } = check(gadget, countryById(countryId));

  const danger = checks.some((c) => c.level === "danger");
  const warned = checks[1].level !== "info" || checks[2].level !== "info";
  const verdict: [Level, string, string] = danger
    ? [
        "danger",
        "Stop: do not plug it in",
        "An adapter would make it fit, but the voltage would still be wrong.",
      ]
    : warned
      ? [
          "warn",
          "It will not work properly",
          "Leave it at home, or ask a grown-up about the right converter.",
        ]
      : !fits
        ? [
            "info",
            "Fine with a plug adapter",
            "The adapter changes only the shape." +
              (gadgetId === "kettle"
                ? " A kettle draws a lot of power, so the adapter must be rated for it."
                : ""),
          ]
        : ["info", "Good to go", "The plug fits and the label matches."];

  return (
    <section className="lab" aria-label="Wrong plug">
      <h3>{headings[track]}</h3>
      <label className="pick">
        Gadget
        <select value={gadgetId} onChange={(e) => setGadget(e.target.value)}>
          {Object.entries(gadgets).map(([id, g]) => (
            <option key={id} value={id}>
              {g.name}
            </option>
          ))}
        </select>
      </label>
      <p className="hint">
        Its label says: <strong>{gadget.label}</strong>
      </p>
      <label className="pick">
        Take it to
        <select value={countryId} onChange={(e) => setCountry(e.target.value)}>
          {countries.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
      <div className="outcome" aria-live="polite">
        <ul className="checks">
          {checks.map((c) => (
            <li key={c.title}>
              <span className={`mark ${c.level}`} aria-hidden="true">
                {c.level === "info" ? "✓" : "!"}
              </span>
              <span>
                <strong>{c.title}:</strong> {c.text}
              </span>
            </li>
          ))}
        </ul>
        <Callout kind={verdict[0]} title={verdict[1]}>
          {verdict[2]}
        </Callout>
      </div>
      <p className="hint">Never try this for real. Check labels with an adult.</p>
    </section>
  );
}
