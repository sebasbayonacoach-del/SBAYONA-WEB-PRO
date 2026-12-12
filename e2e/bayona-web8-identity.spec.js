import { test, expect } from '@playwright/test'

const targets = ['/about', '/programs', '/parkour-academy', '/app', '/shop', '/resources', '/community', '/faq']

test('WEB 8: marca, propuesta, servicios reales y enlaces de contacto', async ({ page }) => {
  const pageErrors = []
  page.on('pageerror', err => pageErrors.push(err.message))
  const response = await page.goto('/')
  expect(response?.status()).toBe(200)
  await expect(page.getByRole('heading', { level: 1, name: /NACISTE PARA MOVERTE/i })).toBeVisible()
  await expect(page.locator('.v8-hero__actions a[href="/programs"]')).toBeVisible()
  await expect(page.locator('.v8-hero__actions a[href="/parkour-academy"]')).toBeVisible()
  await expect(page.locator('.v8-path')).toHaveCount(3)
  await expect(page.locator('#regalos-gratis .v8-guide')).toHaveCount(3)
  await expect(page.locator('#plan-30-dias')).toHaveCount(1)
  await expect(page.locator('#archivo-real')).toHaveCount(1)
  await expect(page.locator('.v8-final a[href^="https://wa.me/"]')).toHaveAttribute('target', '_blank')
  expect(pageErrors).toEqual([])
})

test('WEB 8: composición, tipografía legible y pantalla sin desbordamientos', async ({ page }) => {
  test.setTimeout(110000)
  for (const width of [320, 360, 390, 620, 768, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await expect(page.locator('.v8-art')).toBeVisible()
    const info = await page.evaluate(() => {
      const headline = document.querySelector('#v8-title')
      const summary = document.querySelector('.v8-hero__summary')
      const primary = document.querySelector('.v8-btn--acid')
      const art = document.querySelector('.v8-art')
      return {
        overflow: document.documentElement.scrollWidth - innerWidth,
        size: Number.parseFloat(getComputedStyle(summary).fontSize),
        buttonHeight: primary.getBoundingClientRect().height,
        artworkWidth: art.getBoundingClientRect().width,
        headingWidth: headline.getBoundingClientRect().width,
      }
    })
    expect(info.overflow, 'horizontal overflow at ' + width).toBeLessThanOrEqual(2)
    expect(info.size, 'copy legibility at ' + width).toBeGreaterThanOrEqual(14)
    expect(info.buttonHeight, 'tap target at ' + width).toBeGreaterThanOrEqual(44)
    expect(info.artworkWidth, 'artwork at ' + width).toBeGreaterThan(240)
  }
})

test('WEB 8: el 3D es progresivo y el mensaje sigue visible sin WebGL', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function(type, ...rest) {
      if (['webgl', 'webgl2', 'experimental-webgl'].includes(type)) return null
      return original.call(this, type, ...rest)
    }
  })
  await page.goto('/')
  await expect(page.locator('#v8-title')).toBeVisible()
  await expect(page.locator('.v8-art__initials')).toContainText('SB')
  await expect(page.getByRole('link', { name: /EMPEZAR A ENTRENAR/i })).toHaveAttribute('href', '/programs')
})

test('WEB 8: todas las rutas conservadas cargan y tienen navegación', async ({ page }) => {
  test.setTimeout(150000)
  const errors = []
  page.on('pageerror', err => errors.push(err.message))
  for (const url of targets) {
    const response = await page.goto(url)
    expect(response?.status(), url).toBe(200)
    await expect(page.locator('main h1, main h2').first()).toBeAttached()
    await expect(page.getByRole('navigation', { name: 'Navegación principal' })).toBeAttached()
    expect(errors, url).toEqual([])
  }
})

test('WEB 8: PDFs enlazados son archivos reales', async ({ request }) => {
  const files = [
    '/downloads/sebastian-bayona/tu-primer-mes-de-movimiento.pdf',
    '/downloads/sebastian-bayona/moverte-cada-dia.pdf',
    '/downloads/bayona-editorial/primera-semana.pdf',
  ]
  for (const file of files) {
    const response = await request.get(file)
    expect(response.status(), file).toBe(200)
    expect(response.headers()['content-type'], file).toMatch(/pdf/i)
  }
})

test('WEB 8: capturas de portada a tamaños de publicación', async ({ page }) => {
  test.setTimeout(90000)
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 })
    await page.goto('/')
    await page.waitForTimeout(1000)
    await page.screenshot({ path: 'test-results/bayona-v8-' + width + '.png', fullPage: false, animations: 'disabled' })
  }
})
