import { useEffect, useRef, useState } from "react";

const sections = ["Overview", "Experience", "Projects", "Education"];

export default function Navigation() {
  const [active, setActive] = useState("Overview");
  const nav = useRef(null);

  useEffect(() => {
    function sync() {
      const distance = document.documentElement.scrollHeight - innerHeight;
      const progress = distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0;
      nav.current.style.setProperty("--progress", progress);

      const bottom = scrollY > 0 && scrollY >= distance - 2;
      const visible = sections.filter(
        (s) => document.getElementById(s.toLowerCase()).getBoundingClientRect().top <= 95,
      );
      setActive(bottom ? sections.at(-1) : visible.at(-1) || "Overview");
    }
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("scroll", sync);
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);
  return (
    <nav ref={nav}>
      {sections.map((s) => (
        <a
          key={s}
          href={"#" + s.toLowerCase()}
          aria-current={active === s ? "location" : undefined}
        >
          {s}
        </a>
      ))}
    </nav>
  );
}
