"use client"

import Image from "next/image"
import { useEffect, useRef, useState, type PointerEvent } from "react"
import styles from "./doodle.module.css"

const turns = [
  {
    name: "Prompt",
    title: "A turtle on a unicycle.",
    next: "See the drawing",
    art: "turtle",
    color: "#ffdc64",
    alt: "A turtle in a red cap pedals a unicycle.",
  },
  {
    name: "Drawing",
    title: "What would you guess?",
    next: "See the guess",
    art: "scribble",
    color: "#a8d9fb",
    alt: "A pen sketch of a little dome with a curled shape at one end, balancing on a circle with crossed lines.",
  },
  {
    name: "Guess",
    title: "A tiny knight riding a clock.",
    next: "Play it again",
    art: "knight",
    color: "#ffb3a8",
    alt: "A knight with a red plume rides on a golden clock.",
  },
]
const reduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

function Pencil() {
  const line = useRef<SVGPathElement>(null)
  const points = useRef<{ x: number; y: number; at: number }[]>([])
  const frame = useRef(0)
  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  function fade(now: number) {
    points.current = points.current.filter((p) => now - p.at < 200)
    const trail = points.current.map((p) => p.x + " " + p.y)
    line.current?.setAttribute(
      "d",
      trail.length > 1 ? "M" + trail.join("L") : ""
    )
    frame.current = trail.length ? requestAnimationFrame(fade) : 0
  }

  function draw(event: PointerEvent<SVGSVGElement>) {
    if (event.pointerType !== "mouse" || reduced()) return
    const rect = event.currentTarget.getBoundingClientRect()
    points.current.push({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      at: performance.now(),
    })
    if (!frame.current) frame.current = requestAnimationFrame(fade)
  }

  return (
    <svg
      className={styles.pencil}
      aria-hidden="true"
      onPointerMove={draw}
      onPointerLeave={() => {
        points.current = []
      }}
    >
      <path
        ref={line}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.4"
      />
    </svg>
  )
}

export default function Round() {
  const [index, setIndex] = useState(0)
  const target = useRef(0)
  const marker = useRef<SVGPathElement>(null)
  const sweep = useRef<Animation | null>(null)
  const turn = turns[index]
  useEffect(() => () => sweep.current?.cancel(), [])

  function choose(next: number) {
    if (next === target.current) return
    target.current = next
    const path = marker.current
    sweep.current?.cancel()
    if (!path || reduced() || next === index) {
      setIndex(next)
      return
    }
    path.style.stroke = turns[next].color
    const cover = path.animate(
      [{ strokeDashoffset: "100" }, { strokeDashoffset: "0" }],
      { duration: 260, fill: "forwards" }
    )
    sweep.current = cover
    cover.onfinish = () => {
      if (sweep.current !== cover) return
      setIndex(next)
      cover.cancel()
      sweep.current = path.animate(
        [{ strokeDashoffset: "0" }, { strokeDashoffset: "-100" }],
        { duration: 300 }
      )
    }
  }

  function step(delta: number) {
    choose((target.current + turns.length + delta) % turns.length)
  }

  return (
    <section
      aria-label="Pass the Doodle example round"
      className={styles.stage}
      style={{ backgroundColor: turn.color }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault()
          step(event.key === "ArrowLeft" ? -1 : 1)
        }
      }}
    >
      <div className={styles.top}>
        <h1>
          <svg
            aria-hidden="true"
            viewBox="0 0 42 39"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="3.3"
          >
            <path d="M24 3C0 0-8 32 21 35S43 0 16 5" />
            <path d="M14 14v3m11-4v3m-13 6q7 10 16-1" />
          </svg>
          Pass the Doodle
        </h1>
        <span className={styles.eyebrow}>0{index + 1} / 03</span>
      </div>
      <button
        type="button"
        className={styles.picture}
        onClick={() => step(1)}
        aria-label={turn.alt + " " + turn.next}
        tabIndex={-1}
      >
        <Image
          key={turn.art}
          className={styles.word}
          src={`/projects/telestrations/${turn.art}-letters.svg`}
          alt=""
          width={675}
          height={144}
          unoptimized
          loading="eager"
        />
        <Image
          key={turn.name}
          className={styles.art}
          src={`/projects/telestrations/${turn.art}.svg`}
          alt=""
          width={340}
          height={295}
          unoptimized
          loading="eager"
        />
        <Pencil />
      </button>
      <div className={styles.caption} aria-live="polite" aria-atomic="true">
        <p className={styles.eyebrow}>The {turn.name}</p>
        <p className={styles.title}>{turn.title}</p>
      </div>
      <svg
        className={styles.wash}
        viewBox="0 0 720 500"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          ref={marker}
          fill="none"
          strokeWidth="104"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="100"
          strokeDasharray="100 100"
          strokeDashoffset="100"
          d="M-50 665L780 500 -60 599 772 438 -62 535 764 365 -59 462 778 297 -72 396 776 229 -52 326 783 161 -63 258 770 95 -65 193 777 21 -64 125 777 -46 -57 59 766 -119 -60 -11 773 -185"
        />
      </svg>
      <svg className={styles.grain} aria-hidden="true">
        <filter id="tooth">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".86"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#tooth)" />
      </svg>
      <div className={styles.controls}>
        <div role="group" aria-label="Choose a turn" className={styles.steps}>
          {turns.map((item, i) => (
            <button
              type="button"
              key={item.name}
              aria-pressed={i === index}
              onClick={() => choose(i)}
            >
              {item.name}
              <svg
                viewBox="0 0 80 9"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 6 Q28 -1 77 3 Q23 4 14 7 L55 6"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </button>
          ))}
        </div>
        <button type="button" className={styles.next} onClick={() => step(1)}>
          {turn.next}
        </button>
      </div>
    </section>
  )
}
