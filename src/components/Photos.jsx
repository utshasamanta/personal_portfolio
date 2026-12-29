import { useEffect, useRef } from "react";
import { photos } from "../content";

export function Photos({ open }) {
  return (
    <div className="photos">
      {photos.map(([src, label], i) => (
        <button key={src} aria-label={"Expand " + label} onClick={() => open(i)}>
          <img src={src} alt={label} />
          <span className="print-caption" aria-hidden="true">
            <span>{String(i + 1).padStart(2, "0")}</span>
            {label}
          </span>
        </button>
      ))}
    </div>
  );
}

export function PhotoViewer({ index, setIndex }) {
  const dialog = useRef(null);
  const step = (delta) => setIndex((i) => (i + delta + photos.length) % photos.length);
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);
  const [src, label] = photos[index];
  return (
    <dialog
      ref={dialog}
      aria-label="Photo viewer"
      onCancel={() => setIndex(null)}
      onClick={(e) => {
        if (e.target === dialog.current) setIndex(null);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      <img src={src} alt={label} />
      <div>
        <button aria-label="Previous photo" onClick={() => step(-1)}>
          ←
        </button>
        <span>
          {String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}{" "}
          · {label}
        </span>
        <button aria-label="Next photo" onClick={() => step(1)}>
          →
        </button>
        <button aria-label="Close" onClick={() => setIndex(null)}>
          ×
        </button>
      </div>
    </dialog>
  );
}
