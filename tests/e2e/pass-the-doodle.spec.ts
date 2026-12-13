import { expect, test } from "@playwright/test"

for (const width of [390, 1280]) {
  test(`Pass the Doodle reveals a round at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 })
    if (width === 390) await page.emulateMedia({ reducedMotion: "reduce" })
    await page.goto("/projects/telestrations")
    const round = page.getByRole("region", {
      name: "Pass the Doodle example round",
    })
    await expect(round.getByText("A turtle on a unicycle.")).toBeVisible()
    await round
      .getByRole("button", { name: "See the drawing", exact: true })
      .click()
    await expect(round.getByText("What would you guess?")).toBeVisible()
    await page.keyboard.press("ArrowRight")
    await expect(round.getByText("A tiny knight riding a clock.")).toBeVisible()
    await expect(
      round.getByRole("button", { name: "Guess", exact: true })
    ).toHaveAttribute("aria-pressed", "true")
    await round
      .getByRole("button", { name: "Play it again", exact: true })
      .click()
    await expect(round.getByText("A turtle on a unicycle.")).toBeVisible()
    await expect(
      page.getByRole("link", { name: "Play Pass the Doodle" })
    ).toHaveAttribute("href", "https://passthedoodle.com")
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBeLessThanOrEqual(width)
  })
}
