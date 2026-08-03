import Link from "next/link";
import { site } from "@/content/site";

type ShellProps = {
  children: React.ReactNode;
  activePath: "/" | "/cv" | "/work";
};

export function Shell({ children, activePath }: ShellProps) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingLeft: "var(--space-2)",
        paddingRight: "var(--space-2)",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "var(--column-max)",
          display: "flex",
          flexDirection: "column",
          flex: 1,
          paddingTop: "var(--space-6)",
          paddingBottom: "var(--space-8)",
        }}
      >
        <header style={{ textAlign: "center" }}>
          <p className="masthead">
            <Link
              href="/"
              className="text-wordmark"
              style={{
                color: "var(--color-text)",
                textDecoration: "none",
              }}
            >
              {site.wordmark}
            </Link>
            <span aria-hidden="true" className="masthead-sep">
              ·
            </span>
            <span className="text-wordmark masthead-tagline">{site.tagline}</span>
          </p>

          <nav
            aria-label="Primary"
            style={{
              marginTop: "var(--space-3)",
              display: "flex",
              justifyContent: "center",
              gap: "var(--space-3)",
            }}
          >
            {site.nav.map((item) => {
              const isActive = item.href === activePath;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-nav"
                  aria-current={isActive ? "page" : undefined}
                  style={{
                    color: "var(--color-text)",
                    textDecoration: isActive ? "underline" : "none",
                    textUnderlineOffset: "4px",
                    textDecorationThickness: "1px",
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div
            aria-hidden="true"
            style={{
              marginTop: "var(--space-3)",
              height: 0,
              borderBottom: "var(--hairline) solid var(--color-hairline)",
            }}
          />
        </header>

        <main style={{ marginTop: "var(--space-5)", flex: 1, textAlign: "left" }}>
          {children}
        </main>

        <footer style={{ marginTop: "var(--space-6)", textAlign: "left" }}>
          <p className="text-footer" style={{ margin: 0 }}>
            {site.copyright}
          </p>
        </footer>
      </div>
    </div>
  );
}
