"use client"

import Image from "next/image"
import { useRef, useState } from "react"
import styles from "./qook.module.css"

const assets = "/projects/qook/15/"

// Nano Banana 3 illustrations from Qook's gouache series. This is an art
// gallery, independent of the five cards in the Tonight flow.
const dishes = [
  [
    "tacos.jpg",
    "Chili-Lime Shrimp Tacos",
    "Shrimp tacos with avocado, shredded cabbage and lime",
  ],
  [
    "miso.webp",
    "Miso Glazed Salmon Fillets",
    "Two glazed salmon fillets with blistered snap peas",
  ],
  [
    "paneer.webp",
    "Paneer Tikka Skillet",
    "A cast-iron skillet of paneer, peppers, onions and lemon",
  ],
  [
    "piccata.webp",
    "Chicken Piccata Cutlets",
    "Golden chicken cutlets with capers, lemon and green beans",
  ],
  [
    "chipotle.webp",
    "Chipotle Pork Tacos",
    "Pork tacos topped with purple cabbage and cilantro",
  ],
  [
    "salmon.webp",
    "Miso Salmon Bowl",
    "Glazed salmon over rice with pink radishes and snap peas",
  ],
]

export function DishGallery() {
  const [selected, setSelected] = useState(0)
  const [file, name, alt] = dishes[selected]

  return (
    <figure className={styles.plates} aria-label="Qook illustrations">
      <Image
        className={styles.plate}
        src={assets + file}
        width={1024}
        height={1024}
        alt={alt}
        unoptimized
        loading="eager"
        fetchPriority="high"
      />
      <figcaption aria-live="polite">{name}</figcaption>
      <div className={styles.choices}>
        {dishes.map(([src, title], index) => (
          <button
            type="button"
            key={src}
            onClick={() => setSelected(index)}
            aria-pressed={selected === index}
            aria-label={title}
            title={title}
          >
            <Image src={assets + src} width={54} height={54} alt="" />
          </button>
        ))}
      </div>
    </figure>
  )
}

const chapters = [
  {
    name: "Choose",
    heading: (
      <>
        A hand of <em>five.</em>
      </>
    ),
    text: "Pick 15, 30, 45 or 60+ minutes and add a request like “finish the tortillas.” Flip a card to see what you’ll need. Cook it tonight, save it for later or swipe it away.",
    screens: [
      [
        "energy",
        "After work",
        "Thirty minutes selected, with space for a request or an ingredient to use up.",
      ],
      [
        "paneer-card",
        "Paneer Tikka Skillet",
        "The first dinner card, a 30-minute paneer skillet with peppers.",
      ],
      [
        "taco-card",
        "Chipotle Pork Tacos",
        "The second card, 25-minute pork tacos with cabbage and lime.",
      ],
      [
        "salmon-card",
        "Miso Glazed Salmon Fillets",
        "The third card shows salmon with snap peas and a Cook this tonight button.",
      ],
    ],
  },
  {
    name: "Plan",
    heading: (
      <>
        Three nights, <em>one list.</em>
      </>
    ),
    text: "Salmon tonight, chicken piccata on Monday, shrimp tacos on Wednesday. Leave the other nights open. Qook puts the ingredients for all three dinners on one shopping list, grouped by aisle.",
    screens: [
      [
        "tonight",
        "Tonight",
        "Tonight’s salmon dinner for two with the next meals below.",
      ],
      [
        "week",
        "This week",
        "Three planned dinners on the calendar and a half hour set aside for Tuesday.",
      ],
      [
        "shop",
        "Shopping list",
        "Groceries for the planned dinners, grouped by category with a checkbox for each item.",
      ],
    ],
  },
  {
    name: "Cook",
    heading: (
      <>
        At the <em>stove.</em>
      </>
    ),
    text: "How many snap peas go on the pan? I don’t want to scroll back up the recipe with salmon on my hands. Cooking Mode shows the amounts right under each step, keeps the screen awake and saves my place, even with a timer running.",
    screens: [
      [
        "recipe",
        "Dinner for two",
        "The salmon recipe with adjustable servings and eight ingredients.",
      ],
      [
        "step",
        "Prep the pan",
        "Step two of four shows how to glaze the fillets and arrange the snap peas.",
      ],
      [
        "timer",
        "Roast and serve",
        "A running timer below the roasting instructions, with pause, add a minute and reset controls.",
      ],
      [
        "resume",
        "Pick up at step three",
        "The recipe offers to resume cooking at the roasting step.",
      ],
    ],
  },
]

const screens = chapters.flatMap((chapter) => chapter.screens)

function Capture({ screen }: { screen: string[] }) {
  return (
    <Image
      src={assets + screen[0] + ".webp"}
      width={1206}
      height={2622}
      alt={screen[2]}
      unoptimized
    />
  )
}

export function Walkthrough() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [current, setCurrent] = useState(0)
  const move = (by: number) =>
    setCurrent((i) => (i + by + screens.length) % screens.length)

  return (
    <div id="qook-walkthrough">
      {chapters.map(({ name, heading, text, screens: group }, index) => (
        <section className={styles.chapter} key={name} aria-labelledby={name}>
          <div className={styles.sectionIntro}>
            <div>
              <p className={styles.label}>
                0{index + 1} &nbsp; / &nbsp; {name}
              </p>
              <h2 id={name}>{heading}</h2>
            </div>
            <p className={styles.copy}>{text}</p>
          </div>
          <div className={styles.screens}>
            {group.map((screen) => (
              <button
                className={styles.shot}
                key={screen[0]}
                type="button"
                aria-label={"Enlarge " + screen[1]}
                aria-haspopup="dialog"
                onClick={() => {
                  setCurrent(screens.indexOf(screen))
                  dialog.current?.showModal()
                }}
              >
                <Capture screen={screen} />
                <span>
                  {screen[1]} <span aria-hidden="true">↗</span>
                </span>
              </button>
            ))}
          </div>
        </section>
      ))}
      <p className={styles.credit}>
        Qook for iOS · Build 15. Simulator captures with sample dinners.
        Illustrations generated with Nano Banana 3.
      </p>
      <dialog
        className={styles.viewer}
        ref={dialog}
        aria-label="Qook screenshots"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1)
          if (event.key === "ArrowRight") move(1)
        }}
      >
        <button
          type="button"
          className={styles.close}
          aria-label="Close screenshot"
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        <Capture screen={screens[current]} />
        <div className={styles.controls}>
          <button
            type="button"
            aria-label="Previous screenshot"
            onClick={() => move(-1)}
          >
            ←
          </button>
          <p aria-live="polite">
            {screens[current][1]}
            <small>
              {current + 1} / {screens.length}
            </small>
          </p>
          <button
            type="button"
            aria-label="Next screenshot"
            onClick={() => move(1)}
          >
            →
          </button>
        </div>
      </dialog>
    </div>
  )
}
