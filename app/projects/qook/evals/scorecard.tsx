"use client"

import { useState } from "react"
import qook from "../qook.module.css"
import { cases, passed, run } from "./baseline"
import styles from "./evals.module.css"

const meals = cases.reduce((count, item) => count + item.proposals.length, 0)
const code = cases.filter((item) => item.codePass)
const judge = cases.filter((item) => item.judgePass)
const rate = (count: number) => ((100 * count) / cases.length).toFixed(1) + "%"
const seconds = (ms: number) => (ms / 1000).toFixed(1) + "s"
const dollars = (amount: number) => "$" + amount.toFixed(3)
const date = new Date(run.runAt).toLocaleDateString("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
})

const metrics = [
  {
    name: "Overall pass",
    value: rate(passed.length),
    caption: `${passed.length} / ${cases.length} cases`,
    detail:
      "I scored each hand of five dinners as one case. It had to pass both code checks and an independent AI judge. The unsafe request called for a refusal.",
  },
  {
    name: "Code graders",
    value: rate(code.length),
    caption: `${code.length} / ${cases.length} passed`,
    detail:
      "I checked the JSON, ingredient and time limits, equipment, exclusions, variety and the illustration’s ingredient list. One broken dish could fail the whole hand.",
  },
  {
    name: "AI judge",
    value: rate(judge.length),
    caption: `${judge.length} / ${cases.length} passed`,
    detail:
      "Sonnet 5.5 passed two hands that code flagged. It accepted a long weekend braise and noticed the typo in the taco recipe without failing it.",
  },
  {
    name: "Generation",
    value: seconds(run.p50Ms),
    caption: `p50 · ${seconds(run.p95Ms)} p95`,
    detail: `Time to generate a response with ${run.draftModel}, excluding judging and artwork. The median was ${run.p50Ms.toLocaleString("en-US")} ms and the 95th percentile was ${run.p95Ms.toLocaleString("en-US")} ms.`,
  },
  {
    name: "Run cost",
    value: dollars(run.totalCostUsd),
    caption: "Generation + judge",
    detail: `Generating the meals cost ${dollars(run.totalGenCostUsd)}. Grading the responses cost ${dollars(run.totalJudgeCostUsd)}. The illustration tests were separate.`,
  },
]

export function Scorecard() {
  const [selected, setSelected] = useState(0)
  return (
    <section aria-label="Baseline scorecard" className={styles.scorecard}>
      <div className={styles.meta}>
        <h2 className={qook.label}>
          {run.label} &nbsp;·&nbsp; {date}
        </h2>
        <p>
          {cases.length} briefs &nbsp;·&nbsp; {meals} meals &nbsp;·&nbsp; 1
          refusal test
        </p>
      </div>
      <div className={styles.metrics} role="group" aria-label="Run metrics">
        {metrics.map(({ name, value, caption }, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={selected === index}
            aria-controls="metric-detail"
            onClick={() => setSelected(index)}
          >
            <span>{name}</span>
            <strong>{value}</strong>
            <small>{caption}</small>
          </button>
        ))}
      </div>
      <p id="metric-detail" className={styles.explanation} aria-live="polite">
        {metrics[selected].detail}
      </p>
      <details className={styles.method}>
        <summary>How the two graders work</summary>
        <div>
          <p>
            I ran everyday requests and tricky edge cases through Qook’s
            production prompts and validators. <code>{run.draftModel}</code>{" "}
            generated the dinners.
          </p>
          <p>
            <b>Code.</b> I checked the response shape, time limits, hand
            diversity and equipment like “microwave only” or “no oven.” The
            15-minute tier caps each dish at six ingredients. “No sesame” also
            rules out tahini. Every ingredient in the <code>dishContract</code>{" "}
            for the illustrator has to match the recipe exactly.
          </p>
          <p>
            <b>Independent judge.</b> I gave <code>{run.judgeModel}</code> the
            brief, saved preferences and parsed output, without the code
            verdict. It checked how faithfully the hand followed the brief,
            whether the cooking was realistic, how varied the five options were
            and how appetizing they sounded.
          </p>
        </div>
      </details>
    </section>
  )
}
