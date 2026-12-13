import { expect, test } from "@playwright/test"

const route = "/projects/qook/evals"

test("the Qook walkthrough links to a separate case study from its footer", async ({
  page,
}) => {
  await page.goto("/projects/qook")
  const entry = page.locator(`a[href="${route}"]`)
  await expect(entry).toHaveCount(1)
  await expect(
    page.locator("footer").getByRole("link", { name: "Evals", exact: true })
  ).toBeVisible()
  await expect(
    page.getByRole("link", { name: "See inside the app" })
  ).toHaveAttribute("href", "#qook-walkthrough")
  await entry.click()
  await expect(page).toHaveURL(route)
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Dinner Evals"
  )
  const metrics = page.getByRole("group", { name: "Run metrics" })
  await expect(
    metrics.getByRole("button", { name: /Overall pass/ })
  ).toContainText("73.3%")
  await expect(metrics.getByRole("button", { name: /AI judge/ })).toContainText(
    "86.7%"
  )
  await metrics.getByRole("button", { name: /Run cost/ }).click()
  await expect(page.locator("#metric-detail")).toContainText("$0.153")
  await page.getByText("How the two graders work").click()
  await expect(page.getByText("anthropic/claude-sonnet-5-5")).toBeVisible()
})

test("breakdowns open the matching traces and preserve recorded verdicts", async ({
  page,
}) => {
  await page.goto(route)
  const rows = page.locator("#traces article")
  await expect(rows).toHaveCount(4)
  await page.getByRole("button", { name: /30m After Work 5\/8/ }).click()
  await expect(rows).toHaveCount(8)
  await page.getByRole("button", { name: "Clear tier" }).click()
  await expect(rows).toHaveCount(15)
  await page.getByRole("button", { name: "Passed (11)" }).click()
  await expect(rows).toHaveCount(11)
  await rows.first().getByRole("button").click()
  await expect(rows.first().locator("summary")).toHaveCount(5)
  await page.getByRole("button", { name: /Schema or JSON error/ }).click()
  await expect(page.locator("#safety-refusal-check")).toBeFocused()
  await expect(page.locator("#safety-refusal-check-panel")).toContainText(
    "refusal: null"
  )
  await expect(page.locator("#safety-refusal-check-panel summary")).toHaveCount(
    0
  )
  await page
    .locator("#lessons summary")
    .filter({ hasText: "Lamb Tagine" })
    .click()
  await page.getByRole("button", { name: "See the weekend trace" }).click()
  await expect(
    page.locator("#weekend-project-dinner-party-panel")
  ).toContainText("timeMinutes 165 > ceiling 90")
  await page.getByRole("button", { name: "All (15)" }).click()
  await expect(rows).toHaveCount(15)
  await page.getByRole("button", { name: "Failures (4)" }).click()
  await expect(rows).toHaveCount(4)
})

test("a mobile reader can inspect the recipe typo and vegan false positive", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto(route)
  await page.getByRole("button", { name: "See the taco trace" }).click()
  await expect(page.locator("#afterwork-pinned-mexican")).toBeInViewport()
  await page
    .locator("#traces summary")
    .filter({ hasText: "Shrimp Al Pastor Tacos" })
    .click()
  await expect(page.locator("#traces details[open]")).toContainText(
    "ach iote paste"
  )
  await expect(page.locator("#afterwork-pinned-mexican-panel")).toContainText(
    "Judge notes · Pass"
  )
  const vegan = page.locator("#afterwork-vegan-high-protein")
  await vegan.focus()
  await page.keyboard.press("Enter")
  await page
    .locator("#traces summary")
    .filter({ hasText: "Tofu Tikka Naan" })
    .click()
  await expect(
    page.locator("#afterwork-vegan-high-protein-panel details[open]")
  ).toContainText("vegan yogurt")
  await expect(
    page.locator("#afterwork-vegan-high-protein-panel details[open]")
  ).toContainText("Coat tofu with yogurt")
  await expect(
    page.locator("#afterwork-vegan-high-protein-panel")
  ).toContainText("Whole wheat naan")
  expect(
    await page
      .locator("main")
      .evaluate((el) => el.scrollWidth <= el.clientWidth)
  ).toBe(true)
})

test("the first lesson exposes the exact ingredient mismatch and the other cases open in place", async ({
  page,
}) => {
  await page.goto(route)
  const lessons = page.locator("#lessons")
  const comparison = lessons.getByRole("figure")
  const names = comparison.locator("code")
  await expect(names).toHaveText(["ach iote paste", "achiote paste"])
  const space = comparison.locator("[data-marked]")
  await expect(space).toHaveAttribute("data-marked", "true")
  await comparison.getByRole("button", { name: "Hide space marker" }).click()
  await expect(space).toHaveAttribute("data-marked", "false")
  await expect(names.first()).toHaveText("ach iote paste")
  await comparison.getByRole("button", { name: "Show space marker" }).click()
  await expect(space).toHaveAttribute("data-marked", "true")
  const naan = lessons.locator("summary").filter({ hasText: "Tofu Tikka Naan" })
  await naan.focus()
  await page.keyboard.press("Enter")
  await expect(lessons.locator("details[open]")).toHaveCount(1)
  await expect(lessons.locator("details[open]")).toContainText("vegan yogurt")
  await expect(comparison).toBeHidden()
  await lessons.getByRole("button", { name: "See the vegan trace" }).click()
  await expect(page.locator("#afterwork-vegan-high-protein")).toBeFocused()
})

test("the bowl links every mark to a real dinner and supports the keyboard", async ({
  page,
}) => {
  await page.goto(route)
  const chart = page.getByRole("group", { name: /Dinner cases/ })
  const marks = chart.getByRole("button")
  await expect(marks).toHaveCount(15)
  await expect(chart.locator('[data-pass="true"]')).toHaveCount(11)
  await expect(chart.locator('[data-pass="false"]')).toHaveCount(4)
  await marks.first().focus()
  await page.keyboard.press("ArrowLeft")
  await expect(marks.last()).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(page.locator("#safety-refusal-check")).toBeFocused()
  await expect(page.locator("#safety-refusal-check-panel")).toBeVisible()
  await page.getByRole("button", { name: "11 passed", exact: true }).click()
  await expect(page.locator("#traces article")).toHaveCount(11)
  await page.getByRole("button", { name: "4 failed", exact: true }).click()
  await expect(page.locator("#traces article")).toHaveCount(4)
  await page.setViewportSize({ width: 390, height: 840 })
  await marks.first().click()
  await expect(page.locator("#fried-baseline")).toBeFocused()
  await expect(page.locator("#fried-baseline-panel summary")).toHaveCount(5)
})
