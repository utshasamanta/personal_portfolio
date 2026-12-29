import { experience, projects } from "../content";

function EntryDetails({ description, tools }) {
  return (
    <>
      <p>{description}</p>
      <p className="tools">{tools.join(" · ")}</p>
    </>
  );
}

export function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>

      {experience.map((job) => (
        <article className="entry" key={job.company}>
          <div className="entry-heading">
            <h3>{job.company}</h3>
            <span>{job.dates}</span>
            <span>{job.role}</span>
            <span>{job.location}</span>
          </div>

          <EntryDetails description={job.description} tools={job.tools} />
        </article>
      ))}
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects">
      <h2>Selected projects</h2>

      {projects.map((project) => (
        <article className="entry" key={project.url}>
          <div className="entry-heading">
            <h3>{project.name}</h3>
            <a href={project.url} aria-label={project.name + " on GitHub"}>
              GitHub
            </a>
          </div>

          <EntryDetails description={project.description} tools={project.tools} />
        </article>
      ))}
    </section>
  );
}
