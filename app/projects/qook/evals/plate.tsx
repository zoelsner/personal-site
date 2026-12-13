import Image from "next/image"
import { useState, type KeyboardEvent } from "react"
import { failed, passed, titles, type Trace } from "./baseline"
import styles from "./evals.module.css"

const results = [...passed, ...failed]

export function Plate({ onSelect }: { onSelect: (item: Trace) => void }) {
  const [active, setActive] = useState<Trace | null>(null)
  const [tabStop, setTabStop] = useState(0)

  // Keep the fifteen marks to one Tab stop. Arrow keys move around the bowl.
  function move(event: KeyboardEvent<HTMLDivElement>) {
    const step = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[
      event.key
    ]
    if (!step) return
    event.preventDefault()
    const index = (tabStop + step + results.length) % results.length
    event.currentTarget.querySelectorAll("button")[index].focus()
  }

  return (
    <figure className={styles.plate}>
      <div
        className={styles.ring}
        role="group"
        aria-label="Dinner cases. Use arrow keys to move between marks."
        onKeyDown={move}
      >
        <Image
          className={styles.bowl}
          src="/projects/qook/15/salmon.webp"
          width={1024}
          height={1024}
          alt="Qook’s illustrated miso salmon bowl with rice, radishes and snap peas"
          unoptimized
          loading="eager"
          fetchPriority="high"
        />
        {results.map((item, index) => (
          <div
            key={item.id}
            className={styles.spoke}
            style={{
              transform: `rotate(${((index + 0.5) * 360) / results.length}deg)`,
            }}
          >
            <button
              type="button"
              tabIndex={tabStop === index ? 0 : -1}
              data-pass={item.overallPass}
              aria-label={`${titles[item.id]} · ${item.overallPass ? "Passed" : "Failed"}`}
              onFocus={() => {
                setActive(item)
                setTabStop(index)
              }}
              onBlur={() => setActive(null)}
              onMouseEnter={() => setActive(item)}
              onMouseLeave={() => setActive(null)}
              onClick={() => onSelect(item)}
            >
              <svg viewBox="0 0 64 18" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M2 6 Q28 -1 61 5.5 Q65 6 62 15.4 Q30 10 3 16 Q0 15 2 6Z"
                />
                <path
                  stroke="currentColor"
                  strokeWidth="1.4"
                  d="M1 4.5 Q29 -1 63 4.5"
                  fill="none"
                  opacity=".6"
                />
              </svg>
            </button>
          </div>
        ))}
      </div>
      <figcaption>
        {active
          ? `${titles[active.id]} · ${active.overallPass ? "Passed" : "Failed"}`
          : "Choose a segment to see the trace."}
      </figcaption>
    </figure>
  )
}
