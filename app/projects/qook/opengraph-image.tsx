import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { ogSize } from "@/lib/og-template"

export const alt =
  "Qook by Zach Oelsner · Five ideas for dinner, illustrated with chili-lime shrimp tacos"
export const size = ogSize
export const contentType = "image/png"

export default async function Image() {
  const [cover, font] = await Promise.all([
    readFile(join(process.cwd(), "public/projects/qook/15/tacos.jpg")),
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
        background: "#fbf7ee",
        color: "#2a3a26",
        fontFamily: "Fraunces",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: 590,
          paddingLeft: 72,
        }}
      >
        <span style={{ color: "#a85539", fontSize: 25 }}>
          iOS beta · Build 15 · 2026
        </span>
        <span
          style={{
            fontSize: 148,
            letterSpacing: "-7px",
            margin: "18px 0 22px",
          }}
        >
          Qook
        </span>
        <span
          style={{ fontSize: 46, lineHeight: 1.14, letterSpacing: "-1.5px" }}
        >
          How much cooking do you have in you tonight?
        </span>
        <span style={{ marginTop: 68, fontSize: 23 }}>
          zachoelsner.com/projects/qook
        </span>
      </div>
      <img
        src={`data:image/jpeg;base64,${cover.toString("base64")}`}
        width="586"
        height="586"
        alt="Chili-lime shrimp tacos"
      />
    </div>,
    { ...size, fonts: [{ name: "Fraunces", data: font, weight: 700 }] }
  )
}
