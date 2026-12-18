import Link from "next/link";
import { TailwagPhotos } from "./tailwag-photos";
import { FiArrowUpRight } from "react-icons/fi";

function NoodleArt() {
  return (
    <div className="art night" aria-hidden="true">
      <i className="beam" />
      <img src="/noodle/portrait.png" alt="" />
      <svg viewBox="0 0 540 260" fill="none" stroke="currentColor">
        <g transform="translate(108 137) rotate(-9)" strokeWidth="2.1" strokeLinejoin="round">
          <path d="M-63 2Q-27-6 0 10Q29-6 63 2L60 71Q28 63 0 77Q-31 63-60 71Z" fill="#383733" />
          <path d="M0 10V76M-52 17Q-25 13-10 24M-52 28Q-25 24-10 35M-52 39Q-25 35-10 46M-52 50Q-25 46-19 53M52 17Q25 13 10 24M52 28Q25 24 10 35M52 39Q25 35 10 46" />
        </g>
        <path d="M40 121v-13h14M184 108h14v13M40 226v13h14M184 239h14v-13" strokeWidth="2" />
        <path d="M202 131L308 86" strokeDasharray="4 5" />
      </svg>
    </div>
  );
}

const projects = [
  {
    title: "Tailwag",
    label: "Chewy",
    href: "/projects/tailwag",
    text: "A social robot dog that could navigate the office, follow people, deliver messages, and fetch a ball with its magnetic snout.",
  },
  {
    title: "Noodle",
    label: "Independent project",
    href: "/projects/noodle",
    text: "A behavior controller designed to work across different robots. I’m testing it on a simulated desk lamp with 29 behaviors.",
  },
];

export function Featured() {
  return (
    <div className="pair">
      {projects.map(({ title, label, href, text }) => (
        <Link href={href} className="project" key={href}>
          {title === "Noodle" ? <NoodleArt /> : <TailwagPhotos />}
          <div className="project-title">
            <h3>{title}</h3>
            <span>{label}</span>
            <FiArrowUpRight />
          </div>
          <p>{text}</p>
        </Link>
      ))}
    </div>
  );
}
