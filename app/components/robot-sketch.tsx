export const robots = [
  { name: "Noodle", guide: "getting-started", type: "Desk lamp" },
  { name: "SO-101", guide: "so101", type: "Robot arm" },
  { name: "TurtleBot3", guide: "turtlebot3", type: "ROS 2 Nav2" },
] as const;

type RobotName = (typeof robots)[number]["name"];

const drawings = {
  Noodle: (
    <>
      <path d="M15 46 4 78H57L31 54" fill="var(--honey)" fillOpacity=".21" stroke="none" />
      <path d="M43 79h34l5 6H37Z" fill="currentColor" />
      <path d="M56 79 76 49 56 17 39 30M63 79 83 49 57 10 35 25" strokeWidth="3" />
      <circle cx="79" cy="49" r="6" fill="var(--robot-fill)" />
      <circle cx="56" cy="14" r="5" fill="var(--robot-fill)" />
      <g transform="translate(28 42) rotate(34)">
        <path d="M-14 5 -8 -14 Q0 -19 8 -14 L14 5Z" fill="var(--robot-fill)" />
        <ellipse cy="5" rx="14" ry="5" fill="var(--honey)" />
      </g>
      <path d="M11 59 8 65M22 62 23 68M33 61 37 65" stroke="var(--honey)" />
    </>
  ),
  "SO-101": (
    <>
      <path d="M14 79h42l5 6H9Z" fill="currentColor" />
      <path d="M21 78V65l8-7h13l7 7v13Z" fill="var(--robot-fill)" />
      <path d="M28 61 12 25 24 20 42 58Z" fill="var(--robot-fill)" />
      <path d="M17 15 64 28 61 39 14 27Z" fill="var(--robot-fill)" />
      <path d="M65 29 80 43 71 53 57 38Z" fill="var(--robot-fill)" />
      <path d="m69 51 10-10 6 6-10 10ZM77 56l-2 10 5 5M85 48l9 5-1 7" strokeWidth="3" />
      <path d="m26 23 25 7M22 34l8 17" stroke="var(--honey)" strokeWidth="3" />
      {[
        [35, 63],
        [18, 21],
        [61, 34],
      ].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="8" fill="var(--robot-fill)" />
          <circle cx={x} cy={y} r="3" fill="var(--honey)" stroke="none" />
        </g>
      ))}
      <path d="M23 73h24" />
    </>
  ),
  TurtleBot3: (
    <>
      <path d="M18 40v33m64-33v33M36 44v32m28-32v32M24 42v30m52-30v30" />
      <path d="M20 64v11m60-11v11M28 55h44v17H28z" fill="var(--robot-fill)" />
      <path d="M43 55v16m14-16v16M49 60h3" stroke="var(--honey)" />
      {[0, 14, 33].map((y) => (
        <path
          key={y}
          transform={`translate(0 ${y})`}
          d="M14 36 22 31H78L86 36V41L78 44H22L14 41Z"
          fill="var(--robot-fill)"
        />
      ))}
      <path d="M36 21v12c0 6 28 6 28 0V21" fill="var(--robot-fill)" />
      <ellipse cx="50" cy="21" rx="14" ry="4" fill="var(--honey)" />
      <path d="M37 28q13 6 26 0M23 39h54M23 53h54M27 72h46" />
      {[12, 76].map((x) => (
        <g key={x} transform={`translate(${x} 59)`}>
          <rect width="12" height="26" rx="3" fill="var(--robot-fill)" />
          <path d="M3 6h6m-6 7h6m-6 7h6" />
        </g>
      ))}
      <path d="M26 23h-9m56 0h9M29 17l-6-4m48 4 6-4" stroke="var(--honey)" />
    </>
  ),
};

export function RobotSketch({ name }: { name: RobotName }) {
  return (
    <svg
      viewBox="0 0 100 94"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {drawings[name]}
    </svg>
  );
}
