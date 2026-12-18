import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { socialLinks } from "./config";
import { Contact } from "./components/footer";
import Noodle from "./components/noodle";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">
            <span className="dash" /> Robotics &amp; AI Engineer at{" "}
            <Link href="/work-ex">Chewy</Link>
          </p>
          <h1>
            Hi, I’m <em>Sakshee.</em>
          </h1>
          <div className="intro">
            <p>
              I studied mechanical engineering, built conversational AI, then{" "}
              <Link href="/projects/tailwag">gave it four legs</Link>.
            </p>
            <p>
              For a robot, a <Link href="/projects#go2">paw tap</Link> is a balance problem. To us,
              it can mean “hello.” That’s what draws me to physical AI and human-robot interaction
              (HRI).
            </p>
          </div>
          <Contact />
        </div>
        <Noodle>
          <Link href="/projects/noodle" className="more">
            How Noodle works <FiArrowRight aria-hidden="true" />
          </Link>
        </Noodle>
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
            At IIT Indore, I worked on a tiny robot that rolled through pipes to inspect them. These
            days, I’m trying to make a desk lamp look shy.
          </p>
          <p>
            The detour was through language. A few months into my job at Deloitte, I switched to the
            GenAI team to build products with large language models. I went on to earn a master’s in
            AI at <Link href="/edu">Duke</Link> and win the Duke AI Hackathon.
          </p>
          <p>
            During my internship at <Link href="/work-ex">Chewy</Link>, I led a team of three to win
            the Unbound competition with a conversational shopping assistant. The trust I earned
            there helped me move into robotics.
          </p>
          <p>
            I led development of <Link href="/projects/tailwag">Tailwag</Link>, a social robot dog.
            When two people walked up, who should it turn to? I combined face and speaker
            recognition so Tailwag could face the person talking and pick up the right conversation.
          </p>
          <p>
            I also trained <Link href="/projects#go2">six movement policies</Link> for the Unitree
            Go2 in MuJoCo. When priorities shifted at Chewy and my work on Tailwag ended, I still
            wanted to know how much a robot could say through movement alone. So I started building{" "}
            <Link href="/projects/noodle">Noodle</Link>, my own simulated desk lamp.
          </p>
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
