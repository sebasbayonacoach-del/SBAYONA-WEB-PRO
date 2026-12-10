import { test, expect } from '@playwright/test'

// Capturas reales en el navegador de CI; sin mockups ni imágenes inventadas.
// No reemplaza una revisión humana, pero preserva evidencia reproducible.
const routes = [
  ['inicio', '/'],
  ['nosotros', '/about'],
  ['experiencias', '/programs'],
  ['parkour', '/parkour-academy'],
  ['comunidad', '/community'],
  ['tienda', '/shop'],
  ['recursos', '/resources'],
  ['app', '/app'],
  ['preguntas', '/faq'],
]

test('BAYONA Maestro: primera pantalla desktop y móvil de las rutas principales', async ({ page }) => {
  test.setTimeout(180000)
  const findings = []
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 900 })
    for (const [name, path] of routes) {
      const response = await page.goto(path, { waitUntil: 'domcontentloaded' })
      await expect(page.locator('main h1, main h2').first(), path).toBeAttached()
      // Se captura contenido real renderizado, con layout y viewport reproducibles.
      await page.screenshot({
        path: `test-results/maestro-${width}-${name}.png`,
        fullPage: false,
        animations: 'disabled',
      })
      const state = await page.evaluate(() => ({
        width: document.documentElement.scrollWidth,
        viewport: window.innerWidth,
      }))
      if (!response?.ok() || state.width > state.viewport + 3) {
        findings.push({ width, path, status: response?.status(), ...state })
      }
    }
  }
  expect(findings).toEqual([])
})
