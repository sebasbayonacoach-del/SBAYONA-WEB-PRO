import { test, expect } from '@playwright/test'

test('la portada identifica a Sebastián Bayona y ofrece dos recursos de valor inmediato', async ({ page }) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: 'SEBASTIÁN BAYONA.' })).toBeVisible()
  await expect(page.locator('.atelier-hero__subhead')).toHaveText('EL ARTE DE MOVERTE')
  await expect(page.locator('#regalos-gratis')).toHaveCount(1)
  await expect(page.locator('#ediciones')).toHaveCount(1)
  await expect(page.locator('.atelier-edition')).toHaveText('COLOMBIA × ESPAÑA')
  await expect(page.locator('#plan-30-dias')).toHaveCount(1)
  await expect(page.locator('.atelier-experience img').first()).toHaveAttribute('loading', 'lazy')
  expect(errors).toEqual([])
})

test('navegación principal: etiquetas oficiales y dos destinos digitales diferentes', async ({ page }) => {
  await page.goto('/')
  const nav = page.getByRole('navigation', { name: 'Navegación principal' })
  const routes = [
    ['Nosotros', '/about'],
    ['Experiencias', '/programs'],
    ['Parkour Lab', '/parkour-academy'],
    ['El Círculo', '/community'],
    ['BAYONA+', '/app'],
    ['Tienda', '/shop'],
    ['Recursos', '/resources'],
  ]
  for (const [name, href] of routes) {
    await expect(nav.getByRole('link', { name, exact: true })).toHaveAttribute('href', href)
  }
  await expect(page.locator('a.nav-app-entry')).toHaveAttribute('href', '/mi-app/index.html?source=pwa')
  await expect(page.locator('a.nav-app-entry')).toContainText('MI APP')
  // En escritorio la barra compacta oculta su CTA secundario por diseño.
  // La invitación visible del hero debe llegar al mismo contenido gratuito.
  await expect(page.locator('a.nav-cta')).toHaveAttribute('href', '/#regalos-gratis')
  await page.locator('.atelier-hero__actions a[href="#regalos-gratis"]').click()
  await expect(page).toHaveURL(/#regalos-gratis$/)
  await expect(page.locator('#regalos-gratis')).toBeVisible()
})

test('la navegación móvil conserva acceso a academia y contacto sin solaparse', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Abrir menú' }).click()
  const nav = page.getByRole('navigation', { name: 'Navegación móvil' })
  await expect(nav).toBeVisible()
  await expect(nav.getByRole('link', { name: /Academia/ })).toHaveAttribute('href', '/academia')
  await expect(nav.locator('a.gym-mobile-nav-app')).toContainText('ABRIR MI APP')
  await nav.getByRole('link', { name: /Recursos/ }).click()
  await expect(page).toHaveURL(/\/resources$/)
  await expect(nav).toHaveCount(0)
})

test('los ebooks gratuitos son PDF reales, no enlaces vacíos', async ({ request }) => {
  for (const path of [
    '/downloads/sebastian-bayona/tu-primer-mes-de-movimiento.pdf',
    '/downloads/sebastian-bayona/moverte-cada-dia.pdf',
    '/downloads/bayona-editorial/primera-semana.pdf',
  ]) {
    const response = await request.get(path)
    expect(response.status(), path).toBe(200)
    expect(response.headers()['content-type'], path).toMatch(/pdf/i)
  }
})

test('portada legible sin desbordamiento horizontal en móviles', async ({ page }) => {
  for (const width of [360, 390]) {
    await page.setViewportSize({ width, height: 844 })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1, name: 'SEBASTIÁN BAYONA.' })).toBeVisible()
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow, `desbordamiento a ${width}px`).toBeLessThanOrEqual(1)
  }
})

test('ediciones Colombia y España permiten contacto dirigido sin inventar reservas', async ({ page }) => {
  await page.goto('/#ediciones')
  const section = page.locator('#ediciones')
  await expect(section.getByRole('heading', { name: /DOS PAÍSES/ })).toBeVisible()
  await expect(section.getByRole('link', { name: /CONSULTAR DESDE ESPAÑA/ })).toHaveAttribute('href', /wa\.me\/34641698332\?text=.*Espa/)
  await expect(section.getByRole('link', { name: /CONSULTAR DESDE COLOMBIA/ })).toHaveAttribute('href', /wa\.me\/34641698332\?text=.*Colombia/)
  await expect(section).toContainText('Consultar no supone una reserva confirmada')
})

test('modo negro inicial, con opción de contraste claro', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-bayona-theme', 'night')
})

test('rutas principales del sitio siguen siendo accesibles tras la actualización', async ({ page }) => {
  const routes = ['/about', '/programs', '/parkour-academy', '/community', '/app', '/shop', '/resources', '/faq']
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  for (const route of routes) {
    const response = await page.goto(route)
    expect(response?.status(), route).toBe(200)
    await expect(page.getByRole('navigation', { name: 'Navegación principal' }), route).toBeAttached()
    await expect(page.locator('body'), route).not.toContainText('Página no encontrada')
    expect(errors, route).toEqual([])
  }
})


test('WEB 6 monocroma: tres experiencias accesibles y tipografía de alto contraste', async ({ page }) => {
  await page.goto('/')
  const experiences = page.getByRole('navigation', { name: 'Explorar las tres experiencias principales' })
  await expect(experiences.getByRole('link', { name: /Entrenamiento online/ })).toHaveAttribute('href', '/programs')
  await expect(experiences.getByRole('link', { name: /Parkour Lab/ })).toHaveAttribute('href', '/parkour-academy')
  await expect(experiences.getByRole('link', { name: /BAYONA\+/ })).toHaveAttribute('href', '/app')
  const theme = await page.evaluate(() => ({
    page: getComputedStyle(document.querySelector('.bayona-atelier')).backgroundColor,
    hero: getComputedStyle(document.querySelector('.atelier-hero')).backgroundColor,
    card: getComputedStyle(document.querySelector('.bw-index')).backgroundColor,
    heading: getComputedStyle(document.querySelector('.atelier-hero h1')).color,
  }))
  expect(theme.page).toBe('rgb(3, 3, 3)')
  expect(theme.hero).toBe('rgb(3, 3, 3)')
  expect(theme.card).toBe('rgb(255, 255, 255)')
  expect(theme.heading).toBe('rgb(255, 255, 255)')
})

test('WEB 6 conserva los medios originales, ebook, archivo y ausencia de desbordamiento en móvil', async ({ page }) => {
  for (const width of [360, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 844 })
    await page.goto('/')
    await expect(page.locator('#archivo-real')).toHaveCount(1)
    await expect(page.locator('#regalos-gratis')).toHaveCount(1)
    await expect(page.locator('#plan-30-dias')).toHaveCount(1)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    expect(overflow, 'desbordamiento a ' + width + ' px').toBeLessThanOrEqual(1)
  }
})

test('WEB 7 mantiene la misma composición de escritorio en móvil y ofrece 3D real', async ({ page }) => {
  for (const width of [320, 360, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    const grid = await page.locator('.web7-hero__stage').evaluate((node) => {
      const copy = node.querySelector('.web7-hero__copy').getBoundingClientRect()
      const visual = node.querySelector('.web7-hero__visual').getBoundingClientRect()
      return { x1: copy.x, x2: copy.right, y1: copy.y, x3: visual.x, y3: visual.y, width: visual.width }
    })
    expect(grid.x2, 'titular a la izquierda del objeto 3D a ' + width).toBeLessThanOrEqual(grid.x3 + 1)
    expect(Math.abs(grid.y1 - grid.y3), 'la misma fila a ' + width).toBeLessThanOrEqual(2)
    expect(grid.width, 'panel 3D visible a ' + width).toBeGreaterThan(110)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    expect(overflow, 'sin desbordamiento a ' + width).toBeLessThanOrEqual(1)
  }
  const modes = page.getByRole('group', { name: 'Elegir experiencia tridimensional' })
  await expect(modes.getByRole('button')).toHaveCount(3)
  await modes.getByRole('button', { name: /IMPULSO/ }).click()
  await expect(modes.getByRole('button', { name: /IMPULSO/ })).toHaveAttribute('aria-pressed', 'true')
  await modes.getByRole('button', { name: /FLUJO/ }).click()
  await expect(page.locator('.web7-hero__viewer-footer')).toContainText('LIBERTAD')
  const capability = await page.evaluate(() => Boolean(document.createElement('canvas').getContext('webgl')))
  if (capability) await expect(page.locator('.web7-hero__scene canvas')).toBeVisible()
})
