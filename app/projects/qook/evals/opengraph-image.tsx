import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { ogSize } from "@/lib/og-template"

export const alt =
  "Dinner Evals · The extra space in achiote paste that Qook’s AI judge let through"
export const size = ogSize
export const contentType = "image/png"

export default async function Image() {
  const font = await readFile(
    join(process.cwd(), "app/projects/qook/fonts/Fraunces_700Bold.ttf")
  )
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        background: "#fbf7ee",
        color: "#2a3a26",
        padding: "66px 90px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          paddingBottom: 22,
          borderBottom: "2px solid #ced0bf",
          fontSize: 30,
        }}
      >
        <span>Qook</span>
        <span>Zach Oelsner</span>
      </div>
      <div
        style={{
          fontSize: 102,
          fontFamily: "Fraunces",
          letterSpacing: "-5px",
          marginTop: 36,
        }}
      >
        Dinner Evals
      </div>
      <div style={{ fontSize: 38, marginTop: 8 }}>
        Why the shrimp tacos passed one check and failed another.
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          background: "#f1e9d9",
          padding: "26px 36px",
          marginTop: 40,
          borderRadius: 12,
          fontSize: 38,
        }}
      >
        <div style={{ display: "flex" }}>
          <span style={{ width: 350 }}>Ingredient list</span>ach
          <span
            style={{
              background: "#ffda93",
              color: "#98472d",
              padding: "0 5px",
            }}
          >
            ·
          </span>
          iote paste
        </div>
        <div style={{ display: "flex" }}>
          <span style={{ width: 350 }}>Image contract</span>achiote paste
        </div>
      </div>
    </div>,
    { ...size, fonts: [{ name: "Fraunces", data: font, weight: 700 }] }
  )
}
