import { useId, type CSSProperties } from "react";
import "./Medallion.css";

const PETAL = "M0 0C9 -14 17 -44 0 -80C-17 -44 -9 -14 0 0Z";

/** Marcas de martelo: posições fixas em espiral, para não mudar a cada render. */
const DENTS = Array.from({ length: 74 }, (_, i) => {
  const angle = i * 2.39996;
  const radius = 10.6 * Math.sqrt(i + 0.6);
  return {
    x: Number((Math.cos(angle) * radius).toFixed(2)),
    y: Number((Math.sin(angle) * radius).toFixed(2)),
    r: Number((7.5 + ((i * 7) % 5) * 0.9).toFixed(1)),
    tilt: (i * 47) % 180,
  };
}).filter(({ x, y }) => Math.hypot(x, y) < 88);

const STUDS = Array.from({ length: 24 }, (_, i) => i * 15);

/**
 * Medalha de quatro pétalas do chapéu do logo, em um círculo de raio 100.
 * As camadas têm classes próprias para o CSS animar a forja.
 */
export function MedallionArt() {
  const id = useId();
  const disc = `${id}disc`;
  const rim = `${id}rim`;
  const dent = `${id}dent`;

  return (
    <g className="md">
      <defs>
        <linearGradient id={disc} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#f2f0eb" />
          <stop offset="0.32" stopColor="#c0bdb8" />
          <stop offset="0.52" stopColor="#85827d" />
          <stop offset="0.7" stopColor="#c0bdb8" />
          <stop offset="1" stopColor="#6b6864" />
        </linearGradient>
        <linearGradient id={rim} x1="0.9" y1="0" x2="0.1" y2="1">
          <stop offset="0" stopColor="#8d8a85" />
          <stop offset="0.45" stopColor="#f2f0eb" />
          <stop offset="1" stopColor="#5d5a56" />
        </linearGradient>
        <radialGradient id={dent} cx="0.35" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#3b3936" stopOpacity="0.42" />
          <stop offset="0.7" stopColor="#8d8a85" stopOpacity="0.1" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.55" />
        </radialGradient>
      </defs>
      <circle className="md__disc" r="98" fill={`url(#${disc})`} />
      <g className="md__dents">
        {DENTS.map((d, i) => (
          <ellipse
            key={`${d.x}${d.y}`}
            style={{ "--i": i } as CSSProperties}
            cx={d.x}
            cy={d.y}
            rx={d.r}
            ry={d.r * 0.82}
            transform={`rotate(${d.tilt} ${d.x} ${d.y})`}
            fill={`url(#${dent})`}
          />
        ))}
      </g>
      <g className="md__petals" fill="#0d0d0d">
        {[0, 90, 180, 270].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path className="md__petal" d={PETAL} />
          </g>
        ))}
        <circle className="md__boss" r="11" />
      </g>
      <circle
        className="md__rim"
        r="94"
        fill="none"
        stroke={`url(#${rim})`}
        strokeWidth="9"
      />
      <g className="md__studs" fill="#3b3936">
        {STUDS.map((a) => (
          <circle key={a} cy="-94" r="1.9" transform={`rotate(${a})`} />
        ))}
      </g>
    </g>
  );
}

export function Medallion({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`medallion ${className}`}
      viewBox="-100 -100 200 200"
      aria-hidden="true"
    >
      <MedallionArt />
    </svg>
  );
}
