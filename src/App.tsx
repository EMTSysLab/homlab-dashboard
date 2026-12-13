import { useEffect, useState } from 'react'
import {
  Activity, Archive, Bell, Check, ChevronDown, Cpu, Database,
  Gauge, HardDrive, House, LayoutDashboard, Maximize2, Menu, Minimize2, MoreHorizontal, Network, PanelLeftClose, PanelLeftOpen, RefreshCw,
  Server, Settings, ShieldCheck, X,
} from 'lucide-react'
import { backupJobs, events, infrastructure, services, smartHome } from './data/mock'
import SectionViews from './components/SectionViews'

type Section = 'Resumen' | 'Infraestructura' | 'Servicios' | 'Backups' | 'Domótica' | 'Eventos'

const navigation: { label: Section; icon: typeof LayoutDashboard }[] = [
  { label: 'Resumen', icon: LayoutDashboard },
  { label: 'Infraestructura', icon: Server },
  { label: 'Servicios', icon: Network },
  { label: 'Backups', icon: Archive },
  { label: 'Domótica', icon: House },
  { label: 'Eventos', icon: Activity },
]

function Status({ state }: { state: 'online' | 'warning' | 'offline' }) {
  const labels = { online: 'Operativo', warning: 'Aviso', offline: 'Sin conexión' }
  return <span className={`status status--${state}`}><i />{labels[state]}</span>
}

function Metric({ label, value, unit, icon: Icon, note }: {
  label: string; value: string; unit?: string; icon: typeof Cpu; note: string
}) {
  return <article className="metric-card">
    <div className="metric-top"><span>{label}</span><span className="metric-icon"><Icon size={17} /></span></div>
    <div className="metric-value">{value}<small>{unit}</small></div>
    <div className="metric-note"><span className="live-dot" />{note}</div>
  </article>
}

function App() {
  const [section, setSection] = useState<Section>('Resumen')
  const [mobileNav, setMobileNav] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(Boolean(document.fullscreenElement))
  const [lastUpdated, setLastUpdated] = useState('16:42')

  useEffect(() => {
    const syncFullscreen = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', syncFullscreen)
    return () => document.removeEventListener('fullscreenchange', syncFullscreen)
  }, [])

  const refreshView = () => {
    setLastUpdated(new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }))
  }

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
      } else if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen()
      }
    } catch (error) {
      console.error('No se pudo cambiar el modo de pantalla completa:', error)
    }
  }

  return <div className="app-shell">
    <aside className={`sidebar ${mobileNav ? 'sidebar--open' : ''} ${sidebarCollapsed ? 'sidebar--collapsed' : ''}`}>
      <div className="brand">
        <div className="brand-mark"><Activity size={21} strokeWidth={2.5} /></div>
        <div className="brand-copy"><strong>HomLab</strong><span>CONTROL CENTER</span></div>
        <button className="icon-button collapse-toggle" onClick={() => setSidebarCollapsed(value => !value)} aria-label={sidebarCollapsed ? 'Expandir menú' : 'Contraer menú'} title={sidebarCollapsed ? 'Expandir menú' : 'Contraer menú'}>{sidebarCollapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}</button>
        <button className="icon-button mobile-close" onClick={() => setMobileNav(false)} aria-label="Cerrar menú"><X size={19} /></button>
      </div>
      <div className="nav-caption">PLATAFORMA</div>
      <nav>{navigation.map(({ label, icon: Icon }) => <button
        key={label} className={`nav-item ${section === label ? 'nav-item--active' : ''}`}
        onClick={() => { setSection(label); setMobileNav(false) }} title={sidebarCollapsed ? label : undefined} aria-label={label}>
        <Icon size={18} /><span>{label}</span>{label === 'Eventos' && <b className="nav-count">4</b>}
      </button>)}</nav>
      <div className="sidebar-bottom">
        <div className="environment"><span className="environment-dot" /><div><strong>Entorno demo</strong><small>Datos de ejemplo</small></div></div>
        <button className="nav-item" title={sidebarCollapsed ? 'Configuración' : undefined} aria-label="Configuración"><Settings size={18} /><span>Configuración</span></button>
        <div className="profile"><div className="avatar">HL</div><div><strong>HomLab Admin</strong><small>Panel local</small></div><MoreHorizontal size={18} /></div>
      </div>
    </aside>

    {mobileNav && <button className="scrim" onClick={() => setMobileNav(false)} aria-label="Cerrar menú" />}

    <main className="main-content">
      <header className="topbar">
        <div className="topbar-left">
          <button className="icon-button mobile-menu" onClick={() => setMobileNav(true)} aria-label="Abrir menú"><Menu size={20} /></button>
          <div className="breadcrumb">HomLab <span>/</span> <strong>{section}</strong></div>
        </div>
        <div className="topbar-actions">
          <span className="connection"><i />Sistema de demostración</span>
          <button className="icon-button" onClick={refreshView} aria-label="Actualizar vista" title="Actualizar vista"><RefreshCw size={18} /></button>
          <button className="icon-button" onClick={toggleFullscreen} aria-label={isFullscreen ? 'Salir de pantalla completa' : 'Activar pantalla completa'} title={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}>{isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}</button>
          <button className="icon-button notification-button" aria-label="Notificaciones"><Bell size={18} /><i /></button>
          <div className="top-avatar">HL</div>
        </div>
      </header>

      <div className="page-content">
        <div className="page-heading">
          <div><div className="eyebrow">DOMINGO, 13 DE DICIEMBRE · ENTORNO FICTICIO</div><h1>{section === 'Resumen' ? 'Vista general' : section}</h1>
            <p>{section === 'Resumen' ? 'Estado de un vistazo de tu ecosistema digital.' : `Información de demostración · ${section.toLowerCase()}.`}</p></div>
          <button className="date-button"><span>Última actualización · {lastUpdated}</span><ChevronDown size={15} /></button>
        </div>

        {section === 'Resumen' && <>
          <div className="metric-grid overview-metrics">
            <Metric label="Nodos activos" value="3" unit="/ 3" icon={Server} note="Infraestructura operativa" />
            <Metric label="Uso de CPU" value="24" unit="%" icon={Cpu} note="Carga normal" />
            <Metric label="Memoria utilizada" value="61" unit="%" icon={Gauge} note="2.4 GB disponibles" />
            <Metric label="Almacenamiento" value="42" unit="%" icon={HardDrive} note="1.16 TB libres" />
          </div>

          <div className="overview-grid">
            <section className="panel overview-panel">
              <div className="panel-heading"><div><h2>Infraestructura</h2><p>Estado de los nodos</p></div><button className="text-button" onClick={() => setSection('Infraestructura')}>Detalles →</button></div>
              {infrastructure.map(node => <div className="overview-row" key={node.id}><span className="overview-symbol"><Server size={14} /></span><strong>{node.name}</strong><Status state={node.state} /><small>CPU {node.cpu}% · RAM {node.memory}%</small></div>)}
            </section>

            <section className="panel overview-panel">
              <div className="panel-heading"><div><h2>Servicios</h2><p>Disponibilidad</p></div><button className="text-button" onClick={() => setSection('Servicios')}>Detalles →</button></div>
              {services.slice(0, 4).map(service => <div className="overview-row" key={service.name}><span className="overview-symbol"><Database size={14} /></span><strong>{service.name}</strong><Status state={service.state} /></div>)}
            </section>

            <section className="panel overview-panel">
              <div className="panel-heading"><div><h2>Backups</h2><p>Últimas ejecuciones</p></div><button className="text-button" onClick={() => setSection('Backups')}>Detalles →</button></div>
              {backupJobs.slice(0, 3).map(job => <div className="overview-row" key={job.name}><span className="overview-symbol"><Archive size={14} /></span><strong>{job.name}</strong><span className="overview-state"><Check size={12} />{job.state}</span><small>{job.date}</small></div>)}
            </section>

            <section className="panel overview-panel overview-home">
              <div className="panel-heading"><div><h2>Domótica</h2><p>Dispositivos</p></div><button className="text-button" onClick={() => setSection('Domótica')}>Detalles →</button></div>
              <div className="overview-home-stats"><strong>{smartHome.filter(device => device.active).length}<small> activos</small></strong><span>de {smartHome.length} dispositivos</span></div>
              <div className="overview-chips">{smartHome.slice(0, 4).map(device => <span key={device.device} className={device.active ? 'chip-on' : ''}>{device.device}</span>)}</div>
            </section>

            <section className="panel overview-panel overview-events">
              <div className="panel-heading"><div><h2>Actividad reciente</h2><p>Últimos eventos del sistema</p></div><button className="text-button" onClick={() => setSection('Eventos')}>Detalles →</button></div>
              {events.slice(0, 3).map(event => <div className="overview-event" key={event.time}><span className={`event-marker event-marker--${event.tone}`} /><div><strong>{event.title}</strong><small>{event.description}</small></div><time>{event.time}</time></div>)}
            </section>

            <section className="panel overview-panel overview-health">
              <div className="panel-heading"><div><h2>Salud global</h2><p>Comprobaciones del sistema</p></div><Status state="online" /></div>
              <div className="overview-health-score"><strong>100%</strong><span>4 de 4 comprobaciones correctas</span></div>
              <div className="overview-row"><span className="overview-symbol"><Server size={14} /></span><strong>Proxmox</strong><small>Conectividad</small><Status state="online" /></div>
              <div className="overview-row"><span className="overview-symbol"><ShieldCheck size={14} /></span><strong>Rocky Linux</strong><small>Máquina virtual</small><Status state="online" /></div>
              <div className="overview-row"><span className="overview-symbol"><Activity size={14} /></span><strong>Monitorización</strong><small>Collector</small><Status state="online" /></div>
              <div className="overview-row"><span className="overview-symbol"><Archive size={14} /></span><strong>Backups</strong><small>Última copia</small><Status state="online" /></div>
            </section>
          </div>
        </>}

        {section !== 'Resumen' && <SectionViews section={section} />}

        <footer className="footer"><span>HomLab Control Center <b>·</b> Prototipo frontend</span><span><ShieldCheck size={13} /> Sin conexión a sistemas reales</span></footer>
      </div>
    </main>
  </div>
}

export default App
