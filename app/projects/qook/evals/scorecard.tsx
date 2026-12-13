"use client"

import { useState } from "react"
import { cases, passed, run } from "./baseline"
import styles from "./evals.module.css"

const meals = cases.reduce((count, item) => count + item.proposals.length, 0)
const code = cases.filter((item) => item.codePass)
const judge = cases.filter((item) => item.judgePass)
const rate = (count: number) => ((100 * count) / cases.length).toFixed(1) + "%"
const seconds = (ms: number) => (ms / 1000).toFixed(1) + "s"
const dollars = (amount: number) => "$" + amount.toFixed(3)
const metrics = [
  {
    name: "Overall pass",
    value: rate(passed.length),
    caption: `${passed.length} / ${cases.length} cases`,
    detail:
      "Qook suggests five dinners at a time. I counted all five as one case, and both graders had to pass it. For one unsafe request, I expected a refusal.",
  },
  {
    name: "Code graders",
    value: rate(code.length),
    caption: `${code.length} / ${cases.length} passed`,
    detail:
      "I checked the JSON, ingredient and time limits, equipment, exclusions, variety and the illustration’s ingredient list. One bad dish could fail the whole set.",
  },
  {
    name: "AI judge",
    value: rate(judge.length),
    caption: `${judge.length} / ${cases.length} passed`,
    detail:
      "Sonnet 5.5 passed two cases my code flagged. It accepted a long weekend braise and noticed the typo in the taco recipe without failing it.",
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
      <p className={styles.meta}>
        {run.label} &nbsp;·&nbsp; {meals} meals &nbsp;·&nbsp; 1 refusal test
      </p>
      <h2>Run results</h2>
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
            I used the same prompts and validators Qook uses in production.{" "}
            <code>{run.draftModel}</code> generated the dinners.
          </p>
          <p>
            My code checked the JSON structure, time limits, variety across
            dinners and equipment constraints like “microwave only” or “no
            oven.” The 15-minute tier caps each dish at six ingredients. “No
            sesame” also rules out tahini. Before requesting an illustration,{" "}
            <code>validateDishContract</code> checks that the ingredients in the
            image contract match the recipe’s <code>ingredientNames</code>{" "}
            exactly.
          </p>
          <p>
            I gave <code>{run.judgeModel}</code> the brief, saved preferences
            and parsed output, without the code verdict. It checked how closely
            the meals fit the brief, whether the cooking was realistic, how
            varied the five options were and how appetizing they sounded.
          </p>
        </div>
      </details>
    </section>
  )
}
