import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { controller, socialLinks } from "./config";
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
              I learned how machines move at{" "}
              <Link className="school" href="/edu#iit-indore">
                <Image src="/assets/iiti.png" width={26} height={28} alt="" loading="eager" />
                IIT Indore
              </Link>{" "}
              and how they learn at{" "}
              <Link className="school" href="/edu#duke">
                <Image src="/assets/duke.png" width={28} height={28} alt="" loading="eager" />
                Duke
              </Link>
              . <span className="tagline">Now I build robots that do both.</span>
            </p>
            <p>
              At Chewy, I spent months teaching a <Link href="/projects/tailwag">robot dog</Link> to
              share an office with people. It could navigate, perceive, follow, interact and
              remember.
            </p>
            <p>
              That got me hooked on human-robot interaction (HRI). Now I’m building a behavior
              controller that lets robots with different bodies share skills. My first test case?{" "}
              <Link href="/projects/noodle">Noodle</Link>, a simulated desk lamp.
            </p>
          </div>
          <Contact />
        </div>
        <div>
          <Noodle />
          <a className="more lamp-repo" href={controller} target="_blank" rel="noopener noreferrer">
            <FiGithub aria-hidden="true" />
            Want to turn Noodle into a social presence?
            <FiArrowUpRight aria-hidden="true" />
          </a>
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
              <Link href="/projects/tailwag">Tailwag</Link> and ran a three-day field study with 32
              employees. I also trained <Link href="/projects#go2">six movement policies</Link> for
              the Unitree Go2 in MuJoCo.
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
