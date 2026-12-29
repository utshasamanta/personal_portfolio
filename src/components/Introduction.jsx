import githubIcon from "../../assets/github-icon.svg";
import resume from "../../assets/utsha_resume.pdf";
import { useEffect, useState } from "react";
import { Photos } from "./Photos";

const name = "Utsha Samanta";

function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <button
      id="theme"
      aria-label="Dark mode"
      aria-pressed={dark}
      onClick={() => setDark(!dark)}
    >
      <svg viewBox="0 0 24 24">
        {dark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3" />
          </>
        ) : (
          <path d="M21 15A10 10 0 0 1 9 3a9.5 9.5 0 1 0 12 12Z" />
        )}
      </svg>
    </button>
  );
}

export default function Introduction({ onOpenPhoto }) {
  return (
    <>
      <header>
        <div>
          <h1 style={{ "--characters": name.length }}>
            <span>{name}</span>
          </h1>
          Computing Science @ University of Alberta
        </div>
        <Photos open={onOpenPhoto} />
      </header>
      <p>
        Hey there! I'm Utsha, a 4th year Computer Science student at the University of Alberta. I love working on the backend, cloud infrastructure, developer tooling
        and agentic systems. I have also recently started enjoying systems and low level programming and have been exploring assembly, compilers and CPU architecture.
      </p>
      <p>
        I recently spent eight months at <a href="#experience">SAP</a> working on API
        infrastructure and autonomous coding agents. 
      </p>
      <p>
        Outside of work, I’m usually playing games, trying out new recipes, going on hikes, or snowboarding.
        Basically the most random mix of things as side quests. Love side questing!
      </p>
      <div className="links">
        <a href="https://github.com/utshasamanta">
          <img src={githubIcon} alt="" />
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/utshasamanta/">
          <b>in</b>LinkedIn
        </a>
        <a href="mailto:utshasamanta05@gmail.com">
          <svg viewBox="0 0 24 24">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="M3 6l9 7 9-7" />
          </svg>
          Email
        </a>
        <a href={resume}>
          <svg viewBox="0 0 24 24">
            <path d="M5 2h9l5 5v15H5z M14 2v6h5 M8 12h8m-8 4h6" />
          </svg>
          Resume
        </a>

        <ThemeToggle />
      </div>
    </>
  );
}
