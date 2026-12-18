"use client";

import { useState } from "react";

const stages = [
  [
    "Play music",
    "Sway",
    "The song needs the speaker. Swaying is optional, so the music player can give up the neck at any time.",
  ],
  [
    "Ask for a nod",
    "Nod",
    "The nod needs the neck. The controller pauses the sway and gives the gesture exclusive control of those motors.",
  ],
  [
    "Finish nodding",
    "Sway again",
    "The gesture releases the neck. The music player can sway again without restarting the track.",
  ],
];

export default function Handoff() {
  const [step, select] = useState(0);
  return (
    <div className="handoff">
      <div role="group" aria-label="Step through a resource handoff">
        {stages.map(([label], i) => (
          <button key={label} onClick={() => select(i)} aria-pressed={step === i}>
            {i + 1}. {label}
          </button>
        ))}
      </div>
      <div className="track">
        <span>Speaker</span>
        <b>Music plays continuously</b>
      </div>
      <div className="track">
        <span>Neck</span>
        {stages.map(([, action], i) => (
          <b key={action} data-active={i === step}>
            {action}
          </b>
        ))}
      </div>
      <p aria-live="polite">{stages[step][2]}</p>
    </div>
  );
}
