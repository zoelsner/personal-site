import type { Metadata } from "next"
import localFont from "next/font/local"
import Link from "next/link"
import { ProjectHeader } from "@/components/project-page"
import shared from "@/components/project-page.module.css"
import { DishGallery, Walkthrough } from "./gallery"
import { cases, passed } from "./evals/baseline"
import styles from "./qook.module.css"

const fraunces = localFont({
  src: [
    { path: "./fonts/Fraunces_700Bold.ttf", weight: "700" },
    {
      path: "./fonts/Fraunces_500Medium_Italic.ttf",
      weight: "500",
      style: "italic",
    },
  ],
  variable: "--qook-display",
})

const description =
  "Qook deals five illustrated dinners based on how much cooking you have in you. Plan the week, make one shopping list and cook step by step on iPhone."

export const metadata: Metadata = {
  title: "Qook",
  description,
  openGraph: {
    title: "Qook · Zach Oelsner",
    description,
    url: "/projects/qook",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qook · Zach Oelsner",
    description,
  },
}

export default function QookPage() {
  return (
    <main className={`${shared.stage} ${styles.page} ${fraunces.variable}`}>
      <div className={styles.wrap}>
        <ProjectHeader showContactArrows={false} />
        <section className={styles.hero} aria-labelledby="qook-title">
          <div className={styles.intro}>
            <p className={styles.label}>iOS beta &nbsp;·&nbsp; Build 15</p>
            <h1 id="qook-title">
              Qook
              <svg aria-hidden="true" viewBox="0 0 160 14" fill="none">
                <path
                  d="M4 8 C28 5, 52 10.5, 80 7.5 C108 4.5, 136 9.5, 156 6.5"
                  stroke="currentColor"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                />
              </svg>
            </h1>
            <h2>
              How much cooking do you have in you <em>tonight?</em>
            </h2>
            <p className={styles.copy}>
              Most nights I can tell you “half an hour, one pan” long before I
              can tell you what I want to eat. I built Qook to turn that answer
              into five dinner ideas.
            </p>
            <a href="#qook-walkthrough" className={styles.jump}>
              See inside the app
            </a>
          </div>
          <DishGallery />
        </section>
        <Walkthrough />
        <footer className={styles.footer}>
          <Link href="/projects">All projects</Link>
          <Link
            href="/projects/qook/evals"
            className={styles.evalLink}
            title={`Dinner Evals · ${passed.length} of ${cases.length} cases passed`}
          >
            <svg
              aria-hidden="true"
              width="26"
              height="26"
              viewBox="0 0 32 32"
              fill="none"
              strokeWidth="6"
            >
              <circle cx="16" cy="16" r="12" stroke="var(--rust)" />
              <circle
                cx="16"
                cy="16"
                r="12"
                stroke="var(--quiet)"
                pathLength={cases.length}
                strokeDasharray={`${passed.length} ${cases.length}`}
                transform="rotate(-90 16 16)"
              />
            </svg>
            Evals
          </Link>
          <a
            href="https://x.com/zachoelsner"
            target="_blank"
            rel="noopener noreferrer"
          >
            Follow Qook updates on X
          </a>
        </footer>
      </div>
    </main>
  )
}
