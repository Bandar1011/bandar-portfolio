export interface Experience {
  start: string;
  end: string | null;
  role: string;
  company: string;
  location?: string;
  summary?: string;
  href?: string;
}

export const experience: Experience[] = [
  {
    start: "10/2026",
    end: null,
    role: "Founder & Engineer",
    company: "Mohla",
    summary:
      "Built and launched Mohla, an iOS app that helps people cut back on screen time. I used Apple’s Screen Time APIs to build scheduled app blocking, daily limits, and focus sessions. Mohla has over 2,000 downloads and reached the top 85 in Productivity on the App Store.",
    href: "https://mohla.download/",
  },
  {
    start: "03/2026",
    end: "10/2026",
    role: "Founder & Engineer",
    company: "Resume AI",
    location: "Remote",
    summary:
      "Co-founded and shipped an AI résumé builder that reached 6,000+ users. Built the full stack including auth, database, and AI workflows, and grew my personal TikTok to 7,000 followers and 700K monthly views promoting the product.",
    href: "https://resumeai.guru",
  },
  {
    start: "09/2025",
    end: "12/2025",
    role: "Software Engineering Intern",
    company: "OurFreedom.ai",
    location: "New York City (Remote)",
    summary:
      "Worked with the technical co-founder across the stack. Integrated payment systems and subscriptions, built the For You feed on a Reddit API pipeline, shipped commenting and interaction features, and optimized backend services.",
  },
];
