import Link from "next/link";
import { TailwagPhotos } from "./tailwag-photos";
import { FiArrowUpRight, FiCpu } from "react-icons/fi";

import { robots, RobotSketch } from "./robot-sketch";

function ControllerArt() {
  return (
    <div className="art controller-art" aria-hidden="true">
      <FiCpu />
      <div className="branches">
        {robots.map(({ name }) => (
          <div key={name}>
            <RobotSketch name={name} />
          </div>
        ))}
      </div>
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
    title: "Write a behavior once. Run it across robots.",
    label: "Independent project",
    href: "/projects/noodle",
    text: "One greeting makes Noodle blink and an SO-101 arm bow. The same controller handles voice-guided navigation on TurtleBot3.",
  },
];

export function Featured() {
  return (
    <div className="pair">
      {projects.map(({ title, label, href, text }) => (
        <Link href={href} className="project" key={href}>
          {title === "Tailwag" ? <TailwagPhotos /> : <ControllerArt />}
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
