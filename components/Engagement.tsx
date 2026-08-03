import type { EngagementBox } from "@/content/cv";

export function Engagement({ title, summary, stats }: EngagementBox) {
  return (
    <article className="engagement-box">
      <h3 className="text-card-title" style={{ margin: 0 }}>
        {title}
      </h3>

      <p className="text-blurb" style={{ margin: "var(--space-1) 0 0" }}>
        {summary}
      </p>

      <dl className="engagement-stats">
        {stats.map((stat) => (
          <div key={stat.label} className="engagement-stat">
            <dt className="text-figure-stat">{stat.value}</dt>
            <dd className="text-label engagement-stat-label">{stat.label}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
