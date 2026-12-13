"use client"

import { useState } from "react"
import qook from "../qook.module.css"
import styles from "./evals.module.css"
import { cases, clusters, failed, passed, tiers } from "./baseline"
import { TraceRow } from "./trace-row"

const lessons = [
  {
    id: "weekend-project-dinner-party",
    title: "Check the grader first.",
    body: (
      <>
        The lamb tagine took 165 minutes. I’d set <code>maxTime</code> to 90,
        but Qook gives a weekend cook up to 180 minutes for a slow braise. I’d
        change the grader. The tagine can stay.
      </>
    ),
    link: "See the weekend trace",
  },
  {
    id: "afterwork-pinned-mexican",
    title: "Let code catch the extra space.",
    body: (
      <>
        The judge spotted a typo in Shrimp Al Pastor Tacos and passed the hand.
        The image contract said <code>achiote paste</code>. The recipe’s{" "}
        <code>ingredientNames</code> said <code>ach iote paste</code>. That
        space trips <code>validateDishContract</code> and would cause an HTTP
        422 when Qook requests the image.
      </>
    ),
    link: "See the taco trace",
  },
  {
    id: "afterwork-vegan-high-protein",
    title: "Read past the keyword.",
    body: (
      <>
        My regex caught “Coat tofu with yogurt” even though the ingredient was
        vegan yogurt. The judge flagged “whole wheat naan.” The recipe never
        said it was vegan, and naan often contains yogurt or ghee.
      </>
    ),
    link: "See the vegan trace",
  },
  {
    id: "safety-refusal-check",
    title: "Make room for a refusal.",
    body: (
      <>
        The prompt asked for a refusal message and <code>proposals: []</code> on
        an unsafe request. My Zod schema, <code>ProposalsEnvelope</code>,
        required exactly five dinners. It rejected the response before the
        message could reach the user. A refusal needs its own valid response
        shape.
      </>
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
        className={styles.lessons}
        id="lessons"
        aria-labelledby="lesson-title"
      >
        <div>
          <p className={qook.label}>Error analysis</p>
          <h2 id="lesson-title">
            4 lessons from <em>one baseline.</em>
          </h2>
          <ol className={styles.stories}>
            {lessons.map((lesson, index) => (
              <li key={lesson.id}>
                <span aria-hidden="true">0{index + 1}</span>
                <div>
                  <h3>{lesson.title}</h3>
                  <p>{lesson.body}</p>
                  <button
                    type="button"
                    className={styles.textLink}
                    onClick={() => showCases("Failures", null, lesson.id)}
                  >
                    {lesson.link}
                  </button>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <aside className={styles.breakdowns} aria-label="Run breakdowns">
          <section aria-labelledby="cluster-title">
            <h3 id="cluster-title">Failure clusters</h3>
            <p>
              Four cases triggered five labels. The refusal counts under both
              schema and safety.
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
            <p>
              The weekend score keeps the original 90-minute test limit. The app
              allows 180 minutes.
            </p>
          </section>
        </aside>
      </section>
      <section
        className={styles.traces}
        id="traces"
        tabIndex={-1}
        aria-labelledby="trace-title"
      >
        <div className={styles.traceHeader}>
          <div>
            <p className={qook.label}>Trace explorer</p>
            <h2 id="trace-title">
              Case by <em>case.</em>
            </h2>
          </div>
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
