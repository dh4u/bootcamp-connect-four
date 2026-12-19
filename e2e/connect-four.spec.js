import { test, expect } from '@playwright/test'

const board = 'div.connectFour > ul:not(.drop-zone) > li'
const columns = '.drop-zone > li'

test('drops alternating pieces and resets the board', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator(board)).toHaveCount(42)
  await expect(page.locator(columns)).toHaveCount(7)
  await page.locator(columns).nth(0).click()
  await page.locator(columns).nth(0).click()
  await expect(page.locator(board).nth(35)).toHaveClass('red')
  await expect(page.locator(board).nth(28)).toHaveClass('black')
  await page.getByRole('button', { name: 'Start Over' }).click()
  await expect(page.locator(board + '.red')).toHaveCount(0)
  await expect(page.locator(board + '.black')).toHaveCount(0)
})

test('detects a horizontal win and stops accepting moves', async ({ page }) => {
  await page.goto('/')
  for (const column of [0, 6, 1, 6, 2, 5, 3]) {
    await page.locator(columns).nth(column).click()
  }
  await expect(page.getByText('Winner:', { exact: true })).toBeVisible()
  await expect(page.locator(board + '.red')).toHaveCount(4)
  await page.locator(columns).nth(4).click()
  await expect(page.locator(board + '.black')).toHaveCount(3)
})
