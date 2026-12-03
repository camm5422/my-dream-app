import type { Metadata } from "next";
import Link from "next/link";
import { ContactEmail } from "@/components/legal/Detail";
import { bio } from "@/lib/bio";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Littlecore is for learning only. Educational, not for design.",
};

export default function DisclaimerPage() {
  return (
    <article className="legal">
      <h1>Educational, not for design</h1>
      <div className="notice-deep">
        <strong>The short version</strong>
        Everything on Littlecore is for learning. It is simplified and illustrative, built from
        public sources. It must not be used to design, build, operate, license or assess any real
        plant, grid or electrical installation.
      </div>

      <h2>What this means</h2>
      <ul>
        <li>
          <strong>Simplified:</strong> real systems are far more complex. Lessons, diagrams and
          simulators leave out detail on purpose.
        </li>
        <li>
          <strong>Illustrative:</strong> numbers in simulators show how things behave in general.
          They are not data for any specific reactor design or site.
        </li>
        <li>
          <strong>Generic designs only:</strong> we describe general ideas about small modular
          reactors. We do not describe any vendor&apos;s product in detail.
        </li>
        <li>
          <strong>Public sources only:</strong> content comes from open publications, such as those
          listed on the <Link href="/sources">Sources</Link> page.
        </li>
      </ul>

      <h2>Not professional advice</h2>
      <p>
        Nothing here is engineering, safety, legal or regulatory advice. Use qualified engineers and
        the rules of your own country and regulator for any real work.
      </p>

      <h2>Independence</h2>
      <p>{bio.independence}</p>

      <h2>Electrical safety</h2>
      <p>
        Never experiment with mains electricity, batteries or electrical equipment without an adult
        who knows how to do it safely. Kids&apos; activities use only low-voltage kits or on-screen
        simulations.
      </p>

      <h2>Spot a mistake?</h2>
      <p>
        Tell us at <ContactEmail /> and we will check and correct it.
      </p>
    </article>
  );
}
