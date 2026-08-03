import type { CardProps } from "@/components/Card";
import type { ImageAsset } from "@/content/assets";

/**
 * A run of prose. `emphasis` renders italic, `strong` renders semibold,
 * `href` renders an accent inline link.
 */
export type TextSegment = {
  text: string;
  emphasis?: boolean;
  strong?: boolean;
  href?: string;
};

export type Paragraph = readonly TextSegment[];

export type Home = {
  hero: {
    portrait: ImageAsset;
    greeting: string;
    paragraphs: readonly Paragraph[];
    contact: { label: string; href: string };
  };
  recentHighlights: {
    heading: string;
    cards: readonly CardProps[];
  };
  photoStrip: {
    /** Uncaptioned strip, no lightbox. `alt` carries the only text. */
    ariaLabel: string;
    images: readonly ImageAsset[];
  };
};

export const home: Home = {
  hero: {
    portrait: {
      name: "hero-portrait",
      src: "/images/hero-portrait.png",
      alt: "Matt Simons",
    },
    greeting: "Hey, I'm Matt.",
    paragraphs: [
      [
        {
          text: "I'm an MBA candidate at The Wharton School studying AI for Business and I follow my curiosity where it takes me. Lately, that curiosity ranges from open weight model deployments to quantum computing.",
        },
      ],
      [
        { text: "This summer, I worked as manager for " },
        { text: "ServiceNow's corporate strategy team", href: "/cv" },
        {
          text: ", evaluating the AI market landscape from infrastructure to applications and identifying new strategic opportunities for the business. Before ServiceNow, I spent four years with ",
        },
        { text: "BCG in New York", href: "/cv" },
        {
          text: " as part of their technology and digital practice area, working with clients on digital transformation and growth strategy topics. I was also an early member of BCG's Applied AI team, deploying new AI tools like Deckster (for PowerPoint) and Navi (for company intranet) to BCG's 30,000+ global workforce.",
        },
      ],
      [
        {
          text: "On campus, you'll find me leading community and engagement for Wharton's Tech Club, engaging with students as a McNulty Leadership Fellow, and ",
        },
        { text: "shipping personal projects", href: "/work" },
        { text: " that aspirationally bring people joy (or help them do their job!)." },
      ],
      [
        { text: "The cost to build is collapsing. " },
        {
          text: "My mission is to scale new AI applications to 1B+ knowledge workers worldwide.",
          strong: true,
        },
        { text: " If you're interested in similar problems, let's chat!" },
      ],
    ],
    contact: {
      label: "Email me",
      href: "mailto:simons1@wharton.upenn.edu",
    },
  },
  recentHighlights: {
    heading: "Recent Highlights",
    cards: [
      {
        thumbnail: {
          name: "highlight-the-desk",
          src: "/images/work-the-desk.png",
          alt: "The Desk dashboard listing standing market briefs",
        },
        eyebrow: "Live",
        title: "The Desk",
        blurb:
          "Daily market briefs for corporate strategy teams — scrapes analyst coverage, scores it, and delivers a synthesized read each morning. Built for ServiceNow's strategy team, who use it daily.",
        linkHref: "/work",
        linkLabel: "View the project",
      },
      {
        thumbnail: {
          name: "highlight-servicenow",
          src: "/images/personality-servicenow.png",
          alt: "Matt outside the ServiceNow office",
          focus: "50% 45%",
        },
        eyebrow: "Market Strategy",
        year: "2026",
        title: "Summer Strategy",
        blurb:
          "Owned the macro, customer, and technology narratives for ServiceNow's annual forum aligning the top 50 executives on go-forward product and GTM strategy.",
        linkHref: "/cv",
        linkLabel: "See the full CV",
      },
    ],
  },
  photoStrip: {
    ariaLabel: "Photos of Matt outside of work",
    images: [
      {
        name: "personality-bridge",
        src: "/images/personality-bridge.png",
        alt: "Matt walking across a suspension bridge above a lake",
      },
      {
        name: "personality-hockey",
        src: "/images/personality-hockey.png",
        alt: "Matt in hockey gear on the ice, holding his helmet",
      },
      {
        name: "personality-wharton",
        src: "/images/personality-wharton.png",
        alt: "Matt outside Huntsman Hall at the Wharton School",
      },
      {
        name: "personality-waterfall",
        src: "/images/personality-waterfall.png",
        alt: "Matt standing with arms outstretched in front of a waterfall",
      },
      {
        name: "personality-diving",
        src: "/images/personality-diving.png",
        alt: "Matt in a wetsuit on a dive boat, fins on the deck beside him",
      },
    ],
  },
};
