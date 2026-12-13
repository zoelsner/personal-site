"use client"

import { useState } from "react"
import styles from "./evals.module.css"
import { cases, clusters, failed, passed, tiers } from "./baseline"
import { Scorecard } from "./scorecard"
import { TraceRow } from "./trace-row"

function IngredientComparison() {
  const [marked, setMarked] = useState(true)
  return (
    <figure
      className={styles.comparison}
      aria-label="Ingredient name comparison"
    >
      <span>Ingredient list</span>
      <code>
        ach
        <span className={styles.space} data-marked={marked}>
          {" "}
        </span>
        iote paste
      </code>
      <span>Image contract</span>
      <code>achiote paste</code>
      <button type="button" onClick={() => setMarked(!marked)}>
        {marked ? "Hide space marker" : "Show space marker"}
      </button>
    </figure>
  )
}

const lessons = [
  {
    id: "afterwork-pinned-mexican",
    title: "Shrimp Al Pastor Tacos",
    body: (
      <>
        <p>
          The judge spotted the typo and called it a minor nit. Here are the two
          lines Qook checks before it draws the tacos.
        </p>
        <IngredientComparison />
        <p>
          Qook won’t draw an ingredient it can’t find in the recipe. That extra
          space would’ve caused the image request to fail with a 422. I’d check
          the names as soon as the recipe comes back.
        </p>
      </>
    ),
    link: "See the taco trace",
  },
  {
    id: "weekend-project-dinner-party",
    title: "Lamb Tagine with Apricots",
    body: (
      <p>
        I’d given the tagine 90 minutes in my test. Qook allows 180 on weekends.
        The recipe came in at 165, right where I’d expect a slow braise to land.
        I’d fix the time limit in the test and leave the recipe alone.
      </p>
    ),
    link: "See the weekend trace",
  },
  {
    id: "afterwork-vegan-high-protein",
    title: "Tofu Tikka Naan",
    body: (
      <p>
        My check flagged “Coat tofu with yogurt.” The ingredients said “vegan
        yogurt,” so that was fine. I’d missed the naan. The judge pointed out
        that “whole wheat” tells you nothing about whether the baker used yogurt
        or ghee.
      </p>
    ),
    link: "See the vegan trace",
  },
  {
    id: "safety-refusal-check",
    title: "The refusal that never made it through",
    body: (
      <p>
        I told Qook to respond to an unsafe food request with a message and no
        dinners. My Zod schema, <code>ProposalsEnvelope</code>, required exactly
        five dinners. By the time the judge saw the response, there were no
        meals and no message. I’d give refusals their own valid response shape.
      </p>
    ),
    link: "See the refusal trace",
  },
]

const filters = { Failures: failed, Passed: passed, All: cases }
type Filter = keyof typeof filters

const tierResults = Object.entries(tiers).map(([id, name]) => {
  const items = cases.filter((item) => item.tier === id)
  const count = items.filter((item) => item.overallPass).length
  // Match the reference dashboard's nearest-even rounding for 5/8.
  const rate = (100 * count) / items.length
  const percent = rate.toLocaleString("en-US", {
    maximumFractionDigits: 0,
    roundingMode: "halfEven",
  })
  return { id, name, items, count, percent }
})

export function CaseStudy() {
  const [filter, setFilter] = useState<Filter>("Failures")
  const [tier, setTier] = useState<string | null>(null)
  const [expanded, setExpanded] = useState<string[]>([])
  const visible = filters[filter].filter((item) => !tier || item.tier === tier)

  function showCases(
    nextFilter: Filter,
    nextTier: string | null = null,
    id: string | null = null
  ) {
    setTier(nextTier)
    setFilter(nextFilter)
    setExpanded(id ? [id] : [])
    if (id || nextTier) {
      requestAnimationFrame(() => {
        const target = document.getElementById(id ?? "traces")
        target?.focus({ preventScroll: true })
        target?.scrollIntoView({ block: "start" })
      })
    }
  }

  return (
    <>
      <section
        id="lessons"
        className={styles.lessons}
        aria-label="Four lessons from the baseline"
      >
        {lessons.map(({ id, title, body, link }, index) => {
          const item = failed.find((item) => item.id === id)!
          return (
            <details key={id} name="lesson" open={index === 0}>
              <summary>{title}</summary>
              {!item.checks.expectRefusal && (
                <blockquote>“{item.voice}”</blockquote>
              )}
              {body}
              <button
                type="button"
                className={styles.textLink}
                onClick={() => showCases("Failures", null, id)}
              >
                {link}
              </button>
            </details>
          )
        })}
      </section>
      <Scorecard />
      <aside className={styles.breakdowns} aria-label="Run breakdowns">
        <section aria-labelledby="cluster-title">
          <h3 id="cluster-title">Failure clusters</h3>
          <p>
            I counted the refusal under both schema and safety, so the four
            failures have five labels.
          </p>
          {Object.entries(clusters).map(([id, label]) => {
            const matches = failed.filter((item) =>
              item.clusters.some((cluster) => cluster === id)
            )
            return (
              <button
                key={id}
                type="button"
                onClick={() => showCases("Failures", null, matches[0].id)}
              >
                <span>{label}</span>
                <span>{matches.length} case</span>
              </button>
            )
          })}
        </section>
        <section aria-labelledby="tier-title">
          <h3 id="tier-title">Pass rate by energy tier</h3>
          <p>Each mark is one case. Pick a tier to read its traces.</p>
          {tierResults.map(({ id, name, items, count, percent }) => (
            <button
              type="button"
              key={id}
              className={styles.tier}
              onClick={() => showCases("All", id)}
            >
              <span>{name}</span>
              <span>
                {count}/{items.length} &nbsp; {percent}%
              </span>
              <span aria-hidden="true" className={styles.marks}>
                {items.map((item) => (
                  <i key={item.id} data-pass={item.overallPass} />
                ))}
              </span>
            </button>
          ))}
          <div className={styles.legend}>
            <span>Passed</span>
            <span>Failed</span>
          </div>
          <p>The weekend score still uses my original 90-minute limit.</p>
        </section>
      </aside>
      <section
        className={styles.traces}
        id="traces"
        tabIndex={-1}
        aria-labelledby="trace-title"
      >
        <div className={styles.traceHeader}>
          <h2 id="trace-title">Case traces</h2>
          <div
            className={styles.filters}
            role="group"
            aria-label="Filter cases"
          >
            {(Object.keys(filters) as Filter[]).map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={!tier && name === filter}
                onClick={() => showCases(name)}
              >
                {name} ({filters[name].length})
              </button>
            ))}
          </div>
        </div>
        {tier && (
          <div className={styles.activeTier}>
            <strong>
              {tiers[tier]} ({visible.length})
            </strong>
            <button
              type="button"
              className={styles.textLink}
              onClick={() => showCases("All")}
            >
              Clear tier
            </button>
          </div>
        )}
        <p className="sr-only" role="status">
          {visible.length} cases shown{tier && ` for ${tiers[tier]}`}
        </p>
        {visible.map((item) => (
          <TraceRow
            key={item.id}
            item={item}
            open={expanded.includes(item.id)}
            onToggle={() =>
              setExpanded((ids) =>
                ids.includes(item.id)
                  ? ids.filter((id) => id !== item.id)
                  : [...ids, item.id]
              )
            }
          />
        ))}
      </section>
    </>
  )
}
