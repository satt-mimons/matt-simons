import Image from "next/image";
import Link from "next/link";
import type { ImageAsset } from "@/content/assets";

export type CardProps = {
  thumbnail: ImageAsset;
  eyebrow: string;
  /** Mono numeral appended to the eyebrow. Omit where no date applies. */
  year?: string;
  title: string;
  blurb: string;
  /** Tooling line, rendered in original casing to preserve product names */
  stack?: string;
  linkHref?: string;
  linkLabel?: string;
};

const linkRowStyle = {
  display: "inline-flex",
  alignItems: "center",
  gap: "0.35em",
  marginTop: "var(--space-1)",
  width: "fit-content",
} as const;

function LinkRow({ href, label }: { href: string; label: string }) {
  const isExternal = href.startsWith("http");

  if (isExternal) {
    return (
      <a
        href={href}
        className="link-inline text-link-row"
        target="_blank"
        rel="noopener noreferrer"
        style={linkRowStyle}
      >
        <span>{label}</span>
        <span aria-hidden="true">→</span>
      </a>
    );
  }

  return (
    <Link href={href} className="link-inline text-link-row" style={linkRowStyle}>
      <span>{label}</span>
      <span aria-hidden="true">→</span>
    </Link>
  );
}

function Thumbnail({ name, src, alt, focus, placeholder }: ImageAsset) {
  if (!src) {
    const label = placeholder ?? `MISSING: ${name}`;
    return (
      <div className="asset-missing" role="img" aria-label={label}>
        {label}
      </div>
    );
  }

  return (
    <div className="card-thumb">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 720px) 100vw, 420px"
        style={focus ? { objectPosition: focus } : undefined}
      />
    </div>
  );
}

export function Card({
  thumbnail,
  eyebrow,
  year,
  title,
  blurb,
  stack,
  linkHref,
  linkLabel,
}: CardProps) {
  return (
    <article
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-2)",
      }}
    >
      <Thumbnail {...thumbnail} />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-1)",
        }}
      >
        <p className="text-label" style={{ margin: 0, color: "var(--color-text-secondary)" }}>
          {eyebrow}
          {year ? (
            <>
              <span aria-hidden="true"> · </span>
              <span className="text-figure-year" style={{ color: "var(--color-text)" }}>
                {year}
              </span>
            </>
          ) : null}
        </p>

        <h3 className="text-card-title" style={{ margin: 0 }}>
          {title}
        </h3>

        <p className="text-blurb" style={{ margin: 0 }}>
          {blurb}
        </p>

        {stack ? (
          <p className="text-stack" style={{ margin: 0, marginTop: "var(--space-1)" }}>
            {stack}
          </p>
        ) : null}

        {linkHref && linkLabel ? <LinkRow href={linkHref} label={linkLabel} /> : null}
      </div>
    </article>
  );
}
