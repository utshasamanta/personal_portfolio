import { education, skills } from "../content";

export function Education() {
  return (
    <section id="education">
      <h2>Education</h2>

      <article className="entry">
        <div className="entry-heading">
          <h3>{education.school}</h3>
          <span>{education.graduation}</span>
          <span>{education.degree}</span>
        </div>
        <p>
          {education.honors} · GPA {education.gpa}
        </p>
      </article>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>

      <dl className="skills">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category}>
            <dt>{category}</dt>
            <dd>{items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
