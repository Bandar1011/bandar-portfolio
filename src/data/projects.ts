export interface Project {
  slug: string;
  title: string;
  kind: string;
  year: number;
  summary: string;
  href: string;
  external?: boolean;
}

export const projects: Project[] = [
  {
    slug: "mohla",
    title: "Mohla",
    kind: "iOS",
    year: 2026,
    summary:
      "Mohla helps people cut back on screen time by blocking distracting apps on a schedule or after a daily limit. It’s been downloaded over 2,000 times and reached the top 85 in Productivity on the App Store.",
    href: "https://mohla.download/",
    external: true,
  },
  {
    slug: "resumeai",
    title: "Resume AI",
    kind: "SaaS",
    year: 2026,
    summary:
      "AI résumé SaaS. 6,000+ users. Full stack from scratch, including auth, database, and AI workflows.",
    href: "https://resumeai.guru",
    external: true,
  },
];
