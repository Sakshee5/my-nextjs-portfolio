import Link from "next/link";
import { FiArrowDown, FiArrowUpRight, FiCpu, FiGithub, FiLayers } from "react-icons/fi";
import { controller } from "app/config";
import { robots, RobotSketch } from "app/components/robot-sketch";

export const metadata = {
  title: "One controller, three robots",
  description:
    "How a single Python framework coordinates greetings, gestures and voice-guided navigation on Noodle, SO-101 and TurtleBot3 in simulation.",
};

export default function ControllerStory() {
  return (
    <article className="story">
      <Link className="more" href="/projects">
        ← Projects
      </Link>
      <div className="pair story-pair">
        <div>
          <div className="eyebrow">Independent project · Simulation</div>
          <h1>
            One controller.
            <br />
            Three robots.
          </h1>
          <p>
            I wrote one greeting. When a face comes into view, Noodle blinks its light. The SO-101
            arm bows and snaps its gripper.
          </p>
          <p>
            The lamp and arm share <strong>23 behaviors</strong>, including object tracking. Each
            robot’s adapter translates the same requests into its own movements.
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
