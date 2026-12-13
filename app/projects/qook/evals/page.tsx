import type { Metadata } from "next"
import Link from "next/link"
import { run } from "./baseline"
import { CaseStudy } from "./case-study"
import styles from "./evals.module.css"

const title = "Dinner Evals · Qook"
const description =
  "I gave Qook 15 dinner requests. My code flagged four. The AI judge passed two of those, including the shrimp tacos."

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
    <main className={styles.page}>
      <article className={styles.article}>
        <header className={styles.byline}>
          <Link href="/projects/qook">Qook</Link>
          <time dateTime={run.runAt}>
            {new Date(run.runAt).toLocaleDateString("en-US", {
              dateStyle: "long",
              timeZone: "UTC",
            })}
          </time>
        </header>
        <h1>Dinner Evals</h1>
        <p>
          I gave Qook 15 dinner requests. My code flagged four of the responses.
          The AI judge passed two of those, including the shrimp tacos.
        </p>
        <CaseStudy />
        <section className={styles.art} aria-labelledby="art-title">
          <h2 id="art-title">Testing the illustrations</h2>
          <p>
            I tried the same thing with Qook’s illustrations. I kept seeing
            meatballs painted as crumbles, wooden tables under the plates and
            washes of green or orange in the corners.
          </p>
          <p>
            I split the instructions in two. In <code>COMPONENTS</code>, I
            describe what the food looks like after cooking. Ground turkey can
            end up as crumbles or as round meatballs. In <code>GROUND</code>, I
            ask for plain paper around the dish.
          </p>
          <p>
            I compared Nano Banana 2 Lite and Nano Banana 3 side by side and
            picked Nano Banana 3. Each image took about 6–7 seconds and cost
            about $0.039. I kept those costs separate from the dinner run.
          </p>
        </section>
        <footer className={styles.footer}>
          <Link href="/projects/qook">Back to Qook</Link>
          <nav aria-label="Site">
            <Link href="/projects">Projects</Link>
            <Link href="/about">About</Link>
          </nav>
        </footer>
      </article>
    </main>
  )
}
