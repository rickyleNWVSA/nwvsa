import { expect, test } from './fixtures.js'

test('a team book opens, turns its pages and closes', async ({ page }) => {
  await page.goto('/teams')
  const book = page.locator('.tc-slot.is-center')
  const next = book.getByRole('button', { name: 'Next page' })
  await expect(next).toBeHidden()

  await book.locator('.front-cover label').click()
  await expect(next).toBeVisible()
  await expect(book.locator('.page-counter')).toHaveText(/^1 \//)

  await next.click()
  await expect(book.locator('.page-counter')).toHaveText(/^2/)

  await book.getByRole('button', { name: 'Close book' }).click()
  await expect(next).toBeHidden()
})

test('role details open, and close with Escape', async ({ page }) => {
  await page.goto('/opportunities')
  await expect(page.locator('.role-group').first()).toBeVisible()
  test.skip(
    (await page.locator('.role-group:not(:has(.role-group-empty))').count()) ===
      0,
    'no positions are open right now',
  )

  const card = page.locator('.role-card').first()
  const title = await card.getByRole('heading').innerText()

  await card.click()
  await expect(page.getByRole('dialog', { name: title })).toBeVisible()

  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
})

test('a new page starts at the top', async ({ page }) => {
  await page.goto('/constitution')
  await page.locator('footer').scrollIntoViewIfNeeded()
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(500)

  await page.locator('footer').getByRole('link', { name: 'Events' }).click()

  await expect(page).toHaveURL('/events')
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
})

for (const start of ['/events', '/teams']) {
  test(`footer links on ${start} open the right team board`, async ({
    page,
  }) => {
    await page.goto(start)
    const links = page.locator('footer a[href^="/teams#"]')
    const names = await links.allInnerTexts()
    expect(names).not.toHaveLength(0)

    // Last to first, because the first board shows by default.
    for (const name of names.reverse()) {
      await page.goto(start)
      await links.getByText(name).click()

      const book = page.locator('.tc-slot.is-center .front-cover')
      await expect(book.locator('.cover-title')).toHaveText(name)
      await expect(book).toBeInViewport()
    }
  })
}

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('the menu button leads to other pages', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Menu' }).click()

    await page.locator('.nav-menu').getByRole('link', { name: 'About' }).click()

    await expect(page).toHaveURL('/about')
    await expect(page.locator('.nav-menu')).toBeHidden()
  })
})
