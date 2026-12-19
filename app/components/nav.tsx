"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiArrowUpRight } from "react-icons/fi";
import { resumePath } from "app/config";
import { ThemeSwitch } from "./theme-switch";

const sections = [
  ["/work-ex", "Work"],
  ["/projects", "Projects"],
  ["/edu", "Education"],
  ["/blog", "Writing"],
  ["/play", "Play"],
];

export function Navbar() {
  const path = usePathname();
  return (
    <nav aria-label="Main" className="topbar">
      <Link href="/" className="wordmark">
        Sakshee Patil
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
        <a
          className="resume-link"
          href={resumePath}
          target="_blank"
          rel="noopener noreferrer"
          type="application/pdf"
          aria-label="Résumé (PDF, opens in a new tab)"
        >
          Résumé <FiArrowUpRight />
        </a>
      </div>
    </nav>
  );
}
