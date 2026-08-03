export const site = {
  wordmark: "Matt Simons",
  tagline: "Scaling AI to 1B+ knowledge workers",
  metaDescription: "Scaling AI to 1B+ knowledge workers",
  copyright: "© 2026 Matt Simons",
  nav: [
    { href: "/", label: "Home" },
    { href: "/cv", label: "CV" },
    { href: "/work", label: "Portfolio" },
  ],
  social: [
    {
      id: "linkedin" as const,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/matthew-isaac-simons",
    },
    {
      id: "github" as const,
      label: "GitHub",
      href: "[COPY PENDING: GitHub profile URL]",
    },
    {
      id: "email" as const,
      label: "Email",
      href: "mailto:simons1@wharton.upenn.edu",
    },
  ],
} as const;

export type NavItem = (typeof site.nav)[number];
export type SocialItem = (typeof site.social)[number];
