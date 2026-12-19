"use client";

import { useRef, useState } from "react";
import { FiArrowUpRight, FiPlay } from "react-icons/fi";
import { socialLinks } from "app/config";

const motions = [
  {
    id: "tap",
    name: "Paw tap",
    detail: "The right front paw taps three times while the other three legs support the body.",
  },
  {
    id: "marking",
    name: "Leg lift",
    detail: "The left hind leg lifts, holds briefly, and returns to a standing pose.",
  },
  {
    id: "trot",
    name: "Trot",
    detail: "Diagonal pairs of legs step together. Watch the front right and back left paws.",
  },
  {
    id: "pace",
    name: "Pace",
    detail: "Both legs on the same side move together, alternating left and right.",
  },
  {
    id: "bound",
    name: "Bound",
    detail: "The front pair and rear pair of legs take turns pushing off.",
  },
  {
    id: "pronk",
    name: "Pronk",
    detail: "All four paws push off together, lifting the robot in a series of hops.",
  },
];

const repo = socialLinks.github + "/go2-RL-policy-training";
const clip = (id: string) => "/projects/go2/" + id + ".mp4";

export default function Go2() {
  const [motion, setMotion] = useState(motions[0]);
  const player = useRef<HTMLVideoElement>(null);

  function play(next: (typeof motions)[number]) {
    const video = player.current;
    if (!video) return;
    setMotion(next);
    if (motion !== next) video.src = clip(next.id);
    else video.currentTime = 0;
    // Keep native controls available if a browser blocks inline playback.
    video.play().catch(() => {});
  }

  return (
    <section className="motion-study" id="go2" aria-labelledby="go2-title">
      <div>
        <p className="eyebrow">
          <span className="dash" />
          Robot learning · MuJoCo
        </p>
        <h2 id="go2-title">Teaching the Unitree Go2 to move</h2>
        <p>
          I trained six reinforcement learning policies in MuJoCo. For four gaits, I used PPO and
          tuned rewards for foot timing, speed, and slip. For the paw tap and leg lift, I used
          reference motions to teach the Go2 to balance on three legs.
        </p>
        <div className="motion-options" role="group" aria-label="Play a simulated motion">
          {motions.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item === motion}
              aria-controls="go2-video"
              onClick={() => play(item)}
            >
              <FiPlay aria-hidden="true" />
              {item.name}
            </button>
          ))}
        </div>
        <a href={repo} className="more">
          Training code and policies <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
      <figure>
        <video
          ref={player}
          id="go2-video"
          src={clip(motions[0].id)}
          aria-label={"Unitree Go2 in MuJoCo — " + motion.name}
          aria-describedby="go2-description"
          controls
          playsInline
          muted
          loop
          preload="metadata"
          width={640}
          height={480}
        >
          <a href={repo}>View the simulation recordings on GitHub</a>
        </video>
        <figcaption id="go2-description" aria-live="polite">
          <strong>{motion.name}.</strong> {motion.detail}
        </figcaption>
      </figure>
    </section>
  );
}
