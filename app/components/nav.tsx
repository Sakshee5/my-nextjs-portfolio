"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiArrowUpRight } from "react-icons/fi";
import { ThemeSwitch } from "./theme-switch";

const sections = [
  ["/work-ex", "Work"],
  ["/projects", "Projects"],
  ["/blog", "Writing"],
  ["/edu", "Education"],
  ["/play", "Play"],
];

export function Navbar() {
  const path = usePathname();
  return (
    <nav aria-label="Main" className="topbar">
      <Link href="/" className="wordmark">
        <img src="/mark.svg" width="32" height="32" alt="" /> Sakshee Patil
      </Link>
      <div className="navlinks">
        {sections.map(([href, name]) => (
          <Link key={href} href={href} aria-current={path.startsWith(href) ? "page" : undefined}>
            {name}
          </Link>
        ))}
      </div>
      <div className="navtools">
        <ThemeSwitch />
        <Link className="resume-link" href="/resume" target="_blank">
          Résumé <FiArrowUpRight />
        </Link>
      </div>
    </nav>
  );
}
