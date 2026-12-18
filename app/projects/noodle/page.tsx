import Link from "next/link";
import Noodle from "app/components/noodle";
import { controller, sdk } from "app/config";
import Handoff from "./handoff";

export const metadata = { title: "Noodle, an expressive robot lamp" };
export default function LampStory() {
  return (
    <article className="story">
      <Link className="more" href="/projects">
        ← Projects
      </Link>
      <div className="pair story-pair">
        <div>
          <div className="eyebrow">Independent project · Simulation</div>
          <h1>Noodle</h1>
          <p>How can a lamp show that it heard you?</p>
          <p>
            I gave a simulated desk lamp five joints, a voice, and a light. A small nod can
            acknowledge a request. A pause and a lean forward can suggest curiosity.
          </p>
          <p>
            Move your cursor anywhere on the page or tap the lamp for a nod. This browser demo uses
            the same robot model as my simulator and runs without a camera or microphone.
          </p>
        </div>
        <Noodle />
      </div>
      <div className="reading">
        <h2>One neck, two jobs</h2>
        <p>
          Imagine Noodle swaying along to a song. You ask for a nod. The two movements need the same
          neck, but the music can keep playing. Step through the handoff below.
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
        <h2>Two pieces of software</h2>
        <p>
          The <a href={controller}>behavior controller</a> decides what runs and when. Its laptop
          profile brings together 29 behaviors, including object tracking, voice interaction,
          reminders, and gestures. The <a href={sdk}>robot SDK</a> translates commands into joint
          motion, light, and audio. An adapter keeps lamp-specific details out of the controller.
        </p>
        <p>
          One question I’d like to test with people is whether a brief nod is enough to signal that
          Noodle will return to the task it paused.
        </p>
        <Link className="more" href="/blog/one-neck">
          Read the engineering note →
        </Link>
      </div>
    </article>
  );
}
