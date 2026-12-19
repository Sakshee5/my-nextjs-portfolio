import Link from "next/link";
import { roles } from "./roles";

export const metadata = { title: "Work" };
export default function Work() {
  return (
    <section className="subpage narrow">
      <h1>Work</h1>
      {roles.map((role) => (
        <article className="entry" key={role.title}>
          <span className="meta">{role.date}</span>
          <div>
            <h2>{role.company}</h2>
            <h3>{role.title}</h3>
            {role.points.map((point) => (
              <p key={point}>{point}</p>
            ))}
            {role.story && (
              <Link className="more" href={role.story}>
                Read about Tailwag →
              </Link>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
