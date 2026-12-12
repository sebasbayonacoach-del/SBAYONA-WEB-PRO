import { test, expect } from '@playwright/test'

const areas = [
  ['experiencias', '#experiencias'],
  ['manifiesto', '#manifiesto'],
  ['metodo', '#metodo'],
  ['app', '#bayona-plus'],
  ['recursos', '#regalos-gratis'],
  ['contacto', '#contacto'],
]

test('WEB 8: auditoría visual de secciones completas en desktop y móvil', async ({ page }) => {
  test.setTimeout(150000)
  const findings = []
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    for (const [name, selector] of areas) {
      const area = page.locator(selector)
      await area.scrollIntoViewIfNeeded()
      await expect(area).toBeVisible()
      const dimensions = await page.evaluate(() => ({
        html: document.documentElement.scrollWidth,
        viewport: window.innerWidth,
      }))
      if (dimensions.html > dimensions.viewport + 2) {
        findings.push({ width, area: name, ...dimensions })
      }
      await page.screenshot({
        path: 'test-results/bayona-v8-' + width + '-' + name + '.png',
        fullPage: false,
        animations: 'disabled',
      })
    }
  }
  expect(findings).toEqual([])
})
