import type { Metadata } from "next"
import Link from "next/link"
import styles from "../qook/qook.module.css"

export const metadata: Metadata = {
  title: { default: "Two Tins help", template: "%s · Zach Oelsner" },
  description: "Support and privacy for Two Tins, the cocktail-making game for iPhone.",
  openGraph: { url: "./" },
  robots: { index: false, follow: false },
}

export default function TwoTinsHelpLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <Link href="/two-tins/support" className={styles.brand}>Two Tins</Link>
          <span>shake, stir and learn the classics.</span>
        </header>
        <article className={styles.article}>{children}</article>
        <nav className={styles.footer} aria-label="Two Tins help">
          <Link href="/two-tins/support">support</Link>
          <Link href="/two-tins/privacy">privacy</Link>
        </nav>
      </div>
    </main>
  )
}
