import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { initialProgress } from '../src/lib/model'

test('navega por el buscador y conserva el seguimiento del tema', async ({ page }) => {
  await page.goto('./')
  await expect(page.getByRole('heading', { name: /Tu residencia vascular/ })).toBeVisible()
  await page.getByRole('button', { name: 'Buscar contenido' }).click()
  await page.getByRole('textbox', { name: 'Tema, caso o herramienta' }).fill('fasciotomias')
  await page.getByRole('button', { name: /Fasciotomías Técnicas quirúrgicas/ }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Fasciotomías' })).toBeVisible()
  await page.getByRole('button', { name: 'Guardar tema' }).click()
  await expect(page.getByRole('button', { name: 'Guardado', pressed: true })).toBeVisible()
  await page.getByRole('button', { name: 'Marcar como estudiado' }).click()
  await expect(page.getByText('Completado', { exact: true })).toBeVisible()
  await page.reload()
  await expect(page.getByText('Completado', { exact: true })).toBeVisible()
  await page.getByRole('link', { name: 'Volver a biblioteca' }).click()
  await page.getByRole('button', { name: 'Guardados' }).click()
  await expect(page.getByRole('heading', { name: 'Fasciotomías' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Amputaciones' })).toHaveCount(0)
})

test('navega desde el menú y recupera una ruta inexistente', async ({ page, isMobile }) => {
  await page.goto('./')
  const navigation = page.getByRole('navigation', { name: isMobile ? 'Navegación móvil' : 'Navegación principal' })
  const libraryLink = navigation.getByRole('link', { name: 'Biblioteca', exact: true })
  await libraryLink.click()
  await expect(libraryLink).toHaveAttribute('aria-current', 'page')
  await expect(page.getByRole('heading', { name: 'Biblioteca vascular', level: 1 })).toBeVisible()
  await page.goBack()
  await expect(page.getByRole('heading', { name: /Tu residencia vascular/, level: 1 })).toBeVisible()
  await page.goto('./#/biblioteca/trauma//extra')
  await expect(page.getByRole('heading', { name: 'Página no encontrada' })).toBeVisible()
  await page.getByRole('link', { name: 'Volver al inicio' }).click()
  await expect(page.getByRole('heading', { name: /Tu residencia vascular/, level: 1 })).toBeVisible()
})

test('sincroniza el progreso entre pestañas del mismo navegador', async ({ page, context }) => {
  const second = await context.newPage()
  await Promise.all([
    page.goto('./#/biblioteca/trauma'),
    second.goto('./#/biblioteca/fasciotomias'),
  ])
  await Promise.all([
    page.getByRole('button', { name: 'Marcar como estudiado' }).click(),
    second.getByRole('button', { name: 'Marcar como estudiado' }).click(),
  ])
  await expect(page.getByText('Completado', { exact: true })).toBeVisible()
  await expect(second.getByText('Completado', { exact: true })).toBeVisible()
  await page.goto('./#/progreso')
  await expect(page.getByText(/2 de 8 temas estudiados/)).toBeVisible()
  await second.getByRole('button', { name: 'Marcar como pendiente' }).click()
  await expect(page.getByText(/1 de 8 temas estudiados/)).toBeVisible()
})

test('permite decidir y revisar un caso con historial y errores', async ({ page }) => {
  await page.goto('./#/simulador/guardia-trauma')
  await expect(page.getByRole('heading', { name: 'Diagnóstico', exact: true })).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Siguiente pregunta' })).toBeDisabled()
  await page.getByRole('button', { name: 'Angio-TAC', exact: true }).click()
  await expect(page.getByRole('img', { name: /Reconstrucción didáctica/ })).toBeVisible()
  await page.getByRole('radio', { name: 'Lesión de la arteria poplítea' }).check()
  await page.getByRole('button', { name: 'Siguiente pregunta' }).click()
  await page.getByRole('radio', { name: 'Ecografía venosa aislada' }).check()
  await page.getByRole('button', { name: 'Siguiente pregunta' }).click()
  await expect(page.getByRole('heading', { name: 'Diagnóstico', exact: true })).toHaveCount(0)
  await page.getByRole('radio', { name: /Escalar de inmediato/ }).check()
  await page.getByRole('button', { name: 'Ver resolución' }).click()
  await expect(page.getByRole('heading', { name: 'Resultado · 2/3' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Comparar con la guía' })).toBeDisabled()
  await page.getByRole('textbox', { name: 'Tu respuesta de práctica' }).fill('Explicaría el mecanismo y la perfusión del pie.')
  await page.getByRole('button', { name: 'Comparar con la guía' }).click()
  await expect(page.getByText(/Incluye mecanismo y hora del trauma/)).toBeVisible()
  await page.getByRole('link', { name: 'Ver historial' }).click()
  await page.getByRole('region', { name: 'Historial de intentos' }).getByText('Trauma en fosa poplítea', { exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Errores para repasar' })).toBeVisible()
  await page.goto('./#/evaluacion/guardia-trauma')
  await expect(page.getByRole('heading', { name: 'Estudios disponibles' })).toHaveCount(0)
})

test('crea, edita, completa y elimina un objetivo', async ({ page }) => {
  await page.goto('./#/agenda')
  await page.getByRole('button', { name: 'Nuevo objetivo' }).click()
  await page.getByRole('textbox', { name: 'Objetivo' }).fill('Revisar protocolo de ingreso')
  await page.getByLabel('Fecha', { exact: true }).fill('2027-02-12')
  await page.getByRole('combobox', { name: 'Frecuencia' }).selectOption('Diario')
  await page.getByRole('button', { name: 'Guardar objetivo' }).click()
  await expect(page.getByRole('heading', { name: 'febrero de 2027' })).toBeVisible()
  await page.getByRole('button', { name: 'Editar Revisar protocolo de ingreso' }).click()
  await page.getByRole('textbox', { name: 'Objetivo' }).fill('Revisar presentación de trauma')
  await page.getByRole('button', { name: 'Guardar objetivo' }).click()
  const checkbox = page.getByRole('checkbox', { name: 'Completar Revisar presentación de trauma' })
  await checkbox.click()
  await expect(checkbox).toBeChecked()
  await page.reload()
  await expect(checkbox).toBeChecked()
  await page.getByRole('button', { name: 'Eliminar Revisar presentación de trauma' }).click()
  await page.getByRole('button', { name: 'Eliminar', exact: true }).click()
  await expect(checkbox).toHaveCount(0)
})

test('valida, importa y exporta copias de seguridad', async ({ page }) => {
  await page.goto('./#/progreso')
  await page.locator('input[type=file]').setInputFiles({ name: 'incorrecto.json', mimeType: 'application/json', buffer: Buffer.from('{}') })
  await expect(page.getByRole('alert')).toContainText('No se pudo leer')
  const backup = { ...initialProgress(), completed: ['trauma'] }
  await page.locator('input[type=file]').setInputFiles({ name: 'copia.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(backup)) })
  await expect(page.getByText(/Esta copia contiene 1 tema/)).toBeVisible()
  await page.getByRole('button', { name: 'Restaurar copia' }).click()
  await expect(page.getByRole('status')).toContainText('Copia restaurada')
  await expect(page.getByText(/1 de 8 temas estudiados/)).toBeVisible()
  const downloadPromise = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Exportar progreso' }).click()
  const stream = await (await downloadPromise).createReadStream()
  const chunks: Buffer[] = []
  for await (const chunk of stream) chunks.push(Buffer.from(chunk))
  expect(JSON.parse(Buffer.concat(chunks).toString())).toEqual(backup)
})

test('valida manifest e iconos y abre módulos sin conexión', async ({ page, context, request, baseURL }) => {
  await page.goto('./')
  const manifestPath = await page.locator('link[rel=manifest]').getAttribute('href')
  const manifestResponse = await request.get(new URL(manifestPath!, baseURL).href)
  expect(manifestResponse.ok()).toBe(true)
  const manifest = await manifestResponse.json()
  expect(manifest).toMatchObject({ name: 'VASCULAR R1', lang: 'es-SV', display: 'standalone', scope: './', start_url: './' })
  expect(manifest.icons).toEqual(expect.arrayContaining([
    expect.objectContaining({ sizes: '192x192', purpose: 'any', type: 'image/png' }),
    expect.objectContaining({ sizes: '512x512', purpose: 'any', type: 'image/png' }),
    expect.objectContaining({ sizes: '512x512', purpose: 'maskable', type: 'image/png' }),
  ]))
  const iconUrls: string[] = []
  for (const { src, sizes } of manifest.icons) {
    const url = new URL(src, manifestResponse.url()).href
    iconUrls.push(url)
    const icon = await request.get(url)
    expect(icon.ok()).toBe(true)
    expect(icon.headers()['content-type']).toMatch(/^image\/png/)
    const bytes = await icon.body()
    expect(bytes.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a')
    expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)].join('x')).toBe(sizes)
  }
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => true))
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true)
  const session = await context.newCDPSession(page)
  const parsedManifest = await session.send('Page.getAppManifest')
  expect(parsedManifest.errors).toEqual([])
  expect(parsedManifest.manifest).toMatchObject({ id: baseURL, startUrl: baseURL, scope: baseURL })
  const installability = await session.send('Page.getInstallabilityErrors')
  expect(installability.installabilityErrors.filter(error => error.errorId !== 'in-incognito')).toEqual([])
  await session.detach()
  await context.setOffline(true)
  await page.reload()
  await expect(page.getByRole('heading', { name: /Tu residencia vascular/ })).toBeVisible()
  const cachedMetadata = await page.evaluate(async urls => Promise.all(urls.map(async url => {
    try {
      return (await fetch(url, { cache: 'no-store' })).ok
    } catch {
      return false
    }
  })), [manifestResponse.url(), ...iconUrls])
  expect(cachedMetadata).toEqual(Array(1 + iconUrls.length).fill(true))
  await page.goto('./#/biblioteca/anatomia-arterial')
  await expect(page.getByRole('heading', { name: 'Anatomía arterial de miembro inferior', level: 1 })).toBeVisible()
  await expect.poll(() => page.getByRole('img', { name: /Mapa del trayecto/ }).evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0)
  await page.getByRole('button', { name: 'Marcar como estudiado' }).click()
  await expect(page.getByText('Completado', { exact: true })).toBeVisible()
  await page.goto('./#/simulador/nivel-amputacion')
  await expect(page.getByText(/pendiente de revisión local/)).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Diagnóstico', exact: true })).toHaveCount(0)
  const answers = ['Viabilidad, extensión de la lesión, cobertura y potencial funcional', 'Rehabilitación, cuidado de la herida y protección de la extremidad contralateral']
  await page.getByRole('radio', { name: answers[0], exact: true }).check()
  await page.getByRole('button', { name: 'Siguiente pregunta' }).click()
  await page.getByRole('radio', { name: answers[1], exact: true }).check()
  await page.getByRole('button', { name: 'Ver resolución' }).click()
  await expect(page.getByRole('heading', { name: 'Resultado · 2/2' })).toBeVisible()
  await page.getByRole('link', { name: 'Ver historial' }).click()
  await page.reload()
  await expect(page.getByRole('region', { name: 'Historial de intentos' }).getByText('Discusión del nivel de amputación', { exact: true })).toBeVisible()
})

test('no desborda el viewport y cumple comprobaciones automáticas de accesibilidad', async ({ page }) => {
  for (const [path, heading] of [
    ['./', /Tu residencia vascular/], ['./#/biblioteca', /Biblioteca vascular/],
    ['./#/simulador/guardia-trauma', /Trauma en fosa poplítea/], ['./#/agenda', /Agenda académica/],
    ['./#/progreso', /Mi progreso/], ['./#/atlas', /Atlas vascular/],
  ] as const) {
    await page.goto(path)
    await expect(page.getByRole('heading', { name: heading, level: 1 })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
    expect(result.violations.map(item => ({ rule: item.id, nodes: item.nodes.map(node => node.target) }))).toEqual([])
  }
})

test('explora el atlas y retoma notas y marcadores sin conexión', async ({ page, context }) => {
  await page.goto('./#/atlas')
  await expect(page.getByRole('heading', { name: 'Atlas vascular' })).toBeVisible()
  await page.getByLabel('Región anatómica').selectOption({ label: 'Compartimentos de pierna' })
  await page.getByRole('button', { name: 'Posterior profundo', exact: true }).click()
  await expect(page.getByText('Deep posterior compartment', { exact: true })).toBeVisible()
  await page.evaluate(async () => { await navigator.serviceWorker.ready })
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true)
  await context.setOffline(true)
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Atlas vascular' })).toBeVisible()
  await page.goto('./#/biblioteca/trauma')
  await page.getByRole('button', { name: 'Marcar lectura en Mecanismos y fisiopatología' }).click()
  await expect(page.getByRole('button', { name: 'Continuar lectura' })).toBeVisible()
  await page.getByLabel('Nota de estudio').fill('Repasar patrones de lesión')
  await page.getByRole('button', { name: 'Guardar nota' }).click()
  await expect(page.getByRole('button', { name: 'Guardar nota' })).toBeDisabled()
  await page.reload()
  await expect(page.getByLabel('Nota de estudio')).toHaveValue('Repasar patrones de lesión')
  await page.getByRole('button', { name: 'Continuar lectura' }).click()
  await expect(page.getByRole('heading', { name: 'Mecanismos y fisiopatología' })).toBeFocused()
})

test('desbloquea estudios del caso avanzado según el avance', async ({ page }) => {
  await page.goto('./#/simulador/reperfusion-rodilla')
  await expect(page.getByRole('button', { name: 'Interrogatorio dirigido' })).toBeVisible()
  await page.getByRole('button', { name: 'Examen neurovascular' }).click()
  await expect(page.getByText('Pie más frío', { exact: false })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Presiones Doppler' })).toHaveCount(0)
  await page.getByRole('radio').first().check()
  await page.getByRole('button', { name: 'Siguiente pregunta' }).click()
  await expect(page.getByRole('button', { name: 'Presiones Doppler' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Diagnóstico', exact: true })).toHaveCount(0)
})
