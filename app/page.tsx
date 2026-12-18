import Image from "next/image";
import Link from "next/link";
import { Contact } from "./components/footer";
import Noodle from "./components/noodle";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">
            <span className="dash" /> Robotics &amp; AI Engineer
          </p>
          <h1>
            Hi, I’m <em>Sakshee.</em>
          </h1>
          <div className="intro">
            <p>
              I work on robotics at <Link href="/work-ex">Chewy</Link>. I’m especially interested in
              how a robot can show you it’s listening before it says a word.
            </p>
            <p>
              For fun, I <Link href="/blog">write</Link>, <Link href="/play#art">make art</Link>,
              and <Link href="/projects">build things</Link>.
            </p>
          </div>
          <Contact />
        </div>
        <Noodle />
      </section>
      <section className="my-story" id="my-story" aria-labelledby="story-heading">
        <div className="story-intro">
          <h2 className="eyebrow" id="story-heading">
            <span className="dash" /> My story
          </h2>
          <p>
            Builder. Learner. <em>Adapter.</em>
          </p>
        </div>
        <Image
          src="/profile.jpeg"
          width={360}
          height={390}
          alt="Sakshee holding a hackathon trophy"
        />
        <div className="copy">
          <p>
            I went from mechanical engineering at IIT Indore to generative AI at Deloitte and
            eventually found my way back to the physical world through robotics.
          </p>
          <p>
            I joined Deloitte without having it all figured out. Within months, I’d moved to the
            GenAI solutioning team and started building products with large language models just as
            the field was taking off.
          </p>
          <p>
            Learning on the fly became a habit. I went to <Link href="/edu">Duke</Link> for a
            master’s in AI and won the Duke AI Hackathon. Later, as an AI Innovator intern at Chewy,
            I led a team of three to win the company’s hackathon-style Unbound competition with a
            conversational shopping assistant.
          </p>
          <p>
            The trust I earned at Chewy opened the door to physical AI. I led development of{" "}
            <Link href="/projects/tailwag">Tailwag</Link>, a social robot that could turn toward the
            person speaking and pick up a conversation where it left off. Building that kind of
            embodied conversational intelligence meant bringing perception, dialogue, memory,
            navigation, and expressive motion together.
          </p>
          <p>
            Today, my robotics work at Chewy includes robot learning. When priorities shifted and my
            work on Tailwag ended, I wanted to keep exploring human-robot interaction (HRI). So I
            started building <Link href="/projects/noodle">Noodle</Link> on my own.
          </p>
          <p className="reflection">
            A lot of my career has been saying yes before feeling fully ready, trusting that if I
            stay curious enough, I’ll figure it out along the way.
          </p>
        </div>
      </section>
    </>
  );
}
