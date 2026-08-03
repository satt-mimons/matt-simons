import { Card } from "@/components/Card";
import { PhotoStrip } from "@/components/PhotoStrip";
import { Portrait } from "@/components/Portrait";
import { RichText } from "@/components/RichText";
import { Shell } from "@/components/Shell";
import { SocialRow } from "@/components/SocialRow";
import { home } from "@/content/home";
import { site } from "@/content/site";

export default function HomePage() {
  return (
    <Shell activePath="/">
      <section aria-label="Introduction" style={{ paddingBottom: "var(--space-6)" }}>
        <div className="hero-row">
          <div className="hero-text">
            <h1 className="text-hero hero-greeting">{home.hero.greeting}</h1>

            {home.hero.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-body" style={{ margin: 0 }}>
                <RichText paragraph={paragraph} />
              </p>
            ))}

            <p className="text-body" style={{ margin: 0 }}>
              <a href={home.hero.contact.href} className="link-inline">
                {home.hero.contact.label}
              </a>
            </p>

            <SocialRow items={site.social} />
          </div>

          <div className="hero-media">
            <Portrait {...home.hero.portrait} />
          </div>
        </div>
      </section>

      <section style={{ marginTop: "var(--space-6)" }} aria-labelledby="recent-highlights">
        <h2 id="recent-highlights" className="text-section" style={{ margin: 0 }}>
          {home.recentHighlights.heading}
        </h2>
        <div className="highlights-grid" style={{ marginTop: "var(--space-3)" }}>
          {home.recentHighlights.cards.map((card) => (
            <Card key={card.thumbnail.name} {...card} />
          ))}
        </div>
      </section>

      <section style={{ marginTop: "var(--space-8)" }}>
        <PhotoStrip
          ariaLabel={home.photoStrip.ariaLabel}
          images={home.photoStrip.images}
        />
      </section>
    </Shell>
  );
}
