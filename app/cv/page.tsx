import type { Metadata } from "next";
import { Engagement } from "@/components/Engagement";
import { Shell } from "@/components/Shell";
import { TimelineRow } from "@/components/TimelineRow";
import { cv } from "@/content/cv";

export const metadata: Metadata = {
  title: "CV",
};

function SectionHeading({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="text-section" style={{ margin: 0 }}>
      {children}
    </h2>
  );
}

export default function CvPage() {
  return (
    <Shell activePath="/cv">
      <h1 className="text-display" style={{ margin: 0 }}>
        {cv.title}
      </h1>

      <section className="cv-section" aria-labelledby="experience">
        <SectionHeading id="experience">{cv.sections.experience}</SectionHeading>
        <div className="timeline">
          {cv.experience.map((entry) => (
            <TimelineRow key={`${entry.organization}-${entry.dates}`} {...entry} />
          ))}
        </div>
      </section>

      <section className="cv-section" aria-labelledby="engagements">
        <SectionHeading id="engagements">{cv.sections.engagements}</SectionHeading>
        <div className="engagement-grid">
          {cv.engagements.map((engagement) => (
            <Engagement key={engagement.title} {...engagement} />
          ))}
        </div>
      </section>

      <section className="cv-section" aria-labelledby="education">
        <SectionHeading id="education">{cv.sections.education}</SectionHeading>
        <div className="timeline">
          {cv.education.map((entry) => (
            <TimelineRow key={`${entry.organization}-${entry.dates}`} {...entry} />
          ))}
        </div>
      </section>

      <section className="cv-section" aria-labelledby="skills">
        <SectionHeading id="skills">{cv.sections.skills}</SectionHeading>
        <ul className="chip-row">
          {cv.skills.map((skill) => (
            <li key={skill} className="chip text-stack">
              {skill}
            </li>
          ))}
        </ul>
      </section>

      <section className="cv-section" aria-labelledby="interests">
        <SectionHeading id="interests">{cv.sections.interests}</SectionHeading>
        <ul className="chip-row">
          {cv.interests.map((interest) => (
            <li key={interest} className="chip text-stack">
              {interest}
            </li>
          ))}
        </ul>
      </section>

      <div style={{ marginTop: "var(--space-6)" }}>
        {cv.resume.available ? (
          <a
            href={cv.resume.href}
            className="link-inline text-link-row"
            download
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.35em",
              width: "fit-content",
            }}
          >
            <span>{cv.resume.label}</span>
            <span aria-hidden="true">↓</span>
          </a>
        ) : (
          <p className="asset-missing-inline">MISSING: {cv.resume.assetName}</p>
        )}
      </div>
    </Shell>
  );
}
