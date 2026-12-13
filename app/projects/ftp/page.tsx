import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { VideoLightbox } from "@/components/video-lightbox"
import { Watercolors } from "./artwork"
import DinnerPicker from "./dinner-picker"
import styles from "./farm.module.css"
import dashboard from "./sample-cart.png"

const video =
  "https://xwio06u3kk8ffotz.public.blob.vercel-storage.com/v15044gf0000d6ib0sfog65v2rtgvua0.mp4"
const tiktok = "https://www.tiktok.com/@builtwithzach/video/7612403206081072414"
const description =
  "I built a tool that reads my Farm to People cart and suggests three dinners before the order closes. Try the illustrated menu and see how the app works."
export const metadata: Metadata = {
  title: "Farm to People",
  description,
  openGraph: {
    title: "Farm to People · Zach Oelsner",
    description,
    url: "/projects/ftp",
  },
  twitter: { title: "Farm to People · Zach Oelsner", description },
}

export default function FarmToPeoplePage() {
  return (
    <div className={styles.page}>
      <header className={styles.navbar}>
        <Link className={styles.name} href="/">
          Zach Oelsner
        </Link>
        <nav aria-label="Primary">
          <Link href="/projects">Projects</Link>
          <Link href="/about">About</Link>
        </nav>
      </header>
      <main>
        <Watercolors />
        <DinnerPicker />
        <section
          id="walkthrough"
          className={styles.story}
          aria-labelledby="story-title"
        >
          <div className={styles.body}>
            <div className={styles.over}>
              An independent project I built as a customer
            </div>
            <h2 id="story-title">I kept wasting half the box.</h2>
            <p>
              I loved getting produce I’d never cooked with. I’d ask for dinner
              ideas, but every week I had to copy my whole Farm to People cart
              into a chat.
            </p>
            <p>
              So I built an app that reads the cart for me. Now I can see three
              dinners while there’s still time to change the order. If I swap an
              ingredient or add a protein, the app updates the suggestions.
            </p>
            <p>
              Once the box arrives, I can open a recipe, check what’s in my
              kitchen or ask a question out loud while I cook.
            </p>
            <p className={styles.technical}>
              Playwright reads the cart. A Python service checks swaps against
              the options in that week’s box and saves the last good cart in
              Supabase. If the order locks, I can still get to my recipes.
            </p>
            <div className={styles.actions}>
              <a
                className={styles.try}
                href="https://farmtopeople-staging.up.railway.app"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open the app
              </a>
              <span>Try three sample dinners before signing in</span>
            </div>
          </div>
          <figure className={styles.demo}>
            <VideoLightbox videoSrc={video} tiktokUrl={tiktok}>
              <Image
                className={styles.phone}
                src={dashboard}
                sizes="276px"
                alt="Three meal ideas in the app with a sample cart"
              />
            </VideoLightbox>
            <figcaption>Sample cart shown. Tap to watch the demo.</figcaption>
          </figure>
        </section>
      </main>
    </div>
  )
}
