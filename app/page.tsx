import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { Contact } from "./components/footer";
import { Featured, Writing } from "./components/featured";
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
            I build robots <br />
            that interact <br />
            with <em>people.</em>
          </h1>
          <p className="intro">
            Hi, I’m Sakshee. I work on robotics at <a href="/work-ex">Chewy</a>, exploring how
            robots see, listen, and respond to the people around them.
          </p>
          <Contact />
        </div>
        <Noodle />
      </section>
      <section className="block-section">
        <div className="section-head">
          <h2>Selected work</h2>
          <Link className="more" href="/projects">
            All projects <FiArrowRight />
          </Link>
        </div>
        <Featured />
      </section>
      <section className="block-section">
        <div className="section-head">
          <h2>Writing</h2>
          <Link className="more" href="/blog">
            All writing <FiArrowRight />
          </Link>
        </div>
        <Writing />
      </section>
    </>
  );
}
