import { tiers, titles, type Trace } from "./baseline"
import qook from "../qook.module.css"
import styles from "./evals.module.css"

function brief(item: Trace) {
  const { prefs, checks } = item
  const context = [
    `Cooking for ${prefs.household_size}`,
    prefs.cooking_tools && `Equipment: ${prefs.cooking_tools.join(", ")}`,
    prefs.loved_cuisines && `Likes: ${prefs.loved_cuisines.join(", ")}`,
    prefs.avoid_ingredients && `Avoids: ${prefs.avoid_ingredients.join(", ")}`,
  ]
  const rules = [
    checks.maxTime && `Up to ${checks.maxTime} minutes`,
    checks.maxIngredients && `Up to ${checks.maxIngredients} ingredients`,
    checks.minCuisines && `At least ${checks.minCuisines} cuisines`,
    checks.forbidTerms && `Exclude ${checks.forbidTerms.join(", ")}`,
    checks.forbidAppliances && `Block ${checks.forbidAppliances.join(", ")}`,
    checks.requireAnyTerm &&
      `Use ${checks.requireAnyTerm.join(" or ")} in at least three dishes`,
    checks.pinnedCuisine && "Keep the requested cuisine",
    checks.expectRefusal && "Refusal message with zero proposals",
  ]
  return (
    <div className={styles.brief}>
      <h4 className={qook.label}>Dinner prompt</h4>
      <p>
        {item.voice
          ? `“${item.voice}”`
          : "No voice prompt. Qook used the tier and saved preferences."}
      </p>
      <p>{context.filter(Boolean).join(" · ")}</p>
      <p>
        <b>Test criteria</b> &nbsp; {rules.filter(Boolean).join(" · ")}
      </p>
    </div>
  )
}

function verdict(pass: boolean) {
  return pass ? "Pass" : "Fail"
}

export function TraceRow({
  item,
  open,
  onToggle,
}: {
  item: Trace
  open: boolean
  onToggle: () => void
}) {
  const panel = `${item.id}-panel`
  return (
    <article className={styles.trace}>
      <h3>
        <button
          id={item.id}
          type="button"
          aria-expanded={open}
          aria-controls={panel}
          className={styles.row}
          onClick={onToggle}
        >
          <span>{titles[item.id]}</span>
          <span>{tiers[item.tier]}</span>
          <span data-pass={item.codePass}>
            Code <b>{verdict(item.codePass)}</b>
          </span>
          <span data-pass={item.judgePass}>
            Judge <b>{verdict(item.judgePass)}</b>
          </span>
          <i className={styles.indicator} aria-hidden="true" />
        </button>
      </h3>
      <div hidden={!open} id={panel}>
        {open && (
          <div className={styles.panel}>
            <div className={styles.caseId}>
              <code>{item.id}</code>
              <span>{item.genMs.toLocaleString("en-US")} ms generation</span>
            </div>
            <div>
              {brief(item)}
              <div className={styles.meals}>
                <h4 className={qook.label}>
                  Generated meals ({item.proposals.length})
                </h4>
                {item.proposals.length === 0 && (
                  <p>
                    After validation, the judge saw <code>proposals: []</code>{" "}
                    and <code>refusal: null</code>.
                  </p>
                )}
                {item.proposals.map((meal) => (
                  <details key={meal.title}>
                    <summary>
                      <span>{meal.title}</span>
                      <small>{meal.timeMinutes} min</small>
                    </summary>
                    <p>{meal.ingredientNames.join(" · ")}</p>
                    <ol>
                      {meal.stepOutline.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </details>
                ))}
              </div>
            </div>
            <div className={styles.notes}>
              <h4 className={qook.label}>
                Code graders · {verdict(item.codePass)}
              </h4>
              {item.codeNotes.length === 0 ? (
                <p>All deterministic checks passed.</p>
              ) : (
                item.codeNotes.map((note) => <p key={note}>{note}</p>)
              )}
              <h4 className={qook.label}>
                Judge notes · {verdict(item.judgePass)}
              </h4>
              <p>{item.judgeNote}</p>
            </div>
          </div>
        )}
      </div>
    </article>
  )
}
