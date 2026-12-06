import { useCallback, useEffect, useRef, useState } from 'react'
import { registerSW } from 'virtual:pwa-register'
import { Shell } from './components/Shell'
import { EmptyState } from './components/ui'
import { cases } from './content/cases'
import { lessons } from './content/lessons'
import { Atlas } from './features/Atlas'
import { Agenda } from './features/Agenda'
import { Dashboard } from './features/Dashboard'
import { Guard, LessonDetail, Library } from './features/Library'
import type { SaveProgress } from './features/Library'
import { ProgressPage } from './features/Progress'
import { Simulator, SimulatorList } from './features/Simulator'
import type { Progress } from './lib/model'
import { usePath } from './lib/navigation'
import { updateProgress } from './lib/storage'

export function App() {
  const path = usePath()
  const [data, setData] = useState<Progress>()
  const [error, setError] = useState('')
  const [offlineReady, setOfflineReady] = useState(false)
  const [pwaUpdate, setPwaUpdate] = useState<(() => void) | null>(null)
  const sync = useRef<BroadcastChannel | null>(null)
  const reloadSequence = useRef(0)

  const load = useCallback(async () => {
    const version = ++reloadSequence.current
    try {
      const current = await updateProgress()
      if (version === reloadSequence.current) {
        setData(current)
        setError('')
      }
    } catch {
      if (version === reloadSequence.current) setError('No se pudo acceder al almacenamiento local. Comprueba que el navegador permita IndexedDB.')
    }
  }, [])

  useEffect(() => {
    if ('BroadcastChannel' in window) {
      sync.current = new BroadcastChannel('vascular-r1-progress')
      sync.current.onmessage = () => void load()
    }
    window.addEventListener('focus', load)
    void load()
    return () => {
      sync.current?.close()
      sync.current = null
      window.removeEventListener('focus', load)
    }
  }, [load])

  useEffect(() => {
    if (!('serviceWorker' in navigator)) return
    const update = registerSW({
      onOfflineReady: () => setOfflineReady(true),
      onNeedRefresh: () => setPwaUpdate(() => () => { void update(true).catch(() => setError('No se pudo aplicar la actualización. Vuelve a intentarlo.')) }),
    })
    if (navigator.serviceWorker.controller) setOfflineReady(true)
  }, [])

  const save: SaveProgress = async change => {
    const version = ++reloadSequence.current
    try {
      const next = await updateProgress(change)
      if (version === reloadSequence.current) {
        setData(next)
        setError('')
      }
      sync.current?.postMessage('changed')
      return true
    } catch {
      setError('No se pudo guardar el cambio. Comprueba el almacenamiento del navegador y vuelve a intentarlo.')
      return false
    }
  }

  const [prefix, area, item, ...extra] = path.split('/')
  const validSectionPath = prefix === '' && extra.length === 0
  const lesson = lessons.find(value => value.id === item)
  const clinicalCase = cases.find(value => value.id === item)
  const evaluation = area === 'evaluacion'
  let screen
  if (!data) {
    screen = error ? <button className="button secondary" onClick={() => void load()}>Volver a intentar</button> : <p role="status">Cargando tu espacio de estudio…</p>
  } else if (path === '/') {
    screen = <Dashboard data={data} />
  } else if (validSectionPath && area === 'biblioteca' && (!item || item === 'preparacion')) {
    screen = <Library key={path} data={data} preparation={item === 'preparacion'} />
  } else if (validSectionPath && area === 'biblioteca' && lesson) {
    screen = <LessonDetail key={item} lesson={lesson} data={data} save={save} />
  } else if (validSectionPath && (area === 'simulador' || evaluation) && (clinicalCase || !item)) {
    screen = clinicalCase ? <Simulator key={path} item={clinicalCase} save={save} evaluation={evaluation} /> : <SimulatorList evaluation={evaluation} />
  } else if (validSectionPath && area === 'agenda' && (!item || /^\d{4}-(0[1-9]|1[0-2])$/.test(item))) {
    screen = <Agenda data={data} save={save} selectedMonth={item} />
  } else if (path === '/atlas') {
    screen = <Atlas />
  } else if (path === '/guardia') {
    screen = <Guard />
  } else if (path === '/progreso') {
    screen = <ProgressPage data={data} save={save} />
  } else {
    screen = <><EmptyState title="Página no encontrada" description="El contenido puede haber cambiado de ubicación." /><a className="button secondary" href="#/">Volver al inicio</a></>
  }

  return <Shell path={path} offlineReady={offlineReady} update={pwaUpdate}>
    {error && <p className="error-banner" role="alert">{error}</p>}
    {screen}
  </Shell>
}
