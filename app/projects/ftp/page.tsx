import type { CSSProperties } from "react"
import type { Metadata } from "next"
import { ProjectHeader } from "@/components/project-page"
import shared from "@/components/project-page.module.css"
import { Explainer } from "./explainer"

export const metadata: Metadata = {
  title: "Farm to People",
  description:
    "Reads my Farm to People cart and gives me three meals to make with what's already in there. Built it because I kept wasting half the box.",
  openGraph: {
    title: "Farm to People · Zach Oelsner",
    description:
      "Reads my Farm to People cart and gives me three meals to make with what's already in there. Built it because I kept wasting half the box.",
  },
  twitter: {
    title: "Farm to People · Zach Oelsner",
    description:
      "Reads my Farm to People cart and gives me three meals to make with what's already in there. Built it because I kept wasting half the box.",
  },
}

export default function FTPPage() {
  return (
    <main
      className={shared.stage}
      style={
        {
          "--accent": "#2D5A3D",
          "--accent-on": "#fdebcc",
          background: "#faf9f4",
          paddingInline: 0,
          paddingBottom: 0,
        } as CSSProperties
      }
    >
      <div
        className={shared.inner}
        style={{ paddingInline: "clamp(20px, 5vw, 64px)" }}
      >
        <ProjectHeader showContactArrows={false} />
      </div>
      <Explainer />
    </main>
  )
}
