"use client";

import { useEffect, useRef, useState } from "react";
import { FiMoon, FiMusic, FiSun, FiEye, FiSmile, FiRotateCcw } from "react-icons/fi";
import type { Command, Gesture, createLamp } from "./lamp-scene";

const choices = [
  ["Curious", FiEye],
  ["Shy", FiSmile],
  ["Dance", FiMusic],
  ["Sleep", FiMoon],
] as const;
type Lamp = Awaited<ReturnType<typeof createLamp>>;

export default function Noodle() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const lamp = useRef<Lamp>();
  const cmd = useRef<Command>({ name: "Follow", start: 0, x: 0, y: 0 });
  const [active, setActive] = useState<Gesture>("Follow");
  const [state, setState] = useState<"loading" | "ready" | "poster">("loading");

  function play(name: Gesture) {
    Object.assign(cmd.current, { name, start: performance.now(), x: 0, y: 0 });
    setActive(name);
    lamp.current?.refresh();
  }

  useEffect(() => {
    let cancelled = false;
    const surface = canvas.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    async function boot() {
      try {
        if (!window.WebGL2RenderingContext) throw Error("No WebGL");
        const { createLamp } = await import("./lamp-scene");
        if (cancelled) return;
        const instance = await createLamp(surface, cmd.current, () => play("Follow"));
        if (cancelled) return instance.dispose();
        lamp.current = instance;
        setState("ready");
        play(reduce.matches ? "Follow" : "Hello");
      } catch {
        if (!cancelled) setState("poster");
      }
    }
    boot();
    return () => {
      cancelled = true;
      lamp.current?.dispose();
      lamp.current = undefined;
    };
  }, []);

  const sleeping = active === "Sleep";
  const ready = state === "ready";
  return (
    <div className="playground">
      <div className="lamp-label" aria-hidden="true">
        Meet Noodle
        <svg
          width="61"
          height="41"
          viewBox="0 0 61 41"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <path d="M56 2C53 27 26 33 5 23M12 34L4 23L18 19" />
        </svg>
      </div>
      <button
        className="model"
        disabled={!ready}
        aria-label={sleeping ? "Wake Noodle" : "Make Noodle nod"}
        onClick={() => play(sleeping ? "Follow" : "Hello")}
        onPointerMove={(e) => {
          if (
            cmd.current.name !== "Follow" ||
            e.pointerType === "touch" ||
            matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            return;
          const box = e.currentTarget.getBoundingClientRect();
          cmd.current.x = 1 - (2 * (e.clientX - box.left)) / box.width;
          cmd.current.y = (2 * (e.clientY - box.top)) / box.height - 1;
          lamp.current?.refresh();
        }}
        onPointerLeave={() => {
          cmd.current.x = cmd.current.y = 0;
          lamp.current?.refresh();
        }}
      >
        {!ready && (
          <img
            className="poster"
            src="/noodle/portrait.png"
            alt="Noodle, my articulated desk lamp"
          />
        )}
        <canvas ref={canvas} aria-hidden="true" />
      </button>
      {state === "poster" ? (
        <a href="/projects/noodle" className="more">
          Explore Noodle →
        </a>
      ) : (
        <div role="group" aria-label="Try a gesture" className="controls">
          {choices.map(([name, Icon]) => {
            const wake = name === "Sleep" && sleeping;
            return (
              <button
                key={name}
                disabled={!ready}
                aria-pressed={active === name}
                onClick={() => play(wake ? "Follow" : name)}
              >
                {wake ? <FiSun /> : <Icon />}
                {wake ? "Wake" : name}
              </button>
            );
          })}
          <button aria-label="Reset Noodle" disabled={!ready} onClick={() => play("Follow")}>
            <FiRotateCcw />
          </button>
        </div>
      )}
    </div>
  );
}
