import { test, expect } from '@playwright/test'

const stages = ['prologo','precision','fuerza','parkour','evolucion','origenes','final']

test('Grand Tour 10: siete salones, WebGL real y servicios', async ({page}) => {
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  expect((await page.goto('/'))?.status()).toBe(200)
  await expect(page.getByRole('heading', {level:1,name:/EL ARTE DE MOVERTE/})).toBeVisible()
  await expect(page.locator('.v10-chapter')).toHaveCount(7)
  await expect(page.locator('.v10-rail__step')).toHaveCount(7)
  await expect(page.locator('.v10-world canvas')).toBeVisible({timeout:20000})
  const visual = await page.evaluate(() => ({
    canvas:getComputedStyle(document.querySelector('.v10-world canvas')).filter,
    chapter:getComputedStyle(document.querySelector('.v10-chapter--0')).backgroundColor,
  }))
  expect(visual.canvas).toBe('none')
  expect(visual.chapter).toBe('rgba(0, 0, 0, 0)')
  await expect(page.locator('.v10-chapter--2 a[href="/programs"]')).toBeAttached()
  await expect(page.locator('.v10-chapter--3 a[href="/parkour-academy"]')).toBeAttached()
  await expect(page.locator('.v10-chapter--4 a[href="/app"]')).toBeAttached()
  await expect(page.locator('.v10-chapter--6 a[href^="https://wa.me/"]')).toBeAttached()
  expect(errors).toEqual([])
})

test('Grand Tour 10: reproducción, pausa, avance manual y selector', async ({page}) => {
  test.setTimeout(80000)
  await page.goto('/')
  await page.getByRole('button',{name:'Reproducir recorrido guiado de dos minutos'}).click()
  await expect(page.getByRole('button',{name:'Pausar recorrido guiado'})).toBeVisible()
  const beginning = await page.evaluate(() => scrollY)
  await page.waitForTimeout(1400)
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(beginning)
  await page.getByRole('button',{name:'Pausar recorrido guiado'}).click()
  const paused = await page.evaluate(() => scrollY)
  await page.waitForTimeout(550)
  expect(Math.abs(await page.evaluate(() => scrollY) - paused)).toBeLessThan(12)
  await page.getByRole('button',{name:/Ir al capítulo 04:/}).click()
  await expect(page.locator('#v10-parkour')).toBeInViewport()
  await expect(page.locator('.v10-interface__chapter')).toContainText('MOVIMIENTO')
})

test('Grand Tour 10: los dos minutos mediante reloj virtual', async ({page}) => {
  test.setTimeout(70000)
  await page.clock.install()
  await page.goto('/')
  await page.getByRole('button',{name:'Reproducir recorrido guiado de dos minutos'}).click()
  await page.clock.fastForward(61000)
  // The fake-clock jump is precise, but assertion scheduling on CI can advance
  // browser time before this DOM read; the midpoint must be minute 01.
  await expect(page.locator('.v10-clock strong')).toContainText('01:')
  await page.clock.fastForward(59000)
  await expect(page.locator('.v10-clock strong')).toContainText('02:00')
  await expect(page.getByRole('button',{name:'Repetir recorrido guiado de dos minutos'})).toBeVisible()
  await expect(page.locator('.v10-progress')).toHaveAttribute('aria-valuenow','120')
})

test('Grand Tour 10: 3D opcional y modo accesible sin WebGL', async ({page}) => {
  await page.goto('/')
  await expect(page.locator('.v10-world canvas')).toBeVisible({timeout:20000})
  await page.getByRole('button',{name:'Desactivar efectos 3D'}).click()
  await expect(page.locator('.v10-screen-fallback')).toBeVisible()
  await page.getByRole('button',{name:'Activar efectos 3D'}).click()
  await expect(page.locator('.v10-world canvas')).toBeVisible({timeout:20000})
  await page.emulateMedia({reducedMotion:'reduce'})
  await expect(page.getByRole('button',{name:/Visita guiada desactivada/})).toBeDisabled()
})

test('Grand Tour 10: móvil y escritorio sin desbordamientos', async ({page}) => {
  test.setTimeout(150000)
  for(const width of [320,360,390,430,768,1024,1440]) {
    await page.setViewportSize({width,height:width < 500 ? 844 : 900})
    await page.goto('/')
    const metrics = await page.evaluate(() => {
      const first=document.querySelector('.v10-chapter--0')
      const desc=first.querySelector('.v10-chapter__description')
      const cta=first.querySelector('.v10-cta')
      const heading=first.querySelector('h1')
      return {
        overflow:document.documentElement.scrollWidth-innerWidth,
        font:parseFloat(getComputedStyle(desc).fontSize),
        height:cta.getBoundingClientRect().height,
        right:heading.getBoundingClientRect().right,
      }
    })
    expect(metrics.overflow,'scroll '+width).toBeLessThanOrEqual(2)
    expect(metrics.font,'copy '+width).toBeGreaterThanOrEqual(14)
    expect(metrics.height,'touch '+width).toBeGreaterThanOrEqual(44)
    expect(metrics.right,'headline '+width).toBeLessThanOrEqual(width+2)
  }
})

test('Grand Tour 10: conserva rutas y captura cuatro salones en móvil y PC', async ({page}) => {
  test.setTimeout(180000)
  for(const path of ['/programs','/parkour-academy','/about','/app','/resources']) {
    expect((await page.goto(path))?.status(),path).toBe(200)
    await expect(page.locator('main h1, main h2').first()).toBeAttached()
  }
  await page.emulateMedia({reducedMotion:'reduce'})
  for(const width of [390,1440]) {
    await page.setViewportSize({width,height:width===390?844:900})
    await page.goto('/')
    await page.locator('.v10-world canvas').waitFor({state:'visible',timeout:20000})
    for(const i of [0,2,4,6]) {
      await page.locator('#v10-'+stages[i]).scrollIntoViewIfNeeded()
      await page.waitForTimeout(600)
      await page.screenshot({path:'test-results/bayona-web10-'+width+'-'+(i+1)+'-'+stages[i]+'.png',fullPage:false,animations:'disabled'})
    }
  }
})
