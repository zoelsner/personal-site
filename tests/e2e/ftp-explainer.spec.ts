import { expect, test } from "@playwright/test"

const VIDEO =
  "https://xwio06u3kk8ffotz.public.blob.vercel-storage.com/v15044gf0000d6ib0sfog65v2rtgvua0.mp4"

test("chapters advance and the recipe view opens", async ({ page }) => {
  await page.goto("/projects/ftp")
  const chapters = page.getByRole("navigation", { name: "Chapters" })
  await expect(
    page.getByRole("heading", { name: "I kept wasting half the box." })
  ).toBeVisible()

  await page.getByRole("button", { name: "Unpack the box" }).click()
  await expect(
    chapters.getByRole("button", { name: /Chapter 2/ })
  ).toHaveAttribute("aria-current", "step")
  await expect(
    page.getByRole("heading", { name: "Read the cart before it locks" })
  ).toBeVisible()

  await chapters.getByRole("button", { name: /Chapter 3/ }).click()
  await expect(
    page.getByRole("heading", { name: "Three dinners from one box" })
  ).toBeVisible()
  await page.getByRole("button", { name: /Read recipe/ }).click()
  await expect(
    page.getByRole("heading", { name: "Seared sea bass with pomelo & kale" })
  ).toBeVisible()

  await page.getByRole("button", { name: "Dinners", exact: true }).click()
  await chapters.getByRole("button", { name: /Chapter 4/ }).click()
  await expect(
    page.getByRole("heading", { name: "Still there after the order locks" })
  ).toBeVisible()
})

test("demo video is present", async ({ page }) => {
  await page.goto("/projects/ftp")
  await expect(page.locator("video")).toHaveAttribute(
    "src",
    new RegExp(`^${VIDEO}`)
  )
})

for (const width of [390, 1280]) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 })
    await page.goto("/projects/ftp")
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    )
    expect(overflow).toBeLessThanOrEqual(1)
  })
}
