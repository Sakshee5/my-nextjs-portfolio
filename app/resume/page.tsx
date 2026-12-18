import Link from "next/link";
import { roles } from "app/work-ex/roles";
import { socialLinks, controller, sdk } from "app/config";
import Print from "./print";

export const metadata = { title: "Résumé" };

export default function Resume() {
  return (
    <article className="resume">
      <Print />
      <h1>Sakshee Patil</h1>
      <p>Robotics &amp; AI Engineer · Human-Robot Interaction</p>
      <div className="resume-contact">
        <a href={"mailto:" + socialLinks.email}>{socialLinks.email}</a>
        <a href={socialLinks.github}>github.com/Sakshee5</a>
        <a href={socialLinks.linkedin}>LinkedIn</a>
      </div>
      <h2>Experience</h2>
      {roles
        .filter((role) => ["Chewy", "Deloitte", "Fashivly"].includes(role.company))
        .map((role) => (
          <section key={role.title}>
            <h3>
              {role.title} · {role.company}
              <span>{role.date}</span>
            </h3>
            <ul>
              {role.points.slice(0, role.company === "Chewy" ? 4 : 1).map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>
        ))}
      <h2>Independent project</h2>
      <h3>
        <Link href="/projects/noodle">Noodle · Robot behavior controller</Link>
        <span>Dec 2026 – Present</span>
      </h3>
      <ul>
        <li>
          Built a Python <a href={controller}>behavior controller</a> coordinating 29 behaviors,
          with rules for sharing motors and audio across concurrent tasks.
        </li>
        <li>
          Integrated YOLO tracking and voice commands with a <a href={sdk}>robot SDK</a> and
          five-joint 3D simulator for expressive motion and light aiming.
        </li>
      </ul>
      <h2>Education</h2>
      <h3>
        Duke University · M.Eng. in Artificial Intelligence, GPA 4.0<span>2025</span>
      </h3>
      <h3>
        IIT Indore · B.Tech. in Mechanical Engineering<span>2022</span>
      </h3>
      <h2>Technical skills</h2>
      <p>
        <strong>Robotics</strong> · ROS 2, Nav2, SLAM, MuJoCo, URDF, reinforcement learning (PPO),
        Unitree Go2
      </p>
      <p>
        <strong>Perception &amp; AI</strong> · OpenCV, YOLO, ONNX Runtime, speaker recognition, LLM
        tool calling, RAG
      </p>
      <p>
        <strong>Software</strong> · Python, TypeScript, SQL, FastAPI, React, Docker, Neo4j, AWS
        SageMaker
      </p>
    </article>
  );
}
