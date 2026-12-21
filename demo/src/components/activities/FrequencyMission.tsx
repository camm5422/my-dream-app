"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Callout from "@/components/ui/Callout";
import {
  gasPerTenthHertz,
  LOSS,
  rateOfFall,
  simulateFrequency,
  type FrequencyChoice,
} from "@/lib/sim/frequency";
import { Chips, Town, Trace } from "./parts";

function verdict(result: ReturnType<typeof simulateFrequency>, spare: number) {
  if (result.blackout) {
    return {
      kind: "danger" as const,
      title: "Blackout",
      text: "Frequency fell so far that the power stations disconnected to protect themselves. The whole town is dark. Try again.",
    };
  }
  if (result.stages) {
    return {
      kind: "warn" as const,
      title: result.stages === 1 ? "One street went dark" : "Two streets went dark",
      text: "The grid switched off some customers on purpose to stop the fall. That is called load shedding. It saved the rest of the town. Try again.",
    };
  }
  return {
    kind: "info" as const,
    title: "Lights stayed on",
    text:
      spare > 60
        ? "Well done. Spare power costs money every hour. Can you do it with less?"
        : "Excellent: lights on with less spare power, so less money burned.",
  };
}

export default function FrequencyMission() {
  const [choice, setChoice] = useState<FrequencyChoice>({
    spare: 20,
    gasDroop: 12,
    hydroDroop: 8,
  });
  const [run, setRun] = useState(false);
  const pick = (part: Partial<FrequencyChoice>) => {
    setChoice({ ...choice, ...part });
    setRun(false);
  };
  const result = run ? simulateFrequency(choice) : null;
  const outcome = result && verdict(result, choice.spare);

  return (
    <>
      <section className="lab" aria-label="Control desk">
        <h3>Your control desk</h3>
        <p className="question">Spare power held ready on the gas station</p>
        <Chips
          label="Spare power"
          options={[
            [20, "20 MW (cheap)"],
            [60, "60 MW"],
            [110, "110 MW (costly)"],
          ]}
          value={choice.spare}
          onPick={(spare) => pick({ spare })}
        />
        <p className="question">Gas droop</p>
        <Chips
          label="Gas droop"
          options={[
            [4, "4% (strong push)"],
            [8, "8%"],
            [12, "12% (gentle)"],
          ]}
          value={choice.gasDroop}
          onPick={(gasDroop) => pick({ gasDroop })}
        />
        <p className="question">
          Hydro droop <span className="hint">(40 MW spare, slower to respond)</span>
        </p>
        <Chips
          label="Hydro droop"
          options={[
            [4, "4%"],
            [8, "8%"],
            [12, "12%"],
          ]}
          value={choice.hydroDroop}
          onPick={(hydroDroop) => pick({ hydroDroop })}
        />
        <Button onClick={() => setRun(true)}>Trip the wind farm</Button>
      </section>

      <section className="lab" aria-label="What happens" aria-live="polite">
        {result && outcome ? (
          <>
            <Trace
              points={result.points}
              min={47.5}
              max={50.2}
              guides={[
                [50, "normal"],
                [48.8, "streets switch off"],
              ]}
              unit="Frequency (Hz)"
              seconds={60}
              label={`Frequency falls to ${result.low.toFixed(2)} hertz`}
            />
            <p className="hint">
              Lowest point: <strong>{result.low.toFixed(2)} Hz</strong>. Gas added{" "}
              {result.gas.toFixed(0)} MW, hydro added {result.hydro.toFixed(0)} MW.
            </p>
            <Town dark={result.blackout ? 10 : result.stages} />
            <Callout kind={outcome.kind} title={outcome.title}>
              {outcome.text}
            </Callout>
            <p>
              <strong>What just happened?</strong> When the wind farm tripped, the town was using
              more than was being made. The missing energy came out of the spinning generators,
              including your SMR&apos;s, so they slowed down and frequency fell. Gas and hydro
              noticed the slower speed and opened up. Droop decides how hard each one pushes, and
              spare power decides how far it can go.
            </p>
            <p>
              Frequency settles a little below 50 Hz. Bringing it back to 50 is a second, slower job
              for the operator.
            </p>
          </>
        ) : (
          <>
            <p className="hint">Set the three controls, then run the event.</p>
            <Town dark={0} />
          </>
        )}
      </section>

      <details className="maths">
        <summary>Show me the maths</summary>
        <div>
          <p>
            <strong>Droop</strong> is how far frequency must change to move a generator from no
            output to full output, as a percentage.
          </p>
          <p className="equation">extra power = (frequency drop ÷ 50) ÷ droop × rating</p>
          <p>
            Your gas station at {choice.gasDroop}% adds about{" "}
            <strong>{gasPerTenthHertz(choice.gasDroop).toFixed(0)} MW for every 0.1 Hz</strong> of
            drop, until its spare power runs out.
          </p>
          <p>
            How fast frequency starts to fall depends on the energy stored in spinning machines:
          </p>
          <p className="equation">
            Hz per second = 50 × lost power ÷ (2 × stored energy) = 50 × {LOSS} ÷ (2 × 3600) ={" "}
            {rateOfFall().toFixed(2)}
          </p>
          <p className="hint">Less spinning energy means a faster fall and less time to respond.</p>
        </div>
      </details>
    </>
  );
}
