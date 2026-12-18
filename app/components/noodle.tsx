"use client";

import { useEffect, useRef, useState } from "react";
import { FiMoon, FiMusic, FiSun, FiArrowUpRight, FiSmile, FiRotateCcw } from "react-icons/fi";
import { controller } from "app/config";
import type { Command, Gesture, createLamp } from "./lamp-scene";

const choices = [
  ["Shy", FiSmile],
  ["Dance", FiMusic],
  ["Sleep", FiMoon],
] as const;
type Lamp = Awaited<ReturnType<typeof createLamp>>;

export default function Noodle({ children }: { children?: React.ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const lamp = useRef<Lamp>();
  const cmd = useRef<Command>({ name: "Follow", start: 0 });
  const [active, setActive] = useState<Gesture>("Follow");
  const [state, setState] = useState<"loading" | "ready" | "poster">("loading");

  function play(name: Gesture) {
    Object.assign(cmd.current, { name, start: performance.now() });
    setActive(name);
    lamp.current?.refresh();
  }

  useEffect(() => {
    let cancelled = false;
    const surface = canvas.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    function follow(event: PointerEvent) {
      if (event.pointerType === "touch" || reduce.matches) return;
      const rect = surface.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      // Keep the latest target during gestures so Noodle can resume tracking.
      cmd.current.pointer = {
        x: (2 * (event.clientX - rect.left)) / rect.width - 1,
        y: 1 - (2 * (event.clientY - rect.top)) / rect.height,
      };
      if (cmd.current.name === "Follow") lamp.current?.refresh();
    }
    function resetTarget() {
      cmd.current.pointer = undefined;
      lamp.current?.refresh();
    }
    async function boot() {
      try {
        if (!window.WebGL2RenderingContext) throw Error("No WebGL");
        const { createLamp } = await import("./lamp-scene");
        if (cancelled) return;
        const instance = await createLamp(surface, cmd.current, () => play("Follow"));
        if (cancelled) return instance.dispose();
        lamp.current = instance;
        window.addEventListener("pointermove", follow, { passive: true });
        document.documentElement.addEventListener("pointerleave", resetTarget);
        window.addEventListener("blur", resetTarget);
        reduce.addEventListener("change", resetTarget);
        setState("ready");
        instance.refresh();
      } catch {
        if (!cancelled) setState("poster");
      }
    }
    boot();
    return () => {
      cancelled = true;
      window.removeEventListener("pointermove", follow);
      document.documentElement.removeEventListener("pointerleave", resetTarget);
      window.removeEventListener("blur", resetTarget);
      reduce.removeEventListener("change", resetTarget);
      lamp.current?.dispose();
      lamp.current = undefined;
    };
  }, []);

  const sleeping = active === "Sleep";
  const ready = state === "ready";
  return (
    <div className="playground">
      <a
        className="lamp-label"
        href={controller}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Meet Noodle on GitHub, independent self project"
      >
        <span>
          Meet Noodle <FiArrowUpRight aria-hidden="true" />
        </span>
        <small>Independent Self Project</small>
        <svg
          className="sketch"
          aria-hidden="true"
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
      </a>
      <button
        className="model"
        disabled={!ready}
        aria-label={sleeping ? "Wake Noodle" : "Make Noodle nod"}
        onClick={() => play(sleeping ? "Follow" : "Hello")}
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
      {state !== "poster" && (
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
          <button
            aria-label="Reset Noodle"
            disabled={!ready}
            onClick={() => {
              cmd.current.pointer = undefined;
              play("Follow");
            }}
          >
            <FiRotateCcw />
          </button>
        </div>
      )}
      {children && (
        <div className="lamp-hint">
          {ready && !sleeping && (
            <span>
              <span className="cursor-hint">Move your cursor. </span>Tap Noodle for a nod.
            </span>
          )}
          {children}
        </div>
      )}
    </div>
  );
}
