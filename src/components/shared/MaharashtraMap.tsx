import { maharashtraMap } from "@/data/maharashtra-map";
import { company, copy } from "@/data/site";

type Props = {
  theme?: "light" | "dark";
  className?: string;
};

/** Reference cities shown for orientation only; Sai Agencies' office is in Jalna. */
const referenceCities: { key: keyof typeof maharashtraMap.points; label: string; dx: number; dy: number }[] = [
  { key: "mumbai", label: "Mumbai", dx: 12, dy: 4 },
  { key: "pune", label: "Pune", dx: 12, dy: 4 },
  { key: "nashik", label: "Nashik", dx: -14, dy: -12 },
  { key: "aurangabad", label: "Chh. Sambhajinagar", dx: -70, dy: 24 },
  { key: "nagpur", label: "Nagpur", dx: 12, dy: 4 },
];

/**
 * Maharashtra outline generated from public state-boundary data, with
 * Jalna (head office) highlighted.
 */
export function MaharashtraMap({ theme = "light", className = "" }: Props) {
  const dark = theme === "dark";
  const [jx, jy] = maharashtraMap.points.jalna;
  const fill = dark ? "url(#mh-fill-dark)" : "url(#mh-fill-light)";

  return (
    <svg
      viewBox={maharashtraMap.viewBox}
      className={className}
      role="img"
      aria-labelledby="mh-map-title mh-map-desc"
    >
      <title id="mh-map-title">{company.officeName}</title>
      <desc id="mh-map-desc">
        {copy.serveDifferently.text}
      </desc>
      <defs>
        <linearGradient id="mh-fill-light" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e6f0f6" />
          <stop offset="100%" stopColor="#cfe3f0" />
        </linearGradient>
        <linearGradient id="mh-fill-dark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0068a5" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#00aeef" stopOpacity="0.25" />
        </linearGradient>
      </defs>

      <path
        d={maharashtraMap.d}
        fill={fill}
        stroke={dark ? "#00aeef" : "#0068a5"}
        strokeOpacity={dark ? 0.7 : 0.45}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />

      {referenceCities.map((c) => {
        const [x, y] = maharashtraMap.points[c.key];
        return (
          <g key={c.key}>
            <circle cx={x} cy={y} r={4} fill={dark ? "#ffffff" : "#004978"} fillOpacity={0.55} />
            <text
              x={x + c.dx}
              y={y + c.dy}
              fontSize={13}
              fontWeight={500}
              fill={dark ? "#ffffff" : "#51657a"}
              fillOpacity={dark ? 0.75 : 1}
            >
              {c.label}
            </text>
          </g>
        );
      })}

      {/* Jalna head office */}
      <circle cx={jx} cy={jy} r={22} fill="#ec3524" fillOpacity={0.18}>
        <animate attributeName="r" values="12;30;12" dur="2.6s" repeatCount="indefinite" />
        <animate attributeName="fill-opacity" values="0.35;0;0.35" dur="2.6s" repeatCount="indefinite" />
      </circle>
      <circle cx={jx} cy={jy} r={8} fill="#ec3524" stroke="#ffffff" strokeWidth={3} />
      <g transform={`translate(${jx + 14} ${jy - 44})`}>
        <rect width={178} height={34} rx={8} fill={dark ? "#ffffff" : "#004978"} />
        <text x={89} y={22} textAnchor="middle" fontSize={14} fontWeight={700} fill={dark ? "#004978" : "#ffffff"}>
          {company.officeName}
        </text>
      </g>
    </svg>
  );
}
