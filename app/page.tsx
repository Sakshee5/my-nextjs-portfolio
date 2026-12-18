import Link from "next/link";
import { Contact } from "./components/footer";
import Noodle from "./components/noodle";

export default function Home() {
  return (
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
            I studied mechanical engineering at IIT Indore and AI at Duke. At{" "}
            <Link href="/work-ex">Chewy</Link>, I built a shopping assistant and led development of
            a <Link href="/projects/tailwag">social&nbsp;robot</Link>.
          </p>
          <p>
            For fun, I <Link href="/blog">write</Link>, <Link href="/photos">make art</Link>, and{" "}
            <Link href="/projects">build things</Link>.
          </p>
        </div>
        <Contact />
      </div>
      <Noodle />
    </section>
  );
}
