import { FiArrowUpRight } from "react-icons/fi";
import { Featured } from "app/components/featured";
import Go2 from "./go2";
import { projects } from "./project-data";

export const metadata = { title: "Projects" };

export default function Projects() {
  return (
    <section className="subpage">
      <h1>Projects</h1>
      <Featured />
      <Go2 />
      <h2>Earlier experiments</h2>
      <div className="archive">
        {projects.map((project) => (
          <details key={project.title}>
            <summary>
              <span className="meta">{project.year}</span>
              {project.title}
            </summary>
            <div>
              <img src={project.image} alt="" loading="lazy" />
              <div className="copy">
                {project.bulletPoints.map((text) => (
                  <p key={text}>{text}</p>
                ))}
                {project.url !== "https://github.com/Sakshee5" && (
                  <a className="more" href={project.url}>
                    View project <FiArrowUpRight />
                  </a>
                )}
              </div>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
