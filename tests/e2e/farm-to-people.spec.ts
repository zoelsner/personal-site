import { test, expect } from "@playwright/test"
for (const width of [320, 390, 1280]) {
  test(`Farm to People sample dinners and demo at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 844 })
    if (width === 320) await page.emulateMedia({ reducedMotion: "reduce" })
    await page.goto("/projects/ftp")
    const dinner = page.getByRole("region", { name: "Three example dinners" })
    await expect(
      dinner.getByRole("heading", { name: "Mushroom toast with a jammy egg" })
    ).toBeVisible()
    const art = await page
      .locator("svg defs image")
      .evaluateAll((images) =>
        images.map((image) => image.getAttribute("href"))
      )
    expect(art.length).toBeGreaterThanOrEqual(3)
    for (const src of art) {
      const response = await page.request.get(src!)
      expect(response.ok()).toBeTruthy()
      expect(response.headers()["content-type"]).toMatch(/^image\//)
    }
    const next = dinner.getByRole("button", { name: "Next dinner" })
    await next.click()
    await expect(
      dinner.getByRole("heading", {
        name: "Seared sea bass with pomelo & kale",
      })
    ).toBeVisible()
    await next.press("ArrowRight")
    await expect(
      dinner.getByRole("heading", { name: "Seared pork chops with apple slaw" })
    ).toBeVisible()
    await dinner
      .getByRole("button", { name: "Mushroom toast with a jammy egg" })
      .click()
    await expect(
      dinner.getByRole("button", { name: "Mushroom toast with a jammy egg" })
    ).toHaveAttribute("aria-pressed", "true")
    const about = dinner.getByRole("button", { name: "How it works" })
    await about.click()
    await expect(dinner.getByText("Before the order closes")).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(about).toHaveAttribute("aria-expanded", "false")
    const video = page.getByRole("button", {
      name: "Watch the Farm to People demo",
    })
    await video.click()
    await expect(page.getByRole("dialog")).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(video).toBeFocused()
    await expect(
      page.getByRole("link", { name: "Open the app" })
    ).toHaveAttribute("href", "https://farmtopeople-staging.up.railway.app")
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBeLessThanOrEqual(width)
  })
}
