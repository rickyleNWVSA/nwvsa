import { readFileSync } from 'node:fs'
import { expect, test } from './fixtures.js'

const sitemap = readFileSync(
  new URL('../public/sitemap.xml', import.meta.url),
  'utf8',
)
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
  ([, url]) => new URL(url).pathname,
)

for (const path of paths) {
  test(`${path} opens directly, with no errors or broken images`, async ({
    page,
  }) => {
    const errors = []
    page.on('pageerror', (error) => errors.push(error.message))

    await page.goto(path)
    await expect(page.locator('footer')).toBeVisible()

    const brokenImages = await page.evaluate(async () => {
      const images = [...document.images]
      await Promise.all(
        images.map((img) => {
          img.loading = 'eager'
          if (img.complete) return
          return new Promise((done) => {
            img.onload = img.onerror = done
          })
        }),
      )
      return images.filter((img) => !img.naturalWidth).map((img) => img.src)
    })

    expect(brokenImages).toEqual([])
    expect(errors).toEqual([])
  })
}
