import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Activity, BookOpen, CalendarDays, ChartNoAxesColumnIncreasing, ChevronRight, ClipboardCheck, Download, FlaskConical, LayoutDashboard, Search, Wifi, WifiOff, X, Zap } from 'lucide-react'
import { go } from '../lib/navigation'
import { searchStudy } from '../lib/study'
import { base } from './ui'

const links = [
  { to: '/', label: 'Inicio', mobile: 'Inicio', icon: LayoutDashboard },
  { to: '/biblioteca', label: 'Biblioteca', mobile: 'Biblioteca', icon: BookOpen },
  { to: '/simulador', label: 'Simulador clínico', mobile: 'Simulador', icon: FlaskConical },
  { to: '/agenda', label: 'Agenda académica', mobile: 'Agenda', icon: CalendarDays },
  { to: '/progreso', label: 'Mi progreso', mobile: 'Progreso', icon: ChartNoAxesColumnIncreasing },
  { to: '/guardia', label: 'Consulta de guardia', icon: Zap },
  { to: '/evaluacion', label: 'Evaluaciones', icon: ClipboardCheck },
]

type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> }

interface ShellProps {
  path: string
  offlineReady: boolean
  update: (() => void) | null
  children: ReactNode
}

export function Shell({ path, offlineReady, update, children }: ShellProps) {
  const [online, setOnline] = useState(navigator.onLine)
  const [installed, setInstalled] = useState(() => window.matchMedia('(display-mode: standalone)').matches)
  const [installEvent, setInstallEvent] = useState<InstallEvent>()
  const [query, setQuery] = useState('')
  const search = useRef<HTMLDialogElement>(null)
  const installHelp = useRef<HTMLDialogElement>(null)
  const main = useRef<HTMLElement>(null)
  const firstPath = useRef(path)
  const results = searchStudy(query)
  const active = (to: string) => to === '/' ? path === '/' : path === to || path.startsWith(to + '/')
  const label = links.find(link => active(link.to))?.label ?? 'VASCULAR R1'

  useEffect(() => {
    const handleConnectivity = () => setOnline(navigator.onLine)
    const handlePrompt = (event: Event) => {
      event.preventDefault()
      setInstallEvent(event as InstallEvent)
    }
    const handleInstalled = () => {
      setInstalled(true)
      setInstallEvent(undefined)
    }
    const handleKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (!search.current?.open && !installHelp.current?.open) {
          setQuery('')
          search.current?.showModal()
        }
      }
    }
    window.addEventListener('online', handleConnectivity)
    window.addEventListener('offline', handleConnectivity)
    window.addEventListener('beforeinstallprompt', handlePrompt)
    window.addEventListener('appinstalled', handleInstalled)
    window.addEventListener('keydown', handleKey)
    return () => {
      window.removeEventListener('online', handleConnectivity)
      window.removeEventListener('offline', handleConnectivity)
      window.removeEventListener('beforeinstallprompt', handlePrompt)
      window.removeEventListener('appinstalled', handleInstalled)
      window.removeEventListener('keydown', handleKey)
    }
  }, [])

  useEffect(() => {
    if (firstPath.current !== path) {
      firstPath.current = path
      window.scrollTo(0, 0)
      search.current?.close()
      main.current?.focus({ preventScroll: true })
    }
  }, [path])

  async function install() {
    if (!installEvent) {
      installHelp.current?.showModal()
      return
    }
    try {
      await installEvent.prompt()
      if ((await installEvent.userChoice).outcome === 'accepted') setInstalled(true)
    } catch {
      installHelp.current?.showModal()
    } finally {
      setInstallEvent(undefined)
    }
  }

  function selectResult(path: string) {
    search.current?.close()
    go(path)
  }

  return <div className="app-shell">
    <button className="skip-link" onClick={() => main.current?.focus()}>Saltar al contenido</button>
    <aside className="sidebar">
      <a href="#/" className="brand">
        <span className="brand-icon"><Activity size={24} strokeWidth={2.3} /></span>
        <span className="brand-name">VASCULAR <b>R1</b><small>RESIDENCIA 2027</small></span>
      </a>
      <nav aria-label="Navegación principal" className="side-nav">
        <p>ESPACIO DE ESTUDIO</p>
        {links.slice(0, 5).map(({ to, label, icon: Icon }) => <a key={to} href={'#' + to} aria-current={active(to) ? 'page' : undefined}><Icon size={19} />{label}</a>)}
        <p>HERRAMIENTAS</p>
        {links.slice(5).map(({ to, label, icon: Icon }) => <a key={to} href={'#' + to} aria-current={active(to) ? 'page' : undefined}><Icon size={19} />{label}</a>)}
      </nav>
      <div className="sidebar-footer">
        <div className="profile-icon">R1</div>
        <div><strong>Residente R1</strong><small>Hospital Nacional Zacamil</small></div>
      </div>
    </aside>
    <div className="app-body">
      <header className="topbar">
        <div className="breadcrumb"><span>Mi residencia</span><ChevronRight size={14} /><strong>{label}</strong></div>
        <a href="#/" className="mobile-brand"><Activity size={22} /> VASCULAR <b>R1</b></a>
        <div className="header-actions">
          <div className="search-launcher">
            <button className="search-trigger" type="button" aria-keyshortcuts="Control+K Meta+K" onClick={() => { setQuery(''); search.current?.showModal() }}><Search size={17} /><span>Buscar contenido</span></button>
            <kbd aria-hidden="true">Ctrl K</kbd>
          </div>
          <span className={'connection ' + (online || offlineReady ? 'available' : '')} title={offlineReady ? 'Contenido local listo para usar sin conexión' : 'Contenido sin conexión pendiente de descarga'}>
            {online ? <Wifi size={15} /> : <WifiOff size={15} />}<span>{online ? 'En línea' : 'Sin conexión'}</span>
          </span>
          {!installed && <button className="install-button" onClick={() => void install()} aria-label="Instalar aplicación"><Download size={17} /><span>Instalar</span></button>}
        </div>
      </header>
      {update && <div className="update-banner" role="status"><span>Hay una nueva versión disponible.</span><button className="button secondary" onClick={update}>Actualizar</button></div>}
      <main ref={main} id="contenido" tabIndex={-1} className="main">{children}</main>
      <footer className="main-footer"><span>VASCULAR R1 · Formación vascular</span><span>Material educativo · Uso supervisado</span></footer>
    </div>
    <nav aria-label="Navegación móvil" className="bottom-nav">
      {links.slice(0, 5).map(({ to, mobile, icon: Icon }) => <a key={to} href={'#' + to} aria-current={active(to) ? 'page' : undefined}><Icon size={19} />{mobile}</a>)}
    </nav>
    <dialog ref={search} className="dialog search-dialog" aria-labelledby="search-title">
      <div className="dialog-heading"><h2 id="search-title">Buscar contenido</h2><button className="icon-button" aria-label="Cerrar buscador" onClick={() => search.current?.close()}><X size={20} /></button></div>
      <form onSubmit={event => { event.preventDefault(); if (results[0]) selectResult(results[0].path) }}>
        <label className="search-field"><Search size={19} /><input aria-label="Tema, caso o herramienta" placeholder="Ej. trauma, Doppler, agenda…" value={query} onChange={event => setQuery(event.target.value)} autoFocus /></label>
      </form>
      <div className="search-results" aria-live="polite">
        {!query.trim() && <p>Busca temas, casos clínicos o herramientas.</p>}
        {query.trim() && !results.length && <p>No se encontraron resultados.</p>}
        {results.map(result => <button key={result.path} type="button" onClick={() => selectResult(result.path)}><span><strong>{result.title}</strong><small>{result.subtitle}</small></span><ChevronRight size={17} /></button>)}
      </div>
    </dialog>
    <dialog ref={installHelp} className="dialog" aria-labelledby="install-title">
      <div className="dialog-heading"><h2 id="install-title">Instalar VASCULAR R1</h2><button className="icon-button" aria-label="Cerrar instalación" onClick={() => installHelp.current?.close()}><X size={20} /></button></div>
      <div className="install-help"><img src={base + 'icons/icon-192.png'} alt="" width="52" height="52" /><p>En Chrome, abre el menú del navegador y busca «Instalar VASCULAR R1» o «Añadir a pantalla de inicio». La instalación requiere una versión de producción servida por HTTPS o localhost.</p></div>
      <p role="status">{offlineReady ? 'El contenido incluido está listo para usar sin conexión.' : 'La disponibilidad sin conexión se confirma cuando finaliza la descarga inicial.'}</p>
    </dialog>
  </div>
}
