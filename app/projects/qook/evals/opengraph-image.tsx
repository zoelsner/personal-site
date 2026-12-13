import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { ogSize } from "@/lib/og-template"

export const alt =
  "Dinner Evals · How Zach Oelsner tests AI meal generation in Qook"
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
          Qook / AI case study
        </span>
        <span
          style={{
            fontSize: 102,
            letterSpacing: "-5px",
            lineHeight: 1,
            margin: "18px 0 22px",
          }}
        >
          Dinner Evals
        </span>
        <span
          style={{ fontSize: 40, lineHeight: 1.14, letterSpacing: "-1.5px" }}
        >
          15 dinner requests. 70 meals. 4 lessons.
        </span>
        <span style={{ marginTop: 68, fontSize: 23 }}>
          zachoelsner.com/projects/qook/evals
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
