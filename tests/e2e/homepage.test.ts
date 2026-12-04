import { test, expect } from '@playwright/test'

test('should load the homepage', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/Bizerra Tudo/)
  await expect(page.locator('h1')).toHaveText(/200 possibilidades/)
})