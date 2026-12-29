import "../styles/routes.css";

const paths = [
  "M 1050 60 C 510 260 815 560 330 695 S 85 915 -60 980",
  "M 290 1050 C 500 790 815 1000 1060 630",
];

export default function Routes() {
  return (
    <div className="routes" aria-hidden="true">
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="none">
        {paths.map((path) => (
          <g key={path}>
            <path className="track" d={path} />
            <path className="packet" d={path} pathLength="1000" />
          </g>
        ))}
      </svg>
      <span className="registration" />
      <span className="registration" />
    </div>
  );
}
