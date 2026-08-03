import type { TimelineEntry } from "@/content/cv";

export function TimelineRow({ dates, role, organization, location }: TimelineEntry) {
  return (
    <article className="timeline-row">
      <p className="text-figure-date">{dates}</p>

      <div className="timeline-body">
        <h3 className="text-card-title" style={{ margin: 0 }}>
          {role}
        </h3>
        <p className="text-label timeline-org">
          {organization}
          <span aria-hidden="true"> · </span>
          {location}
        </p>
      </div>
    </article>
  );
}
