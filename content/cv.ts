export type EngagementStat = {
  /** Leading figure, set large in the accent green */
  value: string;
  label: string;
};

export type EngagementBox = {
  title: string;
  summary: string;
  stats: readonly EngagementStat[];
};

export type TimelineEntry = {
  dates: string;
  role: string;
  organization: string;
  location: string;
};

export type ResumeLink = {
  label: string;
  href: string;
  assetName: string;
  /** Flips to true once the PDF lands in /public */
  available: boolean;
};

export type Cv = {
  title: string;
  sections: {
    experience: string;
    engagements: string;
    education: string;
    skills: string;
    interests: string;
  };
  experience: readonly TimelineEntry[];
  engagements: readonly EngagementBox[];
  education: readonly TimelineEntry[];
  skills: readonly string[];
  interests: readonly string[];
  resume: ResumeLink;
};

export const cv: Cv = {
  title: "Curriculum Vitae",
  sections: {
    experience: "Experience",
    engagements: "Selected Engagements",
    education: "Education",
    skills: "Technical Skills & Tools",
    interests: "Interests & Hobbies",
  },
  experience: [
    {
      dates: "2026",
      role: "Corporate Strategy MBA Intern",
      organization: "ServiceNow",
      location: "San Francisco, CA",
    },
    {
      dates: "2023–2025",
      role: "Consultant",
      organization: "Boston Consulting Group",
      location: "New York, NY",
    },
    {
      dates: "2021–2023",
      role: "Associate Consultant",
      organization: "Boston Consulting Group",
      location: "New York, NY",
    },
  ],
  engagements: [
    {
      title: "Summer Strategy",
      summary:
        "Owned the macro, customer, and technology narratives for ServiceNow's annual forum aligning the top 50 executives on go-forward product and GTM strategy.",
      stats: [{ value: "6", label: "business units" }],
    },
    {
      title: "Applied AI",
      summary:
        "Served as a CEO Ambassador for BCG's Applied AI team, designing a global controlled experiment across 500+ consultants to test adoption strategies for internal AI tools.",
      stats: [
        { value: "15%", label: "productivity boost" },
        { value: "4×", label: "increase in WAUs" },
      ],
    },
    {
      title: "Digital Growth Strategy",
      summary:
        "Mapped customer journeys and purchasing patterns across 10K+ SKUs for a $1B HVAC eCommerce distributor, then built a one-year product roadmap with the CTO and Digital GM.",
      stats: [
        { value: "50%", label: "boost across traffic, conversion, AOV" },
        { value: "2×", label: "digital revenue" },
      ],
    },
    {
      title: "Digital Operating Model Strategy",
      summary:
        "Rebuilt a $5B retailer's pre-season planning process across 10+ functions and ran the software procurement that replaced it.",
      stats: [{ value: "6", label: "months lead time removed" }],
    },
    {
      title: "Federal Digital Transformation",
      summary:
        "Oversaw financial operations for a $1B electronic health record deployment spanning four product suites and 500+ engineers.",
      stats: [{ value: "$1B+", label: "managed" }],
    },
  ],
  education: [
    {
      dates: "2025–2027",
      role: "MBA Candidate, Artificial Intelligence for Business",
      organization: "The Wharton School, University of Pennsylvania",
      location: "Philadelphia, PA",
    },
    {
      dates: "2017–2021",
      role: "BA, Economics–Mathematics",
      organization: "Columbia University",
      location: "New York, NY",
    },
  ],
  skills: [
    "Alteryx",
    "Tableau",
    "SQL",
    "Vercel",
    "Supabase",
    "Cursor",
    "Claude Code",
    "OpenAI Codex",
    "Lovable",
    "Exa",
    "BCG Advanced Analytics certificate",
  ],
  interests: [
    "Travel",
    "Scuba diving",
    "Fiction reading",
    "Pickleball",
    "Themed dinner parties",
    "Saturday Night Live",
  ],
  resume: {
    label: "[COPY PENDING: resume download label]",
    href: "/matthew-simons-resume.pdf",
    assetName: "resume-pdf",
    available: false,
  },
};
