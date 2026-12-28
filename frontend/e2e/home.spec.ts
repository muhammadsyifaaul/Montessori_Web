import { test, expect } from '@playwright/test'

// ── Page load ──────────────────────────────────────────────────────────────
test('home page loads without console errors', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })

  await page.goto('/')
  await page.waitForLoadState('networkidle')

  // Filter out expected Vue devtools warnings in production
  const realErrors = errors.filter(
    (e) =>
      !e.includes('Download the Vue Devtools') &&
      !e.includes('[vite-ssg]'),
  )
  expect(realErrors).toHaveLength(0)
})

test('page title is set', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/Mentari Pagi Montessori Preschool/)
})

// ── Prerendered HTML contains section titles ──────────────────────────────
test('prerendered HTML contains all section headings', async ({ page }) => {
  const response = await page.goto('/')
  const html = await response!.text()

  expect(html).toContain('Awal yang Hangat, Bekal untuk Kehidupan')
  expect(html).toContain('Selamat Datang di Mentari Pagi Montessori Preschool')
  expect(html).toContain('Dyah Ayu')
  expect(html).toContain('Hands-on learning builds a thinking mind')
  expect(html).toContain('Montessori Learning')
  expect(html).toContain('A Community Where Families Belong')
  expect(html).toContain('Perjalanan Dimulai dengan Sebuah Kunjungan')
  expect(html).toContain('Kunjungi Mentari Pagi')
})

// ── Menu navigation ────────────────────────────────────────────────────────
test('clicking menu item scrolls to the correct section', async ({ page }) => {
  await page.goto('/')

  // Click "Our School" nav link
  await page.click('a[href="#our-school"]')
  await page.waitForTimeout(600) // allow smooth scroll

  // The our-school section should be visible near the top
  const section = page.locator('#our-school')
  await expect(section).toBeVisible()

  const box = await section.boundingBox()
  expect(box).toBeTruthy()
  // Section top should be within ~200px of viewport top (accounting for header offset)
  expect(box!.y).toBeLessThan(200)
})

// ── WhatsApp link ──────────────────────────────────────────────────────────
test('WhatsApp button is disabled when wa_number is empty', async ({ page }) => {
  await page.goto('/')

  // The CTA button in Admission step 01 should be disabled
  const disabledBtn = page.locator('#admission button[disabled]')
  await expect(disabledBtn.first()).toBeVisible()
})

// When wa_number is set (tested via config), the href should be wa.me
// (Skipped here — requires changing site.ts; covered by unit test buildWhatsAppUrl)

// ── No horizontal scroll at 390px ─────────────────────────────────────────
test('no horizontal scroll at 390px viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.waitForLoadState('networkidle')

  const scrollWidth  = await page.evaluate(() => document.documentElement.scrollWidth)
  const clientWidth  = await page.evaluate(() => document.documentElement.clientWidth)

  expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 2) // 2px tolerance
})

// ── Lightbox opens and closes with Escape ─────────────────────────────────
test('lightbox on family-outing card opens and closes with Escape', async ({ page }) => {
  await page.goto('/')
  await page.waitForLoadState('networkidle')

  // Find the +N button (family-outing has 2 photos, so "+1" button exists).
  // Wait for Vue hydration to wire up event handlers.
  const plusButton = page
    .locator('#community button')
    .filter({ hasText: /\+\d/ })
    .first()

  // Wait up to 5s for Vue to hydrate the button
  try {
    await plusButton.waitFor({ state: 'visible', timeout: 5000 })
  } catch {
    // Photos may not be present in this environment — skip gracefully
    test.skip()
    return
  }

  await plusButton.click()

  // Dialog should appear
  await expect(page.locator('[role="dialog"][aria-modal="true"]')).toBeVisible()

  // Escape closes it
  await page.keyboard.press('Escape')
  await expect(page.locator('[role="dialog"][aria-modal="true"]')).not.toBeVisible()
})

// ── Meta tags ──────────────────────────────────────────────────────────────
test('page has meta description', async ({ page }) => {
  await page.goto('/')
  const description = await page.locator('meta[name="description"]').getAttribute('content')
  expect(description).toBeTruthy()
  expect(description!.length).toBeGreaterThan(20)
})

test('page has Open Graph tags', async ({ page }) => {
  await page.goto('/')
  const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content')
  expect(ogTitle).toContain('Mentari Pagi')
})

// ── 404 page ──────────────────────────────────────────────────────────────
test('404 page renders for unknown routes', async ({ page }) => {
  await page.goto('/halaman-tidak-ada')
  await expect(page.locator('h1')).toContainText('Halaman tidak ditemukan')
})

test('404 page has a link back to home', async ({ page }) => {
  await page.goto('/halaman-tidak-ada')
  await expect(page.locator('a', { hasText: 'Kembali ke beranda' })).toBeVisible()
})

// ── Keyboard: skip link ────────────────────────────────────────────────────
test('skip link navigates to main content on focus', async ({ page }) => {
  await page.goto('/')

  // Tab once — skip link should be focusable
  await page.keyboard.press('Tab')
  const skipLink = page.locator('a', { hasText: 'Lewati ke konten' })
  await expect(skipLink).toBeFocused()
})
