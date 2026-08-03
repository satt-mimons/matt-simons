import type { CardProps } from "@/components/Card";

export type Work = {
  title: string;
  intro: readonly string[];
  projects: readonly CardProps[];
};

export const work: Work = {
  title: "Portfolio",
  intro: [
    "AI has compressed the time and skills needed to ship code. As Chef Gusteau from Ratatouille would say, anyone can cook. Now, the more important question is what should we build and how should we scale it?",
    "This portfolio is a sample of the products I'm experimenting with and launching. Give something a try, and let me know what you think!",
  ],
  projects: [
    {
      thumbnail: {
        name: "work-the-desk",
        src: "/images/work-the-desk.png",
        alt: "The Desk dashboard listing standing market briefs",
      },
      eyebrow: "Live",
      title: "The Desk",
      blurb:
        "Daily market briefs for corporate strategy teams — scrapes analyst coverage, scores it, and delivers a synthesized read each morning. Built for ServiceNow's strategy team, who use it daily.",
      stack: "Next.js · Vercel · Supabase · Exa",
      linkHref: "https://www.thedesk.work",
      linkLabel: "thedesk.work",
    },
    {
      thumbnail: {
        name: "work-pipeline",
        alt: "Pipeline product screenshot — coming soon",
        placeholder: "Coming soon",
      },
      eyebrow: "In Progress",
      title: "Pipeline",
      blurb:
        "A personal CRM for tracking coffee chats and warm intros. Built because I was losing track of my own network in a spreadsheet.",
      stack: "Next.js · Vercel · Supabase · Wispr Flow",
    },
  ],
};
