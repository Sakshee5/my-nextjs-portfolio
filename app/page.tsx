import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { introLine, socialLinks, voiceGuide } from "./config";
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
            <p>{introLine}</p>
            <p>
              After a few months building <Link href="/projects/tailwag">Tailwag</Link>, a social
              quadruped, I was hooked on human-robot interaction (HRI). Now I’m building the
              behavior controller behind <Link href="/projects/noodle">Noodle</Link>, my own
              embodied social companion.
            </p>
          </div>
          <Contact />
        </div>
        <div>
          <Noodle />
          <div className="lamp-links">
            <Link href="/projects/noodle" className="more">
              Explore the behavior controller <FiArrowRight aria-hidden="true" />
            </Link>
            <a className="more" href={voiceGuide}>
              Wanna talk to Noodle? Set up voice <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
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
          <ol className="career-path">
            <li>
              At <Link href="/edu">IIT Indore</Link>, I studied mechanical engineering and worked on
              a tiny robot that rolled through pipes to inspect them. Computer vision was my way
              into software and AI.
            </li>
            <li>
              A few months into my job at <Link href="/work-ex">Deloitte</Link>, I switched to the
              generative AI solutioning team. I started building products with large language models
              just as the field was taking off.
            </li>
            <li>
              I went to <Link href="/edu">Duke</Link> for a master’s in AI and won the Duke AI
              Hackathon. As an intern at <Link href="/work-ex">Chewy</Link>, I led a team of three
              to win the Unbound competition with a conversational shopping assistant.
            </li>
            <li>
              The trust I earned there helped me move into physical AI. I led development of{" "}
              <Link href="/projects/tailwag">Tailwag</Link> and combined face and speaker
              recognition so it could turn toward whoever was talking. I also trained{" "}
              <Link href="/projects#go2">six movement policies</Link> for the Unitree Go2 in MuJoCo.
            </li>
            <li>
              When priorities shifted and my work on Tailwag ended, one question stuck with me. How
              does a robot decide when to join in and when to give you space? That’s what I’m
              exploring on my own with <Link href="/projects/noodle">Noodle</Link>.
            </li>
          </ol>
          <p className="reflection">
            A lot of my career has been saying yes before I felt ready, then figuring it out along
            the way.
          </p>
          <p className="invitation">
            Working on physical AI or HRI?{" "}
            <a href={"mailto:" + socialLinks.email}>
              I’d love to talk <FiArrowUpRight aria-hidden="true" />
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
