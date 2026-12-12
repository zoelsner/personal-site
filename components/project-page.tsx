import { ContactCard } from "@/components/contact-card"
import type { CSSProperties, ReactNode } from "react"
import Link from "next/link"

import styles from "./project-page.module.css"

type HalfTone =
  | "cream"
  | "orange"
  | "gold"
  | "yellow"
  | "slate"
  | "navy"
  | "plum"
  | "olive"
  | "ink"

export type ProjectHalfCircle = {
  tone: HalfTone
  style: CSSProperties
  flip?: boolean
}

export type ProjectThink = {
  title: string
  body: ReactNode
}

export type ProjectCTA = {
  label: string
  href: string
  external?: boolean
  accent?: boolean
}

export type ProjectPageProps = {
  name: string
  accent: string
  accentOn?: string
  /** Override the page ink (title, body text, borders, shadows). */
  ink?: string
  kicker: string[]
  tagline: ReactNode
  blurb: ReactNode
  heroActions?: ReactNode
  think: ProjectThink[]
  preview: ReactNode
  beforePreview?: ReactNode
  previewLayout?: "side-by-side" | "full-width"
  previewFirst?: boolean
  stack: string[]
  ctas: ProjectCTA[]
  halfCircles: ProjectHalfCircle[]
  thinkHeading?: string
  peekHeading?: string
  backHref?: string
  backLabel?: string
}

// Half-circle coords are authored against the 1280px desktop layout. Convert
// horizontal position + size to container-relative units so the composition
// scales with the page and the shapes keep their desktop relationship to the
// text instead of colliding with it at narrower widths. Vertical offsets stay
// fixed: the hero's vertical rhythm (kicker, title top) doesn't scale with
// width. (.inner is the container — see container-type in the module CSS.)
const DESKTOP_INNER = 1280

function scaleHalfStyle(style: CSSProperties): CSSProperties {
  const out: CSSProperties = { ...style }
  for (const key of ["left", "right", "width", "height"] as const) {
    const value = style[key]
    if (typeof value === "number") {
      out[key] = `${((value / DESKTOP_INNER) * 100).toFixed(4)}cqw`
    }
  }
  return out
}

export function ProjectHeader({
  showContactArrows,
}: {
  showContactArrows?: boolean
}) {
  return (
    <header className={styles.top}>
      <Link className={styles.brand} href="/">
        Zach
      </Link>
      <nav className={styles.nav} aria-label="Primary">
        <Link href="/projects">projects</Link>
        <Link href="/about">about</Link>
        <ContactCard
          showArrows={showContactArrows}
          className={`${styles.pill} ${styles.pillNav} ${styles.accent}`}
        />
      </nav>
    </header>
  )
}

export function ProjectPage({
  name,
  accent,
  accentOn = "#fdebcc",
  ink,
  kicker,
  tagline,
  blurb,
  heroActions,
  think,
  preview,
  beforePreview,
  previewLayout = "side-by-side",
  previewFirst = false,
  stack,
  ctas,
  halfCircles,
  thinkHeading = "the thinking",
  peekHeading = "a peek inside",
  backHref = "/projects",
  backLabel = "back to projects",
}: ProjectPageProps) {
  const stageStyle = {
    "--accent": accent,
    "--accent-on": accentOn,
    ...(ink ? { "--ink": ink } : {}),
  } as CSSProperties

  const thinkingContent = (
    <div className={styles.thinking}>
      <h3 className={styles.sectionH}>
        <span className={styles.dotmark} aria-hidden="true" />
        {thinkHeading}
      </h3>
      {think.map((item, i) => (
        <div key={item.title} className={styles.thinkItem}>
          <div className={styles.num}>{String(i + 1).padStart(2, "0")}</div>
          <div>
            <div className={styles.itemH}>{item.title}</div>
            <p className={styles.itemP}>{item.body}</p>
          </div>
        </div>
      ))}
    </div>
  )
  const previewContent = (
    <div className={styles.preview}>
      <h3 className={styles.sectionH}>
        <span className={styles.dotmark} aria-hidden="true" />
        {peekHeading}
      </h3>
      <div className={styles.peekCard}>{preview}</div>
    </div>
  )

  return (
    <main className={styles.stage} style={stageStyle}>
      <div className={styles.inner}>
        <ProjectHeader />

        <div className={styles.backRow}>
          <Link className={styles.back} href={backHref}>
            ← {backLabel}
          </Link>
        </div>

        <section className={styles.hero}>
          <div className={styles.kicker}>
            {kicker.map((part, i) => (
              <span key={i}>
                {i > 0 && <span className={styles.sep}>·</span>}
                {part}
              </span>
            ))}
          </div>
          <h1 className={styles.title}>
            {name}
            <span className={styles.dot}>.</span>
          </h1>
          <h2 className={styles.tagline}>{tagline}</h2>
          <p className={styles.blurb}>{blurb}</p>
          {heroActions}
        </section>

        <div className={styles.halves} aria-hidden="true">
          {halfCircles.map((half, index) => (
            <div
              key={`${half.tone}-${index}`}
              className={[
                styles.half,
                styles[half.tone],
                half.flip ? styles.flip : "",
              ]
                .filter(Boolean)
                .join(" ")}
              style={scaleHalfStyle(half.style)}
            />
          ))}
        </div>

        <section
          className={`${styles.body} ${previewLayout === "full-width" ? styles.bodyWide : ""}`}
        >
          {previewFirst ? (
            <>
              {beforePreview}
              {previewContent}
              {thinkingContent}
            </>
          ) : (
            <>
              {thinkingContent}
              {beforePreview}
              {previewContent}
            </>
          )}
        </section>

        <section className={styles.footer}>
          <div>
            <h4 className={styles.stackH}>stack</h4>
            <div className={styles.chips}>
              {stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
          <div className={styles.ctas}>
            <Link className={styles.ghostLink} href="/projects">
              all projects
            </Link>
            {ctas.map((cta) =>
              cta.external ? (
                <a
                  key={cta.label}
                  className={`${styles.pill} ${cta.accent ? styles.accent : ""}`}
                  href={cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {cta.label}
                </a>
              ) : (
                <Link
                  key={cta.label}
                  className={`${styles.pill} ${cta.accent ? styles.accent : ""}`}
                  href={cta.href}
                >
                  {cta.label}
                </Link>
              )
            )}
          </div>
        </section>
      </div>
    </main>
  )
}
