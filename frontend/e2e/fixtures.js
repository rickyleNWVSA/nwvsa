import { test as base } from '@playwright/test'

export { expect } from '@playwright/test'

// Block other websites (Google Fonts, for example), so that a slow or broken
// one can't fail our tests.
export const test = base.extend({
  page: async ({ page, baseURL }, provide) => {
    await page.route(
      (url) => url.origin !== baseURL,
      (route) => route.abort(),
    )
    await provide(page)
  },
})
