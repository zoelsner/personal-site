import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { ogSize } from "@/lib/og-template"

export const alt =
  "LastDock by Zach Oelsner · A cyclist and blue bikes on the Lower East Side"
export const size = ogSize
export const contentType = "image/png"

export default async function Image() {
  const [street, font] = await Promise.all([
    readFile(join(process.cwd(), "public/projects/lastdock/allen-street.png")),
    readFile(
      join(process.cwd(), "app/projects/qook/fonts/Fraunces_700Bold.ttf")
    ),
  ])
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        background: "#fff",
        color: "#1c331a",
        fontFamily: "Fraunces",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: 520,
          paddingLeft: 60,
        }}
      >
        <span style={{ fontSize: 23, color: "#065858" }}>
          Citi Bike · Lower East Side
        </span>
        <span style={{ fontSize: 99, letterSpacing: "-5px", margin: "18px 0" }}>
          LastDock
        </span>
        <span
          style={{ fontSize: 42, lineHeight: 1.1, letterSpacing: "-1.5px" }}
        >
          Where do you go when the last dock is taken?
        </span>
        <span style={{ marginTop: 62, fontSize: 22 }}>Zach Oelsner</span>
      </div>
      <img
        src={`data:image/png;base64,${street.toString("base64")}`}
        width="660"
        height="495"
        alt="A watercolor of the Lower East Side"
      />
    </div>,
    { ...size, fonts: [{ name: "Fraunces", data: font, weight: 700 }] }
  )
}
