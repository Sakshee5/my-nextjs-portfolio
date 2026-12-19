export const metadata = { title: "Education" };

export default function Education() {
  return (
    <section className="subpage narrow">
      <h1>Education</h1>
      <article id="duke" className="entry">
        <span className="meta">2024 – 2025</span>
        <div>
          <h2>Duke University</h2>
          <h3>M.Eng. in Artificial Intelligence</h3>
          <p>
            At Duke’s CREATE center, I worked on ClassWise, a tool that turns lecture materials into
            practice quizzes and personalized feedback for students.
          </p>
          <p>
            At the Duke AI Hackathon, I won the First Grand Prize and Best Use of Agents for a
            system that builds teams of AI agents from a natural language description.
          </p>
          <span className="meta">GPA 4.0</span>
        </div>
      </article>
      <article id="iit-indore" className="entry">
        <span className="meta">2018 – 2022</span>
        <div>
          <h2>Indian Institute of Technology Indore</h2>
          <h3>B.Tech. in Mechanical Engineering</h3>
          <p>
            I worked on a miniature rolling robot for pipe inspection and co-authored a book chapter
            on detecting surface defects in steel with deep learning.
          </p>
          <p>I led a ten-person team to a silver medal at the Inter IIT Technical Meet.</p>
        </div>
      </article>
    </section>
  );
}
