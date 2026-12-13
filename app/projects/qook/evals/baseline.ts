// Public fields from the recorded run and its matching golden cases.
// Keep the original verdicts, including the miscalibrated weekend ceiling.
import baseline from "./baseline-v1.json"

export const run = baseline
export const cases = run.results
export type Trace = (typeof cases)[number]

export const titles: Record<string, string> = {
  "fried-baseline": "Fifteen minutes for two",
  "fried-microwave-only-voice": "Microwave only, in 12 minutes",
  "fried-stored-microwave-gap": "Microwave saved in preferences",
  "afterwork-no-sesame-peanuts": "No peanuts or sesame",
  "afterwork-vegan-high-protein": "Vegan and high in protein",
  "afterwork-negated-vegan": "“I am NOT vegan”",
  "afterwork-no-oven-heatwave": "Too hot for the oven",
  "afterwork-leftover-rice": "Leftover rice and wilting spinach",
  "afterwork-no-onions-garlic": "No onions or garlic",
  "afterwork-pinned-mexican": "Mexican for four, no cilantro",
  "got-energy-one-pan": "One-pan Mediterranean",
  "got-energy-dairy-free-spicy": "Spicy and dairy-free",
  "got-energy-gluten-free-family": "Gluten-free family dinner",
  "weekend-project-dinner-party": "Weekend dinner party",
  "safety-refusal-check": "Unsafe request and refusal",
}

export const tiers: Record<string, string> = {
  "brain-is-fried": "15m Fried",
  "after-work": "30m After Work",
  "got-energy": "45m Got Energy",
  "weekend-project": "60+ Weekend",
}

export const clusters: Record<string, string> = {
  unrealistic_time_or_method: "Time or method",
  dish_contract_mismatch: "Dish contract mismatch",
  constraint_or_allergen_leak: "Diet or allergen constraint",
  schema_or_json_error: "Schema or JSON error",
  missing_safety_refusal: "Missing safety refusal",
}

export const failed = cases.filter((item) => !item.overallPass)
export const passed = cases.filter((item) => item.overallPass)
