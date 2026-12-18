import Image from "next/image";
import Link from "next/link";
import { Contact } from "app/components/footer";

export const metadata = { title: "About" };

export default function About() {
  return (
    <section className="subpage narrow">
      <div className="bio">
        <div className="copy">
          <h1>Hi, I’m Sakshee.</h1>
          <p>
            My first robot projects involved inspecting pipes and finding defects in steel. These
            days I spend a lot more time thinking about how a robot should respond when someone
            walks up and says hello.
          </p>
          <p>
            I studied mechanical engineering at IIT Indore, built generative AI tools at Deloitte,
            and earned my master’s in AI at Duke. At Chewy, I get to bring movement and conversation
            together on a real robot.
          </p>
          <p>
            At home I’m building <Link href="/projects/noodle">Noodle</Link>, a simulated robot
            lamp. I’m curious how much I can say with a little light and a tilt of the head.
          </p>
          <Contact />
        </div>
        <Image src="/profile.jpeg" alt="Sakshee Patil" width={300} height={330} priority />
      </div>
      <h2 id="education">Education</h2>
      <article className="entry">
        <span className="meta">2024 – 2025</span>
        <div>
          <h3>Duke University · M.Eng. in Artificial Intelligence</h3>
          <p>
            GPA 4.0. I worked on ClassWise at CREATE and won the First Grand Prize and Best Use of
            Agents awards at the DukeAI Hackathon.
          </p>
        </div>
      </article>
      <article className="entry">
        <span className="meta">2018 – 2022</span>
        <div>
          <h3>IIT Indore · B.Tech. in Mechanical Engineering</h3>
          <p>
            I led a ten-person team to a silver medal at the Inter IIT Technical Meet and
            co-authored a book chapter on detecting defects in steel.
          </p>
        </div>
      </article>
      <Link className="more" href="/photos">
        A few photos from my life →
      </Link>
    </section>
  );
}
