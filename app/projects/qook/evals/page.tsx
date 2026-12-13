import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import shared from "@/components/project-page.module.css"
import { fraunces } from "./font"
import qook from "../qook.module.css"
import styles from "./evals.module.css"
import { Scorecard } from "./scorecard"
import { CaseStudy } from "./case-study"

const title = "Dinner Evals · Qook"
const description =
  "How I evaluate AI meal generation in Qook. Explore 15 dinner briefs, 70 generated meals and four failures, down to the extra space in a taco recipe."

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/projects/qook/evals",
    type: "article",
  },
  twitter: { card: "summary_large_image", title, description },
}

export default function QookEvalsPage() {
  return (
    <main className={`${shared.stage} ${qook.page} ${fraunces.variable}`}>
      <div className={qook.wrap}>
        <header className={shared.top}>
          <Link className={shared.brand} href="/">
            Zach
          </Link>
          <nav className={shared.nav} aria-label="Primary">
            <Link href="/projects">Projects</Link>
            <Link href="/about">About</Link>
          </nav>
        </header>
        <article className={styles.article}>
          <section className={styles.hero} aria-labelledby="evals-title">
            <div>
              <p className={qook.label}>
                <Link href="/projects/qook">Qook</Link> &nbsp;/&nbsp; AI case
                study
              </p>
              <h1 id="evals-title">
                Dinner <em>Evals</em>
              </h1>
              <p className={qook.copy}>
                I gave Qook, my iOS meal planner, 15 dinner requests. The AI
                judge liked the shrimp tacos. One extra space in the ingredient
                list would have stopped the app from drawing them.
              </p>
              <div className={styles.actions}>
                <a href="#lessons" className={qook.jump}>
                  Read the 4 lessons
                </a>
                <a href="#traces" className={styles.textLink}>
                  Explore the traces
                </a>
              </div>
            </div>
            <figure className={styles.cover}>
              <Image
                className={qook.plate}
                src="/projects/qook/15/tacos.jpg"
                alt="Chili-lime shrimp tacos with cabbage, lime and avocado"
                width={1024}
                height={1024}
                unoptimized
                loading="eager"
                fetchPriority="high"
              />
              <figcaption>Chili-Lime Shrimp Tacos, from Qook</figcaption>
            </figure>
          </section>
          <Scorecard />
          <CaseStudy />
          <section className={styles.art} aria-labelledby="art-title">
            <Image
              className={qook.plate}
              src="/projects/qook/15/paneer.webp"
              width={1024}
              height={1024}
              sizes="(max-width: 760px) 240px, 360px"
              alt="Qook’s illustration of paneer tikka, peppers and onions in a skillet"
            />
            <div>
              <p className={qook.label}>Illustration evals</p>
              <h2 id="art-title">
                Where did the <em>meatballs go?</em>
              </h2>
              <p className={qook.copy}>
                Sometimes the illustrator turned meatballs into crumbles. Other
                times it added a wooden table or a wash of green or orange in
                the corners. Grouping the misses gave me two parts of the prompt
                to tighten. <code>COMPONENTS</code> describes each food’s
                finished shape. <code>GROUND</code> keeps the paper around it
                clean.
              </p>
              <p className={qook.copy}>
                I compared Nano Banana 2 Lite and Nano Banana 3 side by side. I
                picked Nano Banana 3 at about $0.039 per image and 6–7 seconds
                per dish. That was a separate test from the meal run above.
              </p>
            </div>
          </section>
        </article>
        <footer className={qook.footer}>
          <Link href="/projects/qook">Back to Qook</Link>
          <Link href="/projects">All projects</Link>
        </footer>
      </div>
    </main>
  )
}
