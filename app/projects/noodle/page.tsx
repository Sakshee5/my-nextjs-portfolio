import Link from "next/link";
import { FiArrowDown, FiArrowUpRight, FiCpu, FiLayers, FiSliders, FiZap } from "react-icons/fi";
import { controller, sdk, voiceGuide } from "app/config";
import Handoff from "./handoff";

export const metadata = { title: "Noodle · Robot behavior controller" };
export default function LampStory() {
  return (
    <article className="story">
      <Link className="more" href="/projects">
        ← Projects
      </Link>
      <div className="pair story-pair">
        <div>
          <div className="eyebrow">Independent project · Robot behavior controller</div>
          <h1>Noodle</h1>
          <p>What happens when a robot needs to do two things with the same motor?</p>
          <p>
            I built a Python <a href={controller}>behavior controller</a> to decide which actions
            can run together, which can pause, and when to resume them. I’m testing it with Noodle,
            a simulated desk lamp with five joints and 29 behaviors.
          </p>
          <p>
            The <Link href="/">homepage lamp</Link> previews a few gestures. To talk to Noodle,{" "}
            <a href={voiceGuide}>
              run the full system on your laptop{" "}
              <FiArrowUpRight aria-hidden="true" style={{ display: "inline" }} />
            </a>
            .
          </p>
        </div>
        <ol className="controller-flow" aria-label="How a nod reaches the simulator">
          {(
            [
              [FiLayers, "Behaviors", "Noodle is swaying to music when you ask for a nod."],
              [
                FiCpu,
                "Behavior controller",
                "Pauses the sway and gives the nod control of the neck.",
              ],
              [FiSliders, "Lamp adapter", "Translates the nod request into a lamp SDK call."],
              [FiZap, "Robot SDK", "Moves the simulated joints while the song keeps playing."],
            ] as const
          ).map(([Icon, title, detail], index) => (
            <li key={title} className={index === 1 ? "decision" : undefined}>
              {index > 0 && <FiArrowDown aria-hidden="true" className="flow-arrow" />}
              <Icon aria-hidden="true" />
              <div>
                <strong>{title}</strong>
                <span>{detail}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="reading">
        <h2>One neck, two jobs</h2>
        <p>
          Playing music requires the speaker. Swaying is optional. Step through the handoff to see
          how the controller lets a nod borrow the neck motors without stopping the song.
        </p>
        <Handoff />
        <h2>From a webcam frame to a moving beam</h2>
        <p>
          In the full Python system, a webcam watches the desk. If one book stays in view for three
          quarters of a second, Noodle can start following it. I use YOLO and ONNX Runtime to detect
          objects locally, then associate detections between frames.
        </p>
        <p>
          The SDK projects the center of a detection onto a plane in the lamp’s coordinate frame. An
          analytic solver chooses joint angles to aim the beam, checking the neck and head limits
          before moving. The fixed plane is an approximation. A book held closer to the camera can
          throw off the aim.
        </p>
        <h2>When should it hold still?</h2>
        <p>
          Ask Noodle for a reminder to drink water and it can point to a bottle as it speaks. If two
          bottles are in view, the lamp skips the gesture. The reminder still matters even when the
          visual cue is ambiguous.
        </p>
        <h2>Could another robot use the same controller?</h2>
        <p>
          I kept the controller independent of the lamp’s joints. A behavior can request a nod
          without knowing how many motors it takes. The <a href={sdk}>lamp adapter and SDK</a>{" "}
          handle the mechanics. A different robot could reuse that behavior by providing its own
          adapter for the same operation.
        </p>
        <p>
          One question I’d like to test with people is whether a brief nod is enough to signal that
          Noodle will return to the task it paused.
        </p>
      </div>
    </article>
  );
}
