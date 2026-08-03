import type { Metadata } from "next";
import { Card } from "@/components/Card";
import { Shell } from "@/components/Shell";
import { work } from "@/content/work";

export const metadata: Metadata = {
  title: "Portfolio",
};

export default function WorkPage() {
  return (
    <Shell activePath="/work">
      <h1 className="text-display" style={{ margin: 0 }}>
        {work.title}
      </h1>

      <div
        style={{
          marginTop: "var(--space-3)",
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-3)",
        }}
      >
        {work.intro.map((paragraph, index) => (
          <p key={index} className="text-body" style={{ margin: 0 }}>
            {paragraph}
          </p>
        ))}
      </div>

      <div
        style={{
          marginTop: "var(--space-8)",
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-8)",
        }}
      >
        {work.projects.map((project) => (
          <Card key={project.thumbnail.name} {...project} />
        ))}
      </div>
    </Shell>
  );
}
