import { test, expect } from '@playwright/test'

const targets = ['/programs', '/parkour-academy', '/app', '/resources', '/about', '/shop', '/community']
const chapters = ['origen', 'fuerza', 'parkour', 'evolucion', 'conexion']

test('WEB 9: el usuario entra directamente en una experiencia 3D con cinco escenarios', async ({ page }) => {
  const pageErrors = []
  page.on('pageerror', e => pageErrors.push(e.message))
  const response = await page.goto('/')
  expect(response?.status()).toBe(200)
  await expect(page.getByRole('heading', { level: 1, name: /NO MIRES LA WEB\. ATRAVIÉSALA\./i })).toBeVisible()
  await expect(page.locator('.v9-chapter')).toHaveCount(5)
  await expect(page.locator('.v9-rail__step')).toHaveCount(5)
  await expect(page.locator('.v9-world canvas')).toBeVisible({ timeout: 20000 })
  await expect(page.locator('.v9-world')).toHaveAttribute('data-3d-active', 'true')
  const visual = await page.evaluate(() => ({
    chapterBackground: getComputedStyle(document.querySelector('.v9-chapter--0')).backgroundColor,
    canvasFilter: getComputedStyle(document.querySelector('.v9-world canvas')).filter,
  }))
  expect(visual.chapterBackground).toBe('rgba(0, 0, 0, 0)')
  expect(visual.canvasFilter).toBe('none')
  await expect(page.locator('.v9-chapter--1 a[href="/programs"]')).toBeAttached()
  await expect(page.locator('.v9-chapter--2 a[href="/parkour-academy"]')).toBeAttached()
  await expect(page.locator('.v9-chapter--3 a[href="/app"]')).toBeAttached()
  await expect(page.locator('.v9-chapter--4 a[href^="https://wa.me/"]')).toHaveAttribute('target', '_blank')
  expect(pageErrors).toEqual([])
})

test('WEB 9: el scroll lleva al siguiente capítulo y el selector navega por el mundo', async ({ page }) => {
  test.setTimeout(90000)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/')
  await expect(page.locator('.v9-world canvas')).toBeVisible()
  await page.getByRole('button', { name: /Ir al capítulo 03:/ }).click()
  await expect(page.locator('#v9-parkour')).toBeInViewport()
  await expect(page.locator('.v9-rail__step[aria-current="step"]')).toHaveAttribute('aria-label', /capítulo 03/)
  await expect(page.locator('.v9-interface__chapter')).toContainText('MOVIMIENTO')
  const parkourScroll = await page.evaluate(() => window.scrollY)
  expect(parkourScroll).toBeGreaterThan(900)
  await page.getByRole('button', { name: /Ir al capítulo 05:/ }).click()
  await expect(page.locator('#v9-conexion')).toBeInViewport()
  const finalScroll = await page.evaluate(() => window.scrollY)
  expect(finalScroll).toBeGreaterThan(parkourScroll)
  await page.getByRole('button', { name: /Ir al capítulo 01:/ }).click()
  await expect(page.locator('#v9-origen')).toBeInViewport()
  await expect(page.locator('.v9-interface__chapter')).toContainText('ORIGEN')
})

test('WEB 9: el usuario puede apagar y volver a activar el 3D', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.v9-world canvas')).toBeVisible()
  const toggle = page.getByRole('button', { name: 'Desactivar efectos 3D' })
  await toggle.click()
  await expect(page.locator('.v9-world')).toHaveAttribute('data-3d-active', 'false')
  await expect(page.locator('.v9-screen-fallback')).toBeVisible()
  await page.getByRole('button', { name: 'Activar efectos 3D' }).click()
  await expect(page.locator('.v9-world')).toHaveAttribute('data-3d-active', 'true')
  const visual = await page.evaluate(() => ({
    chapterBackground: getComputedStyle(document.querySelector('.v9-chapter--0')).backgroundColor,
    canvasFilter: getComputedStyle(document.querySelector('.v9-world canvas')).filter,
  }))
  expect(visual.chapterBackground).toBe('rgba(0, 0, 0, 0)')
  expect(visual.canvasFilter).toBe('none')
  await expect(page.locator('.v9-world canvas')).toBeVisible({timeout:20000})
})

test('WEB 9: si falla WebGL, permanece todo el recorrido con contacto y rutas', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function(type, ...rest) {
      if (['webgl', 'webgl2', 'experimental-webgl'].includes(type)) return null
      return original.call(this, type, ...rest)
    }
  })
  await page.goto('/')
  await expect(page.locator('.v9-screen-fallback')).toBeVisible()
  await expect(page.locator('.v9-chapter')).toHaveCount(5)
  await expect(page.locator('.v9-chapter--0 .v9-cta')).toBeVisible()
  await expect(page.locator('.v9-chapter--4 a[href^="https://wa.me/"]')).toBeAttached()
  await expect(page.locator('.v9-end__links a')).toHaveCount(4)
})

test('WEB 9: diseño y controles legibles en teléfono y escritorio', async ({ page }) => {
  test.setTimeout(150000)
  for (const width of [320, 360, 390, 430, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: width < 500 ? 844 : 900 })
    await page.goto('/')
    const metrics = await page.evaluate(() => {
      const body = document.querySelector('.bayona-v9')
      const intro = body.querySelector('#v9-origen')
      const headline = body.querySelector('.v9-chapter__heading')
      const p = body.querySelector('.v9-chapter__description')
      const cta = body.querySelector('.v9-cta')
      const world = body.querySelector('.v9-world')
      const hud = body.querySelector('.v9-interface')
      return {
        overflow: document.documentElement.scrollWidth - innerWidth,
        size: parseFloat(getComputedStyle(p).fontSize),
        ctaHeight: cta.getBoundingClientRect().height,
        headingRight: headline.getBoundingClientRect().right,
        screenWidth: innerWidth,
        worldHeight: world.getBoundingClientRect().height,
        introHeight: intro.getBoundingClientRect().height,
        hudVisible: getComputedStyle(hud).display !== 'none',
      }
    })
    expect(metrics.overflow, 'horizontal overflow at ' + width).toBeLessThanOrEqual(2)
    expect(metrics.size, 'copy size at ' + width).toBeGreaterThanOrEqual(14)
    expect(metrics.ctaHeight, 'touch target at ' + width).toBeGreaterThanOrEqual(44)
    expect(metrics.headingRight, 'heading cut at ' + width).toBeLessThanOrEqual(width + 2)
    expect(metrics.worldHeight, 'viewport 3D stage at ' + width).toBeGreaterThan(700)
    expect(metrics.hudVisible).toBe(true)
  }
})

test('WEB 9: las rutas comerciales y recursos reales siguen funcionando', async ({ page }) => {
  test.setTimeout(150000)
  for (const url of targets) {
    const response = await page.goto(url)
    expect(response?.status(), url).toBe(200)
    await expect(page.locator('main h1, main h2').first()).toBeAttached()
  }
  await page.goto('/')
  await expect(page.locator('.v9-end__links a[href="/resources"]')).toBeAttached()
})

test('WEB 9: capturas de viaje completo y evolución de la cámara', async ({ page }) => {
  test.setTimeout(160000)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 })
    await page.goto('/')
    await page.waitForTimeout(1400)
    for (const [i, id] of chapters.entries()) {
      if (![0, 2, 4].includes(i)) continue
      await page.locator('#v9-' + id).scrollIntoViewIfNeeded()
      await page.waitForTimeout(700)
      await page.screenshot({
        path: 'test-results/bayona-web9-' + width + '-' + (i + 1) + '-' + id + '.png',
        fullPage: false, animations: 'disabled',
      })
    }
  }
})
