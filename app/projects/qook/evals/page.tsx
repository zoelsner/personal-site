import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { fraunces } from "./font"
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
    <main className={`${styles.page} ${fraunces.variable}`}>
      <article className={styles.article}>
        <header className={styles.byline}>
          <Link href="/projects/qook" className={styles.brand}>
            Qook
            <svg aria-hidden="true" viewBox="0 0 96 8" fill="none">
              <path
                d="M2 5 Q18 3 48 4.5 T94 3"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </svg>
          </Link>
          <nav aria-label="Primary">
            <Link href="/projects">Projects</Link>
            <Link href="/about">About</Link>
          </nav>
        </header>
        <CaseStudy />
        <section className={styles.art} aria-labelledby="art-title">
          <Image
            width={1024}
            height={1024}
            src="/projects/qook/15/paneer.webp"
            sizes="(max-width: 740px) 235px, 350px"
            alt="Qook’s illustrated skillet of paneer tikka, peppers and lemon"
          />
          <div>
            <h2 id="art-title">Testing the illustrations</h2>
            <p>
              Qook kept drawing meatballs as crumbles. Other times I’d get a
              wooden table under the plate, or a wash of green or orange in the
              corners.
            </p>
            <p>
              I split the instructions in two. In <code>COMPONENTS</code>, I
              describe what the food looks like after cooking. Ground turkey can
              end up as crumbles or as round meatballs. In <code>GROUND</code>,
              I ask for plain paper around the dish.
            </p>
            <p>
              I compared Nano Banana 2 Lite and Nano Banana 3 side by side and
              picked Nano Banana 3. Each image took about 6–7 seconds and cost
              about $0.039. I kept those costs separate from the dinner run.
            </p>
          </div>
        </section>
        <footer className={styles.footer}>
          <Link href="/projects/qook">Back to Qook</Link>
          <a href="#overview">Back to the chart</a>
        </footer>
      </article>
    </main>
  )
}
