"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"
import { Basket, Drawing, TimeStamp, type Illustration } from "./artwork"
import styles from "./farm.module.css"

type Dinner = {
  dish: Illustration
  title: [string, string]
  subtitle: string
  word: string
  time: number
  tone: [string, string, string, string]
  // painting, x %, y %, width %, and rotation in degrees
  ingredients: [Illustration, number, number, number, number][]
}

const dinners: Dinner[] = [
  {
    dish: "toast",
    title: ["Mushroom toast", "with a jammy egg"],
    subtitle: "Brown the mushrooms in butter. Top sourdough with a 7-minute egg.",
    word: "TOAST",
    time: 15,
    tone: ["#d3e6a1", "#99ba58", "#193e25", "#f8f6cd"],
    ingredients: [
      ["shroom", 16, 23, 8.6, -13],
      ["herb", 25.5, 47, 7.2, 12],
      ["shroom", 83, 22, 7.7, 24],
      ["leaf", 89.6, 48.5, 7.4, 61],
      ["shroom", 7, 49, 6.2, -68],
      ["herb", 71, 14, 6.5, 42],
      ["leaf", 74.9, 56.4, 4.4, 102],
      ["shroom", 93, 29, 4.8, -24],
    ],
  },
  {
    dish: "bass",
    title: ["Seared sea bass", "with pomelo & kale"],
    subtitle: "Crisp skin in olive oil, wilted kale, butter, lemon and pomelo.",
    word: "POMELO",
    time: 15,
    tone: ["#ffceae", "#f69870", "#6d281b", "#fff4cb"],
    ingredients: [
      ["pomelo", 14, 23, 12, 54],
      ["leaf", 27, 48, 4.9, 42],
      ["segment", 84, 23, 8.6, -54],
      ["segment", 90, 48, 6.7, 97],
      ["leaf", 8.1, 47.8, 7.2, 88],
      ["leaf", 68, 15, 3.2, 10],
      ["pomelo", 77, 56, 7, -25],
      ["pomelo", 96, 31, 4.6, -38],
    ],
  },
  {
    dish: "chops",
    title: ["Seared pork chops", "with apple slaw"],
    subtitle: "Golden seared chops. Shaved apple and fennel on the side.",
    word: "APPLES",
    time: 25,
    tone: ["#f9dc8a", "#efa849", "#642e18", "#fff4cb"],
    ingredients: [
      ["apple", 15, 23, 12, -22],
      ["leaf", 25.6, 47, 4.5, 88],
      ["herb", 83, 23, 10, 17],
      ["apple", 89, 47, 10, 32],
      ["herb", 7, 49, 7, -80],
      ["leaf", 69, 14, 4.3, 18],
      ["herb", 76, 56, 5.5, 14],
      ["leaf", 94, 26, 3.2, -10],
    ],
  },
]
const reduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

function Chevron() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m8 4 6 6-6 6" />
    </svg>
  )
}

export default function DinnerPicker() {
  const [index, setIndex] = useState(0)
  const [details, setDetails] = useState(false)
  const info = useRef<HTMLButtonElement>(null)
  const paper = useRef<HTMLDivElement>(null)
  const pending = useRef<Animation | null>(null)
  const target = useRef(0)
  const swiped = useRef(false)
  const start = useRef<{ x: number; y: number } | null>(null)
  const meal = dinners[index]
  const [bg, type, ink, cream] = meal.tone
  useEffect(() => () => pending.current?.cancel(), [])

  function pick(i: number) {
    setDetails(false)
    if (i === target.current) return
    target.current = i
    pending.current?.cancel()
    const mat = paper.current
    if (!mat || i === index || reduced()) {
      setIndex(i)
      return
    }
    mat.style.backgroundColor = dinners[i].tone[0]
    const anim = mat.animate(
      [{ transform: "translateY(100%)" }, { transform: "translateY(-7%)" }],
      { duration: 300, easing: "cubic-bezier(.51,0,.3,1)", fill: "forwards" }
    )
    pending.current = anim
    anim.onfinish = () => {
      if (pending.current !== anim) return
      setIndex(i)
      anim.cancel()
      pending.current = null
    }
  }
  function step(d: number) {
    pick((target.current + d + dinners.length) % dinners.length)
  }
  return (
    <section
      className={styles.market}
      aria-label="Three example dinners"
      style={
        {
          "--bg": bg,
          "--type": type,
          "--ink": ink,
          "--paper": cream,
        } as CSSProperties
      }
      onKeyDown={(event) => {
        if (event.key === "Escape" && details) {
          setDetails(false)
          info.current?.focus()
        }
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault()
          step(event.key === "ArrowLeft" ? -1 : 1)
        }
      }}
    >
      <header className={styles.top}>
        <h1 className={styles.brand}>
          <Basket />
          Farm to People
        </h1>
        <div className={styles.tag}>One box, three dinners.</div>
        <button
          className={styles.about}
          ref={info}
          type="button"
          aria-expanded={details}
          aria-controls="project-note"
          onClick={() => setDetails(!details)}
        >
          How it works
          <svg
            viewBox="0 0 24 24"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10.5" />
            <path d="M12 7v10M7 12h10" />
          </svg>
        </button>
      </header>
      <div
        className={styles.face}
        key={meal.dish}
        aria-hidden={details}
        inert={details}
      >
        <div className={styles.backdrop} />
        <div
          className={styles.scene}
          onPointerDown={(e) => {
            swiped.current = false
            if (e.pointerType === "touch")
              start.current = { x: e.clientX, y: e.clientY }
          }}
          onPointerCancel={() => {
            start.current = null
          }}
          onPointerUp={(e) => {
            if (!start.current) return
            const dx = e.clientX - start.current.x,
              dy = e.clientY - start.current.y
            start.current = null
            swiped.current =
              Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.5
            if (swiped.current) step(dx > 0 ? -1 : 1)
          }}
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse" || reduced()) return
            const r = e.currentTarget.getBoundingClientRect()
            e.currentTarget.style.setProperty(
              "--dx",
              ((e.clientX - r.left) / r.width - 0.5) * 14 + "px"
            )
            e.currentTarget.style.setProperty(
              "--dy",
              ((e.clientY - r.top) / r.height - 0.5) * 12 + "px"
            )
          }}
          onPointerLeave={(e) => {
            e.currentTarget.style.removeProperty("--dx")
            e.currentTarget.style.removeProperty("--dy")
          }}
        >
          <svg
            className={styles.word}
            viewBox="0 0 700 175"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <text
              x="347"
              y="165"
              fontSize="224"
              textLength="706"
              lengthAdjust="spacingAndGlyphs"
              textAnchor="middle"
            >
              {meal.word}
            </text>
          </svg>
          <button
            type="button"
            tabIndex={-1}
            aria-label="Show another dinner"
            className={styles.plate}
            onClick={(event) => {
              if (!swiped.current || !event.detail) step(1)
            }}
          >
            <Drawing part={meal.dish} />
          </button>
          {meal.ingredients.map(([part, x, y, w, angle], i) => (
            <div
              key={i}
              className={styles.sprig}
              style={
                {
                  "--x": x + "%",
                  "--y": y + "%",
                  "--w": w + "%",
                  "--tilt": angle + "deg",
                  "--layer": 0.55 + (i % 3) * 0.4,
                  "--delay": i * 24 + "ms",
                } as CSSProperties
              }
            >
              <Drawing part={part} />
            </div>
          ))}
        </div>
        <div className={styles.copy}>
          <div className={styles.over}>Dinner 0{index + 1} / 03</div>
          <h2>
            {meal.title[0]} <br />
            {meal.title[1]}
          </h2>
          <p>{meal.subtitle}</p>
        </div>
        <div className={styles.clock}>
          <TimeStamp minutes={meal.time} />
        </div>
      </div>
      <div className={styles.mat} ref={paper} aria-hidden="true" />
      <aside className={styles.sheet} id="project-note" hidden={!details}>
        <article className={styles.note}>
          <div className={styles.over}>Independent project by Zach Oelsner</div>
          <h2>Before the order closes</h2>
          <p>
            My app reads what’s in my Farm to People cart and suggests three
            dinners. I can see what I already have, what I’d need to buy and
            which ingredients I could swap.
          </p>
          <p>
            If I change the box, the meals change too. I can ask for a recipe or
            talk through a step while I cook.
          </p>
          <a href="#walkthrough" onClick={() => setDetails(false)}>
            See the app in action
          </a>
        </article>
      </aside>
      <svg className={styles.grain} aria-hidden="true">
        <filter id="papertex">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".78"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#papertex)" />
      </svg>
      <div className={styles.picker} role="group" aria-label="Choose a dinner">
        <button
          className={styles.prev}
          aria-label="Previous dinner"
          onClick={() => step(-1)}
        >
          <Chevron />
        </button>
        {dinners.map((item, i) => (
          <button
            className={styles.choose}
            key={item.dish}
            title={item.title.join(" ")}
            aria-label={item.title.join(" ")}
            aria-pressed={i === index}
            style={{ "--paint": item.tone[0] } as CSSProperties}
            onClick={() => pick(i)}
          >
            <Drawing part={item.dish} />
          </button>
        ))}
        <button
          className={styles.next}
          aria-label="Next dinner"
          onClick={() => step(1)}
        >
          <Chevron />
        </button>
      </div>
      <span className={styles.status} aria-live="polite" aria-atomic="true">
        {meal.title.join(" ")}. Ready in {meal.time} minutes.
      </span>
    </section>
  )
}
