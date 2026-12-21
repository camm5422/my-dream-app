"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Callout from "@/components/ui/Callout";
import {
  cheapestMethod,
  DIP_LIMIT,
  levels,
  methodIds,
  methods,
  simulateStart,
  startPasses,
  torqueNeeded,
  type LevelId,
  type MethodId,
} from "@/lib/sim/motor";
import { Chips, Town, Trace } from "./parts";

function verdict(level: LevelId, method: MethodId) {
  const result = simulateStart(level, method);
  const percent = Math.round(result.worst * 100);
  if (result.stalls && result.worst > DIP_LIMIT) {
    return {
      kind: "danger" as const,
      title: "Stalled, and the lights went out",
      text: `The voltage dipped ${percent}%, so the motor could not even get moving, and the dip went past this town's limit. Try again.`,
    };
  }
  if (result.stalls) {
    return {
      kind: "danger" as const,
      title: "Motor stalled",
      text: "This load needs a big push to start. At reduced current the motor cannot give it, so it sits drawing current until protection trips it. Try again.",
    };
  }
  if (!startPasses(result)) {
    return {
      kind: "danger" as const,
      title: "Lights went out",
      text: `The motor would start, but the voltage dipped ${percent}%, past this town's ${Math.round(DIP_LIMIT * 100)}% limit. Sensitive equipment tripped across town. Try again.`,
    };
  }
  const flicker = result.worst > 0.08;
  const best = cheapestMethod(level) === method;
  return {
    kind: flicker ? ("warn" as const) : ("info" as const),
    title: flicker ? "Started, lights flickered" : "Clean start",
    text: `Worst dip ${percent}%. ${best ? "And it is the cheapest method that works here." : "It works, but a cheaper method would also do. Can you find it?"}`,
  };
}

export default function MotorMission() {
  const [level, setLevel] = useState<LevelId>(2);
  const [method, setMethod] = useState<MethodId>("dol");
  const [run, setRun] = useState(false);
  const situation = levels[level];
  const chosen = methods[method];
  const result = simulateStart(level, method);
  const outcome = verdict(level, method);
  const dark = result.worst <= DIP_LIMIT ? 0 : result.worst > 0.3 ? 6 : 3;

  return (
    <>
      <section className="lab" aria-label="The situation">
        <h3>The situation</h3>
        <Chips
          label="Level"
          options={[
            [1, "Level 1"],
            [2, "Level 2"],
            [3, "Level 3"],
          ]}
          value={level}
          onPick={(next) => {
            setLevel(next as LevelId);
            setRun(false);
          }}
        />
        <p>
          <strong>
            {situation.megawatts} MW motor driving a{" "}
            {situation.load === "pump"
              ? "water pump (easy to get moving)"
              : "loaded conveyor (heavy to get moving)"}
            .
          </strong>{" "}
          Your grid is {situation.grid}.
        </p>
        <p className="question">
          Starting method <span className="hint">(cheapest first)</span>
        </p>
        <Chips
          label="Starting method"
          options={methodIds.map((id): [MethodId, string] => [id, methods[id].name])}
          value={method}
          onPick={(next) => {
            setMethod(next);
            setRun(false);
          }}
        />
        <p className="hint">{chosen.note}</p>
        <Button onClick={() => setRun(true)}>Start the motor</Button>
      </section>

      <section className="lab" aria-label="What happens" aria-live="polite">
        {run ? (
          <>
            <Trace
              points={result.points}
              min={40}
              max={105}
              guides={[
                [100, "normal"],
                [78, "town limit"],
              ]}
              unit="Voltage (%)"
              seconds={10}
              label={`Worst voltage dip ${Math.round(result.worst * 100)} percent`}
            />
            <p className="hint">
              Starting draw: <strong>{result.draw.toFixed(0)} MVA</strong> against a grid strength
              of {situation.faultLevel} MVA.
            </p>
            <Town dark={dark} />
            <Callout kind={outcome.kind} title={outcome.title}>
              {outcome.text}
            </Callout>
            <p>
              <strong>What just happened?</strong> A motor standing still looks almost like a short
              circuit to the grid. The more current it pulls through a weak grid, the further the
              voltage sags for everyone. But the motor&apos;s turning force falls with roughly the
              square of the voltage, so a deep dip can stop the very motor that caused it.
              {method === "sd" && !result.stalls
                ? " Notice the sharp second dip: that is the switch from star to delta."
                : ""}
              {method === "vsd"
                ? " The drive costs the most and distorts the waveform a little, which may need filtering."
                : ""}
            </p>
          </>
        ) : (
          <>
            <p className="hint">Choose how to start the motor, then press start.</p>
            <Town dark={0} />
          </>
        )}
      </section>

      <details className="maths">
        <summary>Show me the maths</summary>
        <div>
          <p>Motor rating and starting draw:</p>
          <p className="equation">
            rating = {situation.megawatts} MW ÷ 0.8 (efficiency × power factor) ={" "}
            {result.rating.toFixed(1)} MVA
          </p>
          <p className="equation">
            starting draw = {chosen.draw} × rating = {result.draw.toFixed(1)} MVA
          </p>
          <p>A quick estimate of the dip, using the grid&apos;s fault level (its strength):</p>
          <p className="equation">
            dip ≈ draw ÷ (fault level + draw) = {result.draw.toFixed(1)} ÷ ({situation.faultLevel} +{" "}
            {result.draw.toFixed(1)}) = {(result.dip * 100).toFixed(0)}%
          </p>
          <p className="equation">
            starting torque ≈ {chosen.torque} × ({(1 - result.dip).toFixed(2)})² ={" "}
            {result.torque.toFixed(2)} × rated. This load needs more than{" "}
            {torqueNeeded[situation.load]}.
          </p>
          <p className="hint">
            A first estimate only. A real study models cables, transformers, generator voltage
            regulators and the motor itself.
          </p>
        </div>
      </details>
    </>
  );
}
