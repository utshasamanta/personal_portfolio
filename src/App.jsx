import { useState } from "react";
import Routes from "./components/Routes";
import Introduction from "./components/Introduction";
import Navigation from "./components/Navigation";
import { Education, Skills } from "./components/Background";
import { PhotoViewer } from "./components/Photos";
import { Experience, Projects } from "./components/Work";

export default function App() {
  const [photo, setPhoto] = useState(null);

  return (
    <>
      <Routes />
      <Introduction onOpenPhoto={setPhoto} />
      <Navigation />
      <main>
        <Experience />
        <Projects />
        <Education />
        <Skills />
      </main>
      <footer>
        © 2026 Utsha Samanta <a href="#overview">Back to top ↑</a>
      </footer>
      {photo !== null && <PhotoViewer index={photo} setIndex={setPhoto} />}
    </>
  );
}
