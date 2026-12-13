import type { Viewport } from "next"
import { Lilita_One } from "next/font/google"

import HomeBoard from "./home-board"

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#1a2540",
}

const dugoutDisplay = Lilita_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dugout-display",
})

export default function Page() {
  return (
    <HomeBoard fontClassName={dugoutDisplay.variable} />
  )
}
