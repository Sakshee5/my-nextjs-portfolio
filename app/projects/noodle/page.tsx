import Link from "next/link";
import { FiArrowDown, FiArrowUpRight, FiCpu, FiGithub, FiLayers } from "react-icons/fi";
import { controller } from "app/config";
import { robots, RobotSketch } from "app/components/robot-sketch";

export const metadata = {
  title: "Write a behavior once. Run it across robots.",
  description:
    "How a shared adapter interface lets robots reuse behaviors, from a greeting on a lamp and an arm to voice-guided navigation on TurtleBot3.",
};

export default function ControllerStory() {
  return (
    <article className="story">
      <Link className="more" href="/projects">
        ← Projects
      </Link>
      <div className="pair story-pair">
        <div className="controller-intro">
          <div className="eyebrow">Independent project · Robot behavior framework</div>
          <h1>
            Write a behavior once.
            <br />
            Run it across robots.
          </h1>
          <p>
            I wrote one greeting. In simulation, when a face comes into view, Noodle blinks its
            light. The SO-101 arm bows and snaps its gripper.
          </p>
          <p>
            The lamp and arm share <strong>23 behaviors</strong>, including object tracking. To add
            a new robot, I write an adapter that translates shared commands into movements its body
            can make.
          </p>
          <p>
            On TurtleBot3, say <em>“Go to my desk”</em> mid-patrol. The same controller pauses the
            patrol, sends a goal to ROS 2 Nav2, then resumes the route after the detour.
          </p>
          <div className="controller-links">
            <a className="more" href={controller}>
              <FiGithub aria-hidden="true" /> View controller on GitHub{" "}
              <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
        <figure className="controller-flow" aria-label="One controller with three robot adapters">
          <div className="flow-step">
            <FiLayers aria-hidden="true" />
            <div>
              <strong>Behaviors</strong>
              <span>Voice commands, visual cues and timers trigger actions.</span>
            </div>
          </div>
          <FiArrowDown aria-hidden="true" className="flow-arrow" />
          <div className="flow-step decision">
            <FiCpu aria-hidden="true" />
            <div>
              <strong>Python behavior controller</strong>
              <span>Schedules actions and decides which can share motors, cameras and audio.</span>
            </div>
          </div>
          <div className="robot-paths branches">
            {robots.map(({ name, guide, type }) => (
              <a
                key={name}
                href={controller + "/blob/main/docs/" + guide + ".md"}
                aria-label={name + " setup guide"}
              >
                <RobotSketch name={name} />
                <strong>{name}</strong>
                <span>{type}</span>
                <span className="guide">
                  Setup <FiArrowUpRight aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </figure>
      </div>
    </article>
  );
}
