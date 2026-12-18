import Link from "next/link";
import { TailwagPhotos } from "app/components/tailwag-photos";

export const metadata = { title: "Tailwag at Chewy" };
export default function Tailwag() {
  return (
    <article className="story">
      <Link className="more" href="/projects">
        ← Projects
      </Link>
      <div className="pair story-pair">
        <div>
          <div className="eyebrow">Chewy · Robotics</div>
          <h1>Tailwag</h1>
          <p>When two people approach a talking robot, how does it know whom to face?</p>
          <p>
            I led development of Tailwag, a social quadruped built on the Unitree Go2. My work
            brought conversation, perception, navigation, and expressive motion together on a mobile
            robot.
          </p>
        </div>
        <TailwagPhotos fullSizeLinks />
      </div>
      <div className="reading">
        <h2>Making attention visible</h2>
        <p>
          Which person is speaking and which way should the robot turn? I combined face and speaker
          recognition with spatial cues to direct Tailwag’s attention and keep conversation
          histories separate.
        </p>
        <h2>Letting people interrupt</h2>
        <p>
          Tailwag’s microphone can pick up its own voice. I built a voice pipeline with acoustic
          echo cancellation so a person could interrupt while the robot was speaking. The time to
          first audio was about a second.
        </p>
        <h2>Picking up a conversation</h2>
        <p>
          I mentored an intern building a memory system with Neo4j and vector search. It retrieved
          relevant details from earlier conversations, giving Tailwag context for follow-up
          questions.
        </p>
        <h2>Taking it into the workplace</h2>
        <p>
          I ran a three-day field evaluation to study engagement, usability, and reliability outside
          a scripted demo.
        </p>
        <dl className="numbers">
          <div>
            <dt>32</dt>
            <dd>employees</dd>
          </div>
          <div>
            <dt>60+</dt>
            <dd>interactions</dd>
          </div>
          <div>
            <dt>21 hrs</dt>
            <dd>unattended operation</dd>
          </div>
        </dl>
        <p>
          That experience left me with a question I’m exploring independently. How much can a robot
          tell us about what it’s doing through movement alone?
        </p>
        <Link className="more" href="/projects/noodle">
          Meet Noodle →
        </Link>
      </div>
    </article>
  );
}
