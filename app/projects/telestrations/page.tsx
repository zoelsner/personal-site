import type { Metadata } from "next"
import Link from "next/link"
import Round from "./round"
import styles from "./doodle.module.css"

const description =
  "Play a round of drawing telephone. I built Pass the Doodle for my Sunday video call with friends. One link, no accounts, and a PDF of the whole mess."

export const metadata: Metadata = {
  title: "Pass the Doodle",
  description,
  openGraph: {
    title: "Pass the Doodle · Zach Oelsner",
    description,
    url: "/projects/telestrations",
  },
  twitter: { title: "Pass the Doodle · Zach Oelsner", description },
}

export default function PassTheDoodlePage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.name} href="/">
          Zach Oelsner
        </Link>
        <nav aria-label="Primary">
          <Link href="/projects">Projects</Link>
          <Link href="/about">About</Link>
        </nav>
      </header>
      <main>
        <Round />
        <section className={styles.story} aria-labelledby="story-title">
          <div>
            <p className={styles.eyebrow}>Free to play · In your browser</p>
            <h2 id="story-title">Drawing telephone for our Sunday call.</h2>
            <a
              className={styles.play}
              href="https://passthedoodle.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Play Pass the Doodle
            </a>
          </div>
          <div className={styles.copy}>
            <p>
              My friends and I get on a video call every Sunday. I missed
              playing drawing games around a table, so one weekend I built a way
              to pass the paper through the group chat.
            </p>
            <p>
              One person writes a prompt. The next draws it. The next sees only
              the drawing and has to guess what it was. At the end, we go
              through the whole chain together and find the exact moment it went
              sideways.
            </p>
            <p>
              Anyone can join with a link. I kept the drawing tools to a pen and
              an undo button. The host can set a timer, and you can save the
              whole round as a PDF.
            </p>
            <p className={styles.tech}>
              Built with Next.js and Convex. Hosted on Vercel.
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}
