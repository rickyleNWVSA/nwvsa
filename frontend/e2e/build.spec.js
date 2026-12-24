import { existsSync } from 'node:fs'
import { expect, test } from './fixtures.js'

// Files in public/ are copied as they are. Nothing else checks that they made
// it into the build, and the live site depends on them.
test('the build includes the server config and search engine files', () => {
  for (const file of ['.htaccess', 'robots.txt', 'sitemap.xml']) {
    const path = new URL(`../dist/${file}`, import.meta.url)
    expect(existsSync(path), `dist/${file} is missing`).toBe(true)
  }
})

test('the social media preview image exists', async ({ page, request }) => {
  await page.goto('/')
  const image = await page
    .locator('meta[property="og:image"]')
    .getAttribute('content')

  const response = await request.get(new URL(image).pathname)

  // A missing file comes back as the homepage, not as an error.
  expect(response.headers()['content-type']).toMatch(/^image\//)
})
