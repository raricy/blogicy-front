const paths = {
  node: "M12 2 21 7v10l-9 5-9-5V7z M8 15V9l4 6V9 M16 9h2v5l-1 1h-2",
  typescript: "M3 3h18v18H3z M6 10h6m-3 0v7m9-7h-3l-1 1v1l4 2v2l-1 1h-3",
  nest: "M4 20v-7l4 4 4-4v7 M14 16a3 3 0 0 1 4-3 4 4 0 0 0-3-7l-3-2 1 3a5 5 0 0 0-4 3",
  postgres:
    "M5 10c0-4 2-6 7-6s7 2 7 6l-2 4h-3v4a2 2 0 0 1-4 0v-4H7z M9 10h.01 M15 10h.01",
  redis: "m3 8 9-4 9 4-9 4z M3 12l9 4 9-4 M3 16l9 4 9-4",
  rabbit: "M5 15h14v5H5z M5 15V5h4v10 M12 15V5h4v10 M16 17.5h.01",
  docker:
    "M3 13h14l4-3v4c-2 4-5 5-9 5H8c-3 0-5-2-5-6z M5 10h3m2 0h3m2 0h2M10 7h3m2 0h2",
  javascript: "M3 3h18v18H3z M9 10v5l-1 2H6m12-7h-3l-1 1v1l4 2v2l-1 1h-3",
  server: "M4 4h16v6H4z M4 14h16v6H4z M8 7h.01 M8 17h.01 M12 7h4m-4 10h4",
  graphql: "M12 3 4 7.5v9l8 4.5 8-4.5v-9z M12 3 4 16.5h16z",
  connection: "M8 3v4m8-4v4M6 7h12v3a6 6 0 0 1-6 6v5m-6-11V7",
  queue: "M3 6h4v4H3z M10 6h4v4h-4z M17 6h4v4h-4z M4 16h16m-3-3 3 3-3 3",
  key: "M13 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M12 11l8 8m-3-3 2-2",
  database:
    "M20 6c0 2-3.6 3.5-8 3.5S4 8 4 6s3.6-3.5 8-3.5S20 4 20 6z M4 6v12c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5V6 M4 12c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5",
  leaf: "M12 22v-6 M12 3c5 4 7 8 4 12a5 5 0 0 1-8 0c-3-4-1-8 4-12z",
  layers: "m3 8 9-5 9 5-9 5z M3 12l9 5 9-5 M3 16l9 5 9-5",
  flame:
    "M12 2c1 6 6 7 6 12a6 6 0 1 1-12 0c0-3 2-5 4-7 0 3 1 4 2 4 2-2 2-5 0-9z",
  bolt: "m13 2-9 12h7l-1 8 10-12h-7z",
  atom: "M21 12a9 3.8 0 1 1-18 0 9 3.8 0 1 1 18 0z M16.5 19.8a9 3.8 60 1 1-9-15.6 9 3.8 60 1 1 9 15.6z M7.5 19.8a9 3.8-60 1 1 9-15.6 9 3.8-60 1 1-9 15.6z",
  next: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0z M8 16V8l10 12m-2-12v6",
  code: "m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16",
  cluster: "m12 2 8 4 2 9-6 7H8l-6-7 2-9z M12 8v8m-4-4h8",
  workflow: "M3 4h6v6H3z M15 14h6v6h-6z M9 7h6a3 3 0 0 1 3 3v4m-3-3 3 3 3-3",
  terminal: "M3 5h18v14H3z m4 4 3 3-3 3m6 0h4",
  cloud: "M7 18a4 4 0 1 1 1-8 5 5 0 0 1 10 1 3.5 3.5 0 0 1 0 7z",
  branch:
    "M6 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M18 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M6 8v8m0-2h6a6 6 0 0 0 6-6",
  gitlab: "m3 13 3-10 3 8h6l3-8 3 10-9 8z M9 11l3 10 3-10",
  chart: "M4 4v16h16 M7 15l4-5 4 3 4-6",
  linkedin: "M4 4h16v16H4z M8 10v6 M8 7.5h.01 M12 16v-6m0 2a2 2 0 0 1 4 0v4",
  github:
    "M9 19c-3 0-3-2-5-2 M9 21v-3c0-1 .4-2 1-2-3 0-5-1.6-5-5 0-1.2.4-2.2 1.2-3-.2-1-.2-2 .2-3 1 0 2 .3 3 1a11 11 0 0 1 5.2 0c1-.7 2-1 3-1 .4 1 .4 2 .2 3 .8.8 1.2 1.8 1.2 3 0 3.4-2 5-5 5 .6 0 1 1 1 2v3",
  telegram: "m21 4-3 16-6-5-3 3v-6l9-5-12 5-3-2z",
  email: "M3 5h18v14H3z M3 7l9 6 9-6",
  chevron: "m9 6 6 6-6 6",
  down: "m6 9 6 6 6-6",
  file: "M6 3h8l4 4v14H6z M14 3v5h4 M9 13h6m-6 4h6",
  sun: "M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42",
  monitor: "M3 5h18v12H3z M12 17v4m-4 0h8",
  moon: "M20.7 14.4A8.8 8.8 0 0 1 9.6 3.3a8.8 8.8 0 1 0 11.1 11.1z",
} as const;

export type PortfolioIconName = keyof typeof paths;

export function PortfolioIcon({ name }: { name: PortfolioIconName }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}

export const contactLinks = [
  {
    icon: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/artyom-saakyants/",
  },
  { icon: "github", label: "GitHub", href: "https://github.com/raricy" },
  { icon: "telegram", label: "Telegram", href: "https://t.me/raricy" },
  { icon: "email", label: "Email", href: "mailto:artyomsaakyants@gmail.com" },
] as const;
