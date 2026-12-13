import localFont from "next/font/local"

export const fraunces = localFont({
  src: [
    { path: "../fonts/Fraunces_700Bold.ttf", weight: "700" },
    {
      path: "../fonts/Fraunces_500Medium_Italic.ttf",
      weight: "500",
      style: "italic",
    },
  ],
  variable: "--qook-display",
})
