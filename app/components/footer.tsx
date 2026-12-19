import Link from "next/link";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { socialLinks } from "app/config";

export function Contact() {
  return (
    <div className="contact">
      <a href={socialLinks.github}>
        <FiGithub />
        GitHub
      </a>
      <a href={socialLinks.linkedin}>
        <FiLinkedin />
        LinkedIn
      </a>
      <a href={"mailto:" + socialLinks.email}>
        <FiMail />
        Email
      </a>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bottom">
      <Link href="/">© {new Date().getFullYear()} Sakshee Patil</Link>
      <Link href="/#my-story">My story</Link>
      <Contact />
    </footer>
  );
}
