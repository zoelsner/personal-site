import type { Metadata } from "next"
import localFont from "next/font/local"
import Image from "next/image"
import Link from "next/link"

import { HistoryButton, DemoButton } from "./actions"
import history from "./dockme-history.json"
import styles from "./lastdock.module.css"

const fraunces = localFont({
  src: "../qook/fonts/Fraunces_700Bold.ttf",
  weight: "700",
  variable: "--lastdock-display",
})

const description =
  "Where do you go when the last dock is taken? Explore three Citi Bike stations on the Lower East Side and watch the LastDock iOS demo."
export const metadata: Metadata = {
  title: "LastDock",
  description,
  openGraph: {
    title: "LastDock · Zach Oelsner",
    description,
    url: "/projects/lastdock",
  },
  twitter: {
    card: "summary_large_image",
    title: "LastDock · Zach Oelsner",
    description,
  },
}

const friday = history.windows.find((w) => w.key === "4-18")!
const stanton = friday.stations.find((s) => s.id === history.primaryId)!
const backupId = history.stations.find(
  (s) => s.name === "Allen St & Rivington St"
)!.id
const rivington = friday.stations.find((s) => s.id === backupId)!

export default function LastDockPage() {
  return (
    <div className={`${styles.page} ${fraunces.variable}`}>
      <div className={styles.sheet}>
        <header className={styles.header}>
          <Link className={styles.name} href="/">
            Zach Oelsner
          </Link>
          <nav aria-label="Primary">
            <Link className={styles.active} href="/projects">
              Projects
            </Link>
            <Link href="/about">About</Link>
          </nav>
        </header>
        <main>
          <section className={styles.introBlock} aria-labelledby="project-name">
            <div className={styles.words}>
              <p className={styles.tag}>
                Citi Bike <span>/</span> iOS in development
              </p>
              <h1 id="project-name">LastDock</h1>
              <h2>
                Where do you go when
                <br />
                the last dock is taken?
              </h2>
              <p className={styles.lead}>
                I looked at three stations on the <br />
                Lower East Side.
              </p>
              <div className={styles.actions}>
                <HistoryButton initialWindow={friday.key} />
                <DemoButton />
              </div>
            </div>
            <Image
              className={styles.blockArt}
              src="/projects/lastdock/allen-street.png"
              width={1448}
              height={1086}
              preload
              sizes="(max-width: 700px) min(97vw, 470px), (min-width: 1380px) 802px, 59vw"
              alt="Watercolor of a Lower East Side block with a cyclist, brick walk-ups and a row of blue bikes. A red line connects two intersections."
            />
          </section>
          <section className={styles.example} aria-label="Historical example">
            <p className={styles.tag}>
              Fridays, 6–9 pm <span>/</span> Historical sample
            </p>
            <div className={styles.pair}>
              <div>
                <h3>Allen &amp; Stanton</h3>
                <p>
                  No open docks in {stanton.zero} of {friday.n} checks.
                </p>
              </div>
              <div>
                <h3>Allen &amp; Rivington</h3>
                <p>
                  Had room in {rivington.matchedOnePlus} of those{" "}
                  {friday.primaryUnavailable} checks.
                </p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
