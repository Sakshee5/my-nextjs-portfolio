import Link from "next/link";
import { FiArrowDown, FiArrowUpRight, FiCpu, FiLayers } from "react-icons/fi";
import { controller, sdk, voiceGuide } from "app/config";
import Handoff from "./handoff";

export const metadata = { title: "Noodle · Robot behavior controller" };

export default function NoodleStory() {
  return (
    <article className="story">
      <Link className="more" href="/projects">
        ← Projects
      </Link>
      <div className="pair story-pair">
        <div>
          <div className="eyebrow">Independent project · Robot behavior controller</div>
          <h1>Noodle</h1>
          <p>Could a robot dog and a lamp share the code for a nod?</p>
          <p>
            I’m building a Python behavior controller that separates interaction logic from
            hardware. I can write a greeting once and have it request a nod. Each robot’s adapter
            calls its own SDK to make that nod happen.
          </p>
          <p>
            My first integration is Noodle, a simulated desk lamp with five joints. Its 29 behaviors
            include tracking objects, responding to speech, and moving to music.
          </p>
          <div className="controller-links">
            <a className="more" href={controller}>
              View controller on GitHub <FiArrowUpRight aria-hidden="true" />
            </a>
            <a className="more" href={voiceGuide}>
              Run Noodle <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
        <figure
          className="controller-flow"
          aria-label="How a shared behavior connects to different robots"
        >
          <div className="flow-step">
            <FiLayers aria-hidden="true" />
            <div>
              <strong>Behaviors</strong>
              <span>Each behavior declares what triggers it and which resources it needs.</span>
            </div>
          </div>
          <FiArrowDown aria-hidden="true" className="flow-arrow" />
          <div className="flow-step decision">
            <FiCpu aria-hidden="true" />
            <div>
              <strong>Behavior controller</strong>
              <span>Decides what can run together, what needs to pause, and when to resume.</span>
            </div>
          </div>
          <div className="robot-paths">
            <div>
              <strong>Noodle</strong>
              <span>Lamp adapter</span>
              <FiArrowDown aria-hidden="true" />
              <a href={sdk}>
                Lamp SDK <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
            <div>
              <strong>Another robot</strong>
              <span>Custom adapter</span>
              <FiArrowDown aria-hidden="true" />
              <span>Its own SDK</span>
            </div>
          </div>
        </figure>
      </div>
      <div className="reading">
        <h2>One neck, two jobs</h2>
        <p>
          Noodle is swaying to a song when you ask for a nod. Both movements need the same motors.
          Step through the handoff to see what pauses and what keeps playing.
        </p>
        <Handoff />
      </div>
    </article>
  );
}
