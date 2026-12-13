import Image from "next/image"
import { useState } from "react"
import styles from "./lastdock.module.css"

const mediaPath = "/projects/dockme/native"
const clip = mediaPath + "/demo.mp4"
const screens = [
  {
    label: "Demo",
    file: "dock-comparison.png",
    alt: "Compare docks near DUMBO",
    text: "Choose a dock, switch to a backup on the ride and confirm arrival manually.",
  },
  {
    label: "Ride",
    file: "ride.png",
    alt: "Ride with a backup dock and a Swap button",
    text: "Keep the backup within reach. If the first station fills up, tap Swap.",
  },
  {
    label: "Finish",
    file: "summary.png",
    alt: "Finished trip summary",
    text: "See the completed trip. If you switched docks, the original prediction goes unscored.",
  },
]

export function DockMeAppDemo() {
  const [view, setView] = useState(0)
  const [failed, setFailed] = useState(false)
  // The demo only mounts when the visitor chooses Watch demo.
  const [playOnOpen] = useState(
    () =>
      typeof window !== "undefined" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const screen = screens[view]
  const src = mediaPath + "/" + screen.file
  return (
    <>
      <div className={styles.demoCopy}>
        <div className={styles.modes} role="group" aria-label="App views">
          {screens.map((s, i) => (
            <button
              key={s.label}
              aria-pressed={i === view}
              onClick={() => setView(i)}
            >
              {s.label}
            </button>
          ))}
        </div>
        <p aria-live="polite">{screen.text}</p>
        <p className={styles.note}>
          iOS prototype with simulated trip data. The 29-second recording is
          silent.
        </p>
        {view === 0 && (
          <a
            className={styles.underlined}
            href={clip}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open recording
          </a>
        )}
      </div>
      <div className={styles.capture}>
        {view === 0 && !failed ? (
          <video
            aria-label="DUMBO dock selection and ride demo"
            src={clip}
            controls
            playsInline
            muted
            preload="metadata"
            poster={src}
            width={444}
            height={960}
            autoPlay={playOnOpen}
            onError={() => setFailed(true)}
          />
        ) : (
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={"Open full-size screenshot: " + screen.alt}
          >
            <Image
              src={src}
              width={1170}
              height={2532}
              sizes="235px"
              alt={screen.alt}
            />
          </a>
        )}
      </div>
      {failed && view === 0 && (
        <p role="status" className={styles.fallback}>
          Playback unavailable here. Use the recording link to watch the demo.
        </p>
      )}
    </>
  )
}
