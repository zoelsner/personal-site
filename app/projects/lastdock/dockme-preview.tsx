"use client"

import { useState } from "react"
import history from "./dockme-history.json"
import panel from "./lastdock.module.css"
import styles from "./dockme.module.css"

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
]
const hours = [
  "12–3 am",
  "3–6 am",
  "6–9 am",
  "9 am–12 pm",
  "12–3 pm",
  "3–6 pm",
  "6–9 pm",
  "9 pm–12 am",
]
type Window = (typeof history.windows)[number]
type Counts = Window["stations"][number]
const percent = (count: number, total: number) =>
  total ? ((count / total) * 100).toFixed(1) : "—"
const stationName = (id: string) =>
  history.stations.find((station) => station.id === id)!.name
const primaryCounts = (window: Window) =>
  window.stations.find((station) => station.id === history.primaryId)!
const dateLabel = (date: string) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`))

function DockDistribution({ counts, n }: { counts: Counts; n: number }) {
  return (
    <>
      <div className={styles.distribution} aria-hidden="true">
        <span
          className={styles.zero}
          style={{ width: `${(counts.zero / (n || 1)) * 100}%` }}
        />
        <span
          className={styles.tight}
          style={{ width: `${(counts.oneTwo / (n || 1)) * 100}%` }}
        />
        <span
          className={styles.room}
          style={{ width: `${(counts.threePlus / (n || 1)) * 100}%` }}
        />
      </div>
      <div className={styles.distributionLabels}>
        <span>
          <i className={styles.zero} />0 docks <b>{percent(counts.zero, n)}%</b>
        </span>
        <span>
          <i className={styles.tight} />
          1–2 <b>{percent(counts.oneTwo, n)}%</b>
        </span>
        <span>
          <i className={styles.room} />
          3+ <b>{percent(counts.threePlus, n)}%</b>
        </span>
      </div>
    </>
  )
}

const backups = history.stations
  .filter((s) => s.id !== history.primaryId)
  .sort((a, b) => a.straightLineMeters - b.straightLineMeters)
export function DockHistory({
  when,
  setWhen,
}: {
  when: string
  setWhen: (key: string) => void
}) {
  const w = history.windows.find((entry) => entry.key === when)!
  const blocked = w.primaryUnavailable
  const dest = primaryCounts(w)
  return (
    <>
      <p>
        When I couldn’t return a bike at Allen &amp; Stanton, which nearby
        stations had room?
      </p>
      <div className={panel.pickers}>
        <label>
          Day of week
          <select
            value={w.dayIndex}
            onChange={(e) => setWhen(e.target.value + "-" + w.startHour)}
          >
            {days.map((day, i) => (
              <option key={day} value={i}>
                {day}
              </option>
            ))}
          </select>
        </label>
        <label>
          New York time
          <select
            value={w.startHour}
            onChange={(e) => setWhen(w.dayIndex + "-" + e.target.value)}
          >
            {hours.map((period, i) => (
              <option key={period} value={i * 3}>
                {period}
              </option>
            ))}
          </select>
        </label>
      </div>
      <section aria-live="polite" aria-atomic="true" className={panel.result}>
        <h3>Allen &amp; Stanton</h3>
        <p>
          Unavailable in{" "}
          <strong>
            {blocked} of {w.n} checks
          </strong>
          .{" "}
          {dest.zero === blocked ? (
            blocked > 0 && "Each time, there were no open docks."
          ) : (
            <>
              {dest.zero} had no open docks. Returns were paused in{" "}
              {blocked - dest.zero} other{" "}
              {blocked - dest.zero === 1 ? "check" : "checks"}.
            </>
          )}
        </p>
        {blocked ? (
          <>
            <h4>
              Backups with room during{" "}
              {blocked === 1 ? "that check" : "those " + blocked + " checks"}
            </h4>
            {backups.map((station) => {
              const n = w.stations.find(
                (s) => s.id === station.id
              )!.matchedOnePlus
              const name = station.name
                .replaceAll(" St ", " ")
                .replace(/ St$/, "")
              return (
                <div key={station.id} className={panel.backup}>
                  <span>{name}</span>
                  <strong>
                    {n} of {blocked}
                  </strong>
                  <meter
                    min={0}
                    max={blocked}
                    value={n}
                    aria-label={name + " availability"}
                  />
                </div>
              )
            })}
          </>
        ) : (
          <p className={panel.empty}>
            Allen &amp; Stanton accepted returns and had space at every check.
            There are no blocked returns to compare.
          </p>
        )}
      </section>
      <p className={panel.note}>
        Sep 12 to Oct 3, 2026 · NYC Citi Bike station history. Each check
        captures all three stations at the same moment. Current availability may
        differ.
      </p>
      <a
        className={panel.underlined}
        target="_blank"
        rel="noopener noreferrer"
        href="https://nyc-subway-map.vercel.app/citibike-analysis"
      >
        Open the full analysis
      </a>
      <details>
        <summary>Station details</summary>
        <StationDetails selected={w} setSelectedKey={setWhen} />
      </details>
    </>
  )
}

function StationDetails({
  selected,
  setSelectedKey,
}: {
  selected: Window
  setSelectedKey: (key: string) => void
}) {
  const [metric, setMetric] = useState<"zero" | "nearFull">("zero")
  const primary = primaryCounts(selected)
  const alternatives = selected.stations
    .filter((station) => station.id !== history.primaryId)
    .toSorted(
      (a, b) =>
        b.matchedOnePlus - a.matchedOnePlus ||
        b.matchedThreePlus - a.matchedThreePlus
    )
  const best = alternatives[0]
  const metricLabel = metric === "zero" ? "no open docks" : "0–2 open docks"
  const windowLabel = `${days[selected.dayIndex]} · ${hours[selected.startHour / 3]}`

  return (
    <figure className={styles.example} aria-labelledby="dock-example-title">
      <div>
        <h4 id="dock-example-title" className={styles.exampleTitle}>
          Plan the last block.
        </h4>
        <div className={styles.explorerGrid}>
          <div>
            <div className={styles.controls}>
              <label>
                Show on the time map
                <select
                  value={metric}
                  onChange={(event) =>
                    setMetric(event.target.value as typeof metric)
                  }
                >
                  <option value="zero">No open docks</option>
                  <option value="nearFull">Almost full: 0–2 docks</option>
                </select>
              </label>
            </div>
            <div
              className={styles.timeMap}
              role="group"
              aria-label={`${days[selected.dayIndex]} time windows, New York time`}
            >
              {history.windows
                .filter((window) => window.dayIndex === selected.dayIndex)
                .map((window) => {
                  const counts = primaryCounts(window)
                  const count =
                    counts.zero + (metric === "nearFull" ? counts.oneTwo : 0)
                  const value = (count / window.n) * 100
                  return (
                    <button
                      key={window.key}
                      type="button"
                      aria-pressed={selected.key === window.key}
                      aria-label={`${days[window.dayIndex]}, ${hours[window.startHour / 3]}, ${percent(count, window.n)}% ${metricLabel}, ${window.n} checks`}
                      className={styles.timeCell}
                      data-level={
                        window.limited
                          ? "sparse"
                          : value >= 40
                            ? "high"
                            : value >= 15
                              ? "medium"
                              : "low"
                      }
                      onClick={() => setSelectedKey(window.key)}
                    >
                      <span>{hours[window.startHour / 3]}</span>
                      <b>
                        {window.n ? `${percent(count, window.n)}%` : "No data"}
                      </b>
                    </button>
                  )
                })}
            </div>
            <p className={styles.mapNote}>
              Select a time · New York (EDT) · darker = more {metricLabel}
            </p>

            <div
              aria-live="polite"
              aria-atomic="true"
              className={styles.selectionSummary}
            >
              <h5>{windowLabel}</h5>
              <p>
                {selected.n} matched checks across {selected.dates.length} dates
              </p>
            </div>
            {selected.limited && (
              <p className={styles.caution}>
                Limited coverage. Fewer than 60 checks or three dates; do not
                rank alternatives from this window.
              </p>
            )}
            <section
              className={styles.primaryStation}
              aria-label="Destination station"
            >
              <p className={styles.stationLabel}>
                Destination · Allen St &amp; Stanton St
              </p>
              <div className={styles.metrics}>
                <div>
                  <strong>
                    {percent(primary.zero, selected.n)}
                    <span>%</span>
                  </strong>
                  <b>No open docks</b>
                  <small>
                    {primary.zero} of {selected.n} total checks
                  </small>
                </div>
                <div>
                  <strong>
                    {percent(primary.zero + primary.oneTwo, selected.n)}
                    <span>%</span>
                  </strong>
                  <b>Almost full · 0–2 docks</b>
                  <small>Includes the zero-dock checks</small>
                </div>
              </div>
              <DockDistribution counts={primary} n={selected.n} />
              <p className={styles.returnStatus}>
                Returns paused:{" "}
                <b>
                  {primary.returnsDisabled} of {selected.n} checks
                </b>
                . Separate status; may overlap the dock counts above.
              </p>
            </section>
          </div>
          <section
            className={styles.alternatives}
            aria-labelledby="dock-alternatives-title"
          >
            <h5 id="dock-alternatives-title">Where else could I dock?</h5>
            <p className={styles.matchExplanation}>
              {selected.primaryUnavailable > 0 ? (
                <>
                  During <b>{windowLabel}</b>, Allen &amp; Stanton was
                  unavailable for returns in{" "}
                  <b>
                    {selected.primaryUnavailable} of {selected.n} checks
                  </b>
                  . Unavailable means zero open docks or paused returns. The
                  backup percentages below use only those{" "}
                  {selected.primaryUnavailable} checks.
                </>
              ) : (
                <>
                  No destination checks had zero docks or paused returns in this
                  window. There are no blocked moments to compare.
                </>
              )}
            </p>
            {alternatives.map((counts) => {
              const station = history.stations.find(
                (station) => station.id === counts.id
              )!
              return (
                <article
                  className={styles.backupCard}
                  key={counts.id}
                  aria-label={station.name}
                >
                  <h6>{station.name}</h6>
                  <p className={styles.distance}>
                    {station.straightLineMeters} m straight-line from
                    destination
                  </p>
                  {selected.primaryUnavailable > 0 && (
                    <div className={styles.matchedMetrics}>
                      <p className={styles.conditionalLabel}>
                        When the destination was unavailable for returns:
                      </p>
                      <p className={styles.conditionalFinding}>
                        <strong>
                          {Math.round(
                            (counts.matchedOnePlus /
                              selected.primaryUnavailable) *
                              100
                          )}
                          %
                        </strong>
                        <span>of those checks had space here</span>
                      </p>
                      <p className={styles.countDetail}>
                        {counts.matchedOnePlus} of {selected.primaryUnavailable}{" "}
                        destination-unavailable checks: at least one open dock
                        and accepting returns.
                      </p>
                      <p className={styles.marginDetail}>
                        <b>
                          {Math.round(
                            (counts.matchedThreePlus /
                              selected.primaryUnavailable) *
                              100
                          )}
                          %
                        </b>{" "}
                        had 3+ open docks and accepted returns{" "}
                        <span>
                          ({counts.matchedThreePlus} of the same{" "}
                          {selected.primaryUnavailable} checks)
                        </span>
                        .
                      </p>
                    </div>
                  )}
                  <p className={styles.windowContext}>
                    Across all {selected.n} checks in this window:
                  </p>
                  <DockDistribution counts={counts} n={selected.n} />
                  <p className={styles.returnStatus}>
                    Returns paused: {counts.returnsDisabled} of {selected.n}{" "}
                    checks
                  </p>
                </article>
              )
            })}
            {!selected.limited && selected.primaryUnavailable > 0 && (
              <p className={styles.takeaway}>
                {best.matchedOnePlus > 0 ? (
                  <>
                    Check <b>{stationName(best.id)}</b> live first. It offered a
                    return in{" "}
                    {Math.round(
                      (best.matchedOnePlus / selected.primaryUnavailable) * 100
                    )}
                    % of checks when the destination was unavailable. It had
                    three or more docks in{" "}
                    {Math.round(
                      (best.matchedThreePlus / selected.primaryUnavailable) *
                        100
                    )}
                    % of those same checks. Check current availability before
                    riding.
                  </>
                ) : (
                  <>
                    Neither alternative offered a return during the
                    destination’s blocked checks. Widen the search and check
                    live availability.
                  </>
                )}
                {selected.allUnavailable > 0 && (
                  <>
                    {" "}
                    All three were unable to take a return in{" "}
                    <b>
                      {selected.allUnavailable} of {selected.n} total checks
                    </b>
                    . Keep a wider backup in mind.
                  </>
                )}
              </p>
            )}
          </section>
        </div>
      </div>
      <figcaption className={styles.caption}>
        <p>
          <b>September 12–October 3, 2026 · America/New_York (EDT)</b>
        </p>
        <p>
          5,035 aligned checks per station. Historical frequency, not a
          prediction for your arrival. Check current availability before riding.
        </p>
        <details>
          <summary>Coverage, dates &amp; definitions</summary>
          <p>
            First capture: Sep 12, 5:46 am. Last: Oct 3, 5:37 am. Both boundary
            days are partial. Report generated Oct 3, 2026.
          </p>
          <p>
            Selected window:{" "}
            {selected.dates
              .map(
                (date) =>
                  `${dateLabel(date.date)} (${date.n} checks; ${date.zero} with zero docks at the destination)`
              )
              .join("; ")}
            .
          </p>
          <p>
            Each weekday/hour has only about three weeks of evidence. Three-hour
            windows contain 89–90 checks; successive checks can describe the
            same full-station episode and are not independent trips. The largest
            capture gap was about eight minutes. Unrecorded changes between
            checks are unknown.
          </p>
          <p>
            Sampling was configured for five minutes; observed spacing was about
            six. Coverage is limited to these three stations and this season.
            Weather, events and rebalancing are not controlled for.
          </p>
          <p>
            0, 1–2 and 3+ are exclusive physical dock-count categories. “Almost
            full” includes 0–2. Paused returns is a separate status that can
            overlap any category. A backup offers a return only when it has at
            least one dock and accepts returns; three or more indicates
            additional room, not a guarantee.
          </p>
          <p>
            Backup percentages are rounded to whole percentages and use only the
            destination-unavailable checks, not every check in the time window.
            Exact counts are shown beside each result.
          </p>
          <p>
            The older dashboard combines 0–2 docks OR paused returns in one
            warning. This view separates them and compares stations at identical
            capture times. Distances use station coordinates; walking routes and
            extra walking time have not been verified.
          </p>
          <p>
            Light cells are lower historical frequency, not a safety rating.
            Windows below 60 matched checks or three dates are marked as limited
            coverage; this is a display guard, not statistical confidence.
          </p>
          <a href={history.endpoint} target="_blank" rel="noopener noreferrer">
            Public history source
          </a>
        </details>
      </figcaption>
    </figure>
  )
}
