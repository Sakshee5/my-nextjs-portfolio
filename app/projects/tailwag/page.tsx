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
          <p>
            I led development of Tailwag, a social quadruped built on the Unitree Go2. We combined
            perception, memory, and navigation so it could recognize people, remember conversations,
            and find its way around the office.
          </p>
          <p>
            Tailwag could go to a specific location, follow someone around, or deliver a message to
            a coworker. It could even play fetch, picking up a ball with its magnetic snout.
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
          Working on Tailwag got me thinking about how much of a robot’s behavior I could reuse if
          the next robot had a completely different body.
        </p>
        <Link className="more" href="/projects/noodle">
          Explore Noodle’s behavior controller →
        </Link>
      </div>
    </article>
  );
}
