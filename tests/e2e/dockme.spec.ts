import { expect, test, type Page } from "@playwright/test"

const dashboardURL = "https://nyc-subway-map.vercel.app/citibike-analysis"

async function openDetails(page: Page) {
  await page.getByRole("button", { name: "Explore dock history" }).click()
  await page.getByText("Station details", { exact: true }).click()
}

for (const width of [320, 390, 1280]) {
  test(`LastDock explains the evidence and opens the dashboard at ${width}px`, async ({
    page,
    context,
  }) => {
    await page.setViewportSize({ width, height: 844 })
    await page.goto("/projects/lastdock")
    await expect(
      page.getByRole("heading", { name: "LastDock", level: 1 })
    ).toBeVisible()
    await expect(
      page.getByRole("heading", {
        name: /Where do you go when.*the last dock is taken/,
      })
    ).toBeVisible()
    const nav = page.getByRole("navigation", { name: "Primary" })
    await expect(nav.getByRole("link")).toHaveText(["Projects", "About"])
    await expect(nav.getByRole("link", { name: "About" })).toHaveAttribute(
      "href",
      "/about"
    )
    await expect(nav.getByRole("button")).toHaveCount(0)
    const art = page.getByRole("img", { name: /Watercolor/ })
    await expect
      .poll(() => art.evaluate((el) => (el as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0)
    const example = page.getByRole("region", { name: "Historical example" })
    await expect(example).toContainText("No open docks in 53 of 90 checks")
    await expect(example).toContainText("Had room in 37 of those 53 checks")
    // Only the launch film is on the page up front, and it loads nothing until played.
    await expect(page.locator('video:not([preload="none"])')).toHaveCount(0)
    await openDetails(page)
    const dialog = page.getByRole("dialog", { name: "Dock history" })
    await expect(dialog).toBeVisible()
    const action = dialog.getByRole("link", { name: "Open the full analysis" })
    await expect(action).toHaveAttribute("href", dashboardURL)
    await expect(action).toHaveAttribute("rel", "noopener noreferrer")
    expect(
      await dialog.evaluate((el) => el.scrollWidth - el.clientWidth)
    ).toBeLessThanOrEqual(1)
    await expect(
      page
        .getByRole("figure", { name: "Plan the last block." })
        .locator("figcaption")
    ).toContainText("September 12–October 3, 2026")
    await expect(
      page
        .getByRole("figure", { name: "Plan the last block." })
        .locator("figcaption")
    ).toContainText("Historical frequency, not a prediction for your arrival")
    await expect(
      page.getByRole("region", { name: "Destination station" })
    ).toContainText("58.9%")
    await expect(
      page.getByRole("region", { name: "Destination station" })
    ).toContainText("96.7%")
    await expect(
      page.getByRole("region", { name: "Destination station" })
    ).toContainText("Returns paused: 3 of 90 checks")
    await expect(
      page.getByRole("article", { name: "Allen St & Rivington St" })
    ).toContainText("37 of 53 destination-unavailable checks")
    await expect(
      page.getByRole("article", { name: "Allen St & Rivington St" })
    ).toContainText("70%")
    await expect(
      page.getByRole("article", { name: "Allen St & Rivington St" })
    ).toContainText("of those checks had space here")
    await expect(
      page.getByRole("region", { name: "Where else could I dock?" })
    ).toContainText("53 of 90 checks")
    await expect(
      page.getByRole("region", { name: "Where else could I dock?" })
    ).toContainText("Unavailable means zero open docks or paused returns")
    await expect(
      page.getByRole("figure", { name: "Plan the last block." })
    ).not.toContainText(/\d+ \/ \d+/)
    await expect(
      page.getByRole("article", { name: "Allen St & Rivington St" })
    ).toContainText("219 m straight-line")
    await expect(page.getByText(/All three were unable/)).toContainText(
      "13 of 90"
    )
    await context.route(dashboardURL, (route) =>
      route.fulfill({
        contentType: "text/html",
        body: "<title>Dashboard destination</title>",
      })
    )
    const popupPromise = page.waitForEvent("popup")
    await action.click()
    const popup = await popupPromise
    await expect(popup).toHaveURL(dashboardURL)
    await expect(page).toHaveURL(/\/projects\/lastdock$/)
    await popup.close()
    await page.keyboard.press("Escape")
    await expect(dialog).not.toBeVisible()
    await expect(
      page.getByRole("button", { name: "Explore dock history" })
    ).toBeFocused()

    await page.getByRole("button", { name: "Watch demo" }).click()
    const nativeDemo = page.getByRole("dialog", { name: "Inside the app" })
    await expect(nativeDemo).toContainText("simulated trip data")
    await expect(nativeDemo).toContainText("confirm arrival manually")
    const video = nativeDemo.locator("video")
    await expect(video).toHaveAttribute("controls", "")
    await expect(video).toHaveAttribute("playsinline", "")
    await expect(video).not.toHaveAttribute("loop")
    await expect
      .poll(() => video.evaluate((el) => (el as HTMLVideoElement).currentTime))
      .toBeGreaterThan(0.1)
    for (const name of ["Ride", "Finish"]) {
      await nativeDemo.getByRole("button", { name, exact: true }).click()
      await expect(nativeDemo.locator("video")).toHaveCount(0)
      await expect
        .poll(() =>
          nativeDemo
            .getByRole("img")
            .evaluate((node) => (node as HTMLImageElement).naturalWidth)
        )
        .toBeGreaterThan(0)
    }
    await expect(
      nativeDemo.getByRole("link", { name: /Open full-size screenshot/ })
    ).toHaveAttribute("href", "/projects/dockme/native/summary.png")
    await nativeDemo.getByRole("button", { name: "Close" }).click()
    await expect(nativeDemo).not.toBeVisible()
    await expect(page.getByRole("button", { name: "Watch demo" })).toBeFocused()
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth
      )
    ).toBeLessThanOrEqual(1)
  })
}

test("time windows update matched alternatives and expose the coverage behind a strong-looking result", async ({
  page,
}) => {
  await page.goto("/projects/lastdock")
  await openDetails(page)
  await page.getByLabel("Day of week").selectOption("5")
  await expect(
    page.getByRole("heading", { name: "Saturday · 6–9 pm" })
  ).toBeVisible()
  await expect(
    page.getByRole("article", { name: "Allen St & Rivington St" })
  ).toContainText("43 of 43 destination-unavailable checks")
  await expect(
    page.getByRole("article", { name: "Allen St & Rivington St" })
  ).toContainText("7 of the same 43 checks")
  await expect(
    page.getByRole("region", { name: "Destination station" })
  ).toContainText("48.3%")
  await expect(page.getByText("89 matched checks across 3 dates")).toBeVisible()
  await page.getByLabel("Show on the time map").selectOption("nearFull")
  await expect(
    page.getByRole("button", {
      name: "Saturday, 6–9 pm, 88.8% 0–2 open docks, 89 checks",
    })
  ).toHaveAttribute("aria-pressed", "true")
  await page.getByText("Coverage, dates & definitions", { exact: true }).click()
  await expect(
    page
      .getByRole("figure", { name: "Plan the last block." })
      .locator("figcaption")
  ).toContainText("Sep 26 (29 checks; 13 with zero docks")
  await expect(
    page
      .getByRole("figure", { name: "Plan the last block." })
      .locator("figcaption")
  ).toContainText("not independent trips")
  await expect(
    page
      .getByRole("figure", { name: "Plan the last block." })
      .locator("figcaption")
  ).toContainText(
    "walking routes and extra walking time have not been verified"
  )
  await page.getByRole("button", { name: /^Saturday, 6–9 am,/ }).click()
  await expect(
    page.getByRole("heading", { name: "Saturday · 6–9 am" })
  ).toBeVisible()
  await expect(
    page.getByRole("button", { name: /^Saturday, 6–9 am,/ })
  ).toHaveAttribute("aria-pressed", "true")
})

test("the backup denominator includes paused returns even when docks are open", async ({
  page,
}) => {
  await page.goto("/projects/lastdock")
  await openDetails(page)
  await page.getByLabel("Day of week").selectOption("2")
  await expect(
    page.getByRole("heading", { name: "Wednesday · 6–9 pm" })
  ).toBeVisible()
  await expect(
    page.getByRole("region", { name: "Destination station" })
  ).toContainText("39 of 90 total checks")
  await expect(
    page.getByRole("region", { name: "Where else could I dock?" })
  ).toContainText("41 of 90 checks")
  await expect(
    page.getByRole("article", { name: "Allen St & Rivington St" })
  ).toContainText("33 of 41 destination-unavailable checks")
  await expect(
    page.getByRole("article", { name: "Allen St & Rivington St" })
  ).toContainText("80%")
})

test("all 56 windows have valid categories, matched denominators and visible coverage", async ({
  page,
}) => {
  await page.goto("/projects/lastdock")
  await openDetails(page)
  for (let day = 0; day < 7; day++) {
    await page.getByLabel("Day of week").selectOption(String(day))
    const windows = page
      .getByRole("group", { name: /time windows, New York time/ })
      .getByRole("button")
    for (let hour = 0; hour < 8; hour++) {
      await windows.nth(hour).click()
      await expect(windows.nth(hour)).toHaveAttribute("aria-pressed", "true")
      await expect(page.getByText(/matched checks across/)).toContainText(
        /8[9]|90/
      )
      await expect(
        page.getByRole("figure", { name: "Plan the last block." })
      ).not.toContainText("NaN")
      await expect(
        page.getByRole("figure", { name: "Plan the last block." })
      ).not.toContainText("undefined")
    }
  }
})

test("LastDock retains visible keyboard controls and respects reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/projects/lastdock")
  const action = page.getByRole("button", { name: "Explore dock history" })
  await action.focus()
  await expect(action).toBeFocused()
  await expect(action).toHaveCSS("outline-style", "solid")
  await expect(action).toHaveCSS("transition-duration", "0s")
  await action.hover()
  await expect(action).toHaveCSS("transform", "none")
  await openDetails(page)
  const morning = page.getByRole("button", { name: /^Friday, 6–9 am,/ })
  await morning.focus()
  await expect(morning).toHaveCSS("outline-style", "solid")
  await page.keyboard.press("Enter")
  await expect(
    page.getByRole("heading", { name: "Friday · 6–9 am" })
  ).toBeVisible()
})

test("reduced motion leaves the recording paused until keyboard playback", async ({
  page,
}) => {
  await page.goto("/projects/lastdock")
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.getByRole("button", { name: "Watch demo" }).click()
  const video = page
    .getByRole("dialog", { name: "Inside the app" })
    .locator("video")
  await video.scrollIntoViewIfNeeded()
  await expect
    .poll(() => video.evaluate((node) => (node as HTMLVideoElement).readyState))
    .toBeGreaterThanOrEqual(1)
  const metadata = await video.evaluate((node) => {
    const v = node as HTMLVideoElement
    return {
      duration: v.duration,
      width: v.videoWidth,
      height: v.videoHeight,
      paused: v.paused,
      currentTime: v.currentTime,
    }
  })
  expect(metadata.duration).toBeGreaterThan(28)
  expect(metadata.duration).toBeLessThan(31)
  expect(metadata.width).toBe(444)
  expect(metadata.height).toBe(960)
  expect(metadata.paused).toBe(true)
  expect(metadata.currentTime).toBe(0)
  expect(
    await video.evaluate((node) => (node as HTMLVideoElement).paused)
  ).toBe(true)
  await video.focus()
  await expect(video).toHaveCSS("outline-style", "solid")
  await page.keyboard.press("Space")
  await expect
    .poll(() =>
      video.evaluate((node) => (node as HTMLVideoElement).currentTime)
    )
    .toBeGreaterThan(0.1)
  await page.keyboard.press("Space")
  await expect
    .poll(() => video.evaluate((node) => (node as HTMLVideoElement).paused))
    .toBe(true)
})

test("the simple picker and detailed time map share a selection", async ({
  page,
}) => {
  await page.goto("/projects/lastdock")
  const open = page.getByRole("button", { name: "Explore dock history" })
  await open.click()
  const day = page.getByLabel("Day of week")
  const period = page.getByRole("combobox", { name: "New York time" })
  const rivington = page.getByRole("meter", {
    name: "Allen & Rivington availability",
  })
  await expect(rivington).toHaveAttribute("max", "53")
  await expect(rivington).toHaveAttribute("value", "37")
  await day.selectOption("2")
  await expect(rivington).toHaveAttribute("max", "41")
  await expect(rivington).toHaveAttribute("value", "33")
  await period.selectOption("3")
  await expect(page.getByText(/space at every check/)).toBeVisible()
  await expect(page.getByRole("meter")).toHaveCount(0)
  await page.getByText("Station details", { exact: true }).click()
  await page.getByRole("button", { name: /^Wednesday, 6–9 pm,/ }).click()
  await expect(period).toHaveValue("18")
  await page.keyboard.press("Escape")
  await open.click()
  await expect(day).toHaveValue("2")
  await expect(period).toHaveValue("18")
})

test("LastDock shows the launch film without preloading it", async ({
  page,
}) => {
  await page.goto("/projects/lastdock")
  const section = page.getByRole("region", {
    name: "The dock fills up mid-ride.",
  })
  const video = section.locator("video")
  await video.scrollIntoViewIfNeeded()
  await expect(video).toBeVisible()
  await expect(video).toHaveAttribute("preload", "none")
  await expect(video).toHaveAttribute(
    "poster",
    "/projects/lastdock/film/launch-film-poster.jpg"
  )
  const src = await video.getAttribute("src")
  const res = await page.request.get(src!)
  expect(res.status()).toBe(200)
  expect(res.headers()["content-type"]).toContain("video/mp4")
})
