import { useEffect, useState } from 'react'
import {
  Activity, Archive, Bell, Check, ChevronDown, CircleHelp, Cpu, Database,
  Gauge, HardDrive, House, LayoutDashboard, Maximize2, Menu, Minimize2, MoreHorizontal, Network, PanelLeftClose, PanelLeftOpen,
  Server, Settings, ShieldCheck, Thermometer, Wifi, X, Zap,
} from 'lucide-react'
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'
import { backupJobs, events, infrastructure, resourceHistory, services, smartHome } from './data/mock'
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
  const [period, setPeriod] = useState('24 horas')
  const [isFullscreen, setIsFullscreen] = useState(Boolean(document.fullscreenElement))

  useEffect(() => {
    const syncFullscreen = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', syncFullscreen)
    return () => document.removeEventListener('fullscreenchange', syncFullscreen)
  }, [])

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
          <button className="icon-button" onClick={toggleFullscreen} aria-label={isFullscreen ? 'Salir de pantalla completa' : 'Activar pantalla completa'} title={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}>{isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}</button>
          <button className="icon-button notification-button" aria-label="Notificaciones"><Bell size={18} /><i /></button>
          <div className="top-avatar">HL</div>
        </div>
      </header>

      <div className="page-content">
        <div className="page-heading">
          <div><div className="eyebrow">DOMINGO, 13 DE DICIEMBRE · ENTORNO FICTICIO</div><h1>{section === 'Resumen' ? 'Vista general' : section}</h1>
            <p>{section === 'Resumen' ? 'Estado de un vistazo de tu ecosistema digital.' : `Información de demostración · ${section.toLowerCase()}.`}</p></div>
          <button className="date-button"><span>Última actualización · 16:42</span><ChevronDown size={15} /></button>
        </div>

        {section === 'Resumen' && <>
          <div className="metric-grid">
            <Metric label="Nodos activos" value="3" unit="/ 3" icon={Server} note="Todos los nodos detectados" />
            <Metric label="Uso de CPU" value="24" unit="%" icon={Cpu} note="Dentro de los parámetros" />
            <Metric label="Memoria utilizada" value="61" unit="%" icon={Gauge} note="2.4 GB disponibles" />
            <Metric label="Almacenamiento" value="42" unit="%" icon={HardDrive} note="1.16 TB libres" />
          </div>

          <div className="content-grid">
            <section className="panel resource-panel">
              <div className="panel-heading"><div><h2>Rendimiento del sistema</h2><p>Consumo de recursos · datos simulados</p></div>
                <select value={period} onChange={e => setPeriod(e.target.value)} aria-label="Periodo de rendimiento"><option>24 horas</option><option>7 días</option><option>30 días</option></select>
              </div>
              <div className="chart-legend"><span><i className="legend-cpu" />CPU</span><span><i className="legend-memory" />Memoria</span></div>
              <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={resourceHistory} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <defs><linearGradient id="cpuFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7c8cff" stopOpacity={0.28} /><stop offset="100%" stopColor="#7c8cff" stopOpacity={0} /></linearGradient><linearGradient id="memoryFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#37c9a5" stopOpacity={0.2} /><stop offset="100%" stopColor="#37c9a5" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid stroke="#263140" strokeDasharray="3 5" vertical={false} />
                <XAxis dataKey="time" tick={{ fill: '#78869a', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fill: '#78869a', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
                <Tooltip contentStyle={{ background: '#151e2a', border: '1px solid #2a3748', borderRadius: 10, color: '#edf2fa' }} />
                <Area type="monotone" dataKey="cpu" name="CPU" stroke="#8794ff" strokeWidth={2} fill="url(#cpuFill)" />
                <Area type="monotone" dataKey="memory" name="Memoria" stroke="#37c9a5" strokeWidth={2} fill="url(#memoryFill)" />
              </AreaChart></ResponsiveContainer></div>
              <div className="chart-foot"><span><i className="live-dot" />Datos de muestra</span><span>Escala: porcentaje</span></div>
            </section>

            <section className="panel health-panel">
              <div className="panel-heading"><div><h2>Salud de la plataforma</h2><p>Estado de los componentes</p></div><ShieldCheck size={19} className="heading-icon" /></div>
              <div className="health-score"><div className="score-ring"><strong>92</strong><span>/ 100</span></div><div><strong>Todo bajo control</strong><small>Índice ficticio de salud</small></div></div>
              <div className="health-line"><span><Check size={14} />Servicios principales</span><strong>3 / 3</strong></div>
              <div className="health-line"><span><Check size={14} />Conectividad</span><strong>Estable</strong></div>
              <div className="health-line"><span><CircleHelp size={14} />Avisos pendientes</span><strong className="warning-text">1</strong></div>
            </section>
          </div>

          <div className="lower-grid">
            <section className="panel nodes-panel">
              <div className="panel-heading"><div><h2>Infraestructura</h2><p>Nodos y recursos principales</p></div><button className="text-button" onClick={() => setSection('Infraestructura')}>Ver todo <span>→</span></button></div>
              <div className="table-scroll"><table><thead><tr><th>NODO</th><th>ESTADO</th><th>CPU</th><th>MEMORIA</th><th>DISCO</th></tr></thead><tbody>
                {infrastructure.map(node => <tr key={node.id}><td><div className="node-name"><span className="node-icon"><Server size={16} /></span><div><strong>{node.name}</strong><small>{node.id}</small></div></div></td><td><Status state={node.state} /></td><td>{node.cpu}%</td><td>{node.memory}%</td><td><div className="mini-progress"><i style={{ width: `${node.storage}%` }} /></div><small className="muted">{node.storage}%</small></td></tr>)}
              </tbody></table></div>
            </section>

            <section className="panel services-panel">
              <div className="panel-heading"><div><h2>Servicios</h2><p>Disponibilidad reciente</p></div><button className="text-button" onClick={() => setSection('Servicios')}>Ver todo <span>→</span></button></div>
              <div className="service-list">{services.slice(0, 4).map(service => <div className="service-row" key={service.name}><span className="service-symbol"><Database size={16} /></span><div className="service-copy"><strong>{service.name}</strong><small>{service.detail}</small></div><Status state={service.state} /></div>)}</div>
            </section>
          </div>

          <div className="lower-grid">
            <section className="panel backups-panel">
              <div className="panel-heading"><div><h2>Copias de seguridad</h2><p>Últimos trabajos de ejemplo</p></div><button className="text-button" onClick={() => setSection('Backups')}>Ver todo <span>→</span></button></div>
              {backupJobs.slice(0, 2).map(job => <div className="backup-row" key={job.name}><span className="backup-icon"><Archive size={16} /></span><div><strong>{job.name}</strong><small>{job.date} · {job.size}</small></div><span className="backup-success"><Check size={13} />{job.state}</span></div>)}
            </section>
            <section className="panel events-panel">
              <div className="panel-heading"><div><h2>Actividad reciente</h2><p>Registro de eventos simulado</p></div><button className="text-button" onClick={() => setSection('Eventos')}>Ver todo <span>→</span></button></div>
              {events.slice(0, 3).map(event => <div className="event-row" key={event.time}><span className={`event-marker event-marker--${event.tone}`} /><div><strong>{event.title}</strong><small>{event.description}</small></div><time>{event.time}</time></div>)}
            </section>
          </div>

          <section className="panel smart-panel">
            <div className="panel-heading"><div><h2>Domótica</h2><p>Dispositivos conectados · simulación</p></div><button className="text-button" onClick={() => setSection('Domótica')}>Ver todo <span>→</span></button></div>
            <div className="smart-grid">{smartHome.map(device => <div className="smart-device" key={device.device}><span className="smart-icon">{device.room === 'Salón' ? <Zap size={18} /> : device.room === 'Dormitorio' ? <Thermometer size={18} /> : <Wifi size={18} />}</span><div><small>{device.room}</small><strong>{device.device}</strong><span>{device.value} · {device.detail}</span></div><span className={`toggle-indicator ${device.active ? 'is-on' : ''}`} /></div>)}</div>
          </section>
        </>}

        {section !== 'Resumen' && <SectionViews section={section} />}

        <footer className="footer"><span>HomLab Control Center <b>·</b> Prototipo frontend</span><span><ShieldCheck size={13} /> Sin conexión a sistemas reales</span></footer>
      </div>
    </main>
  </div>
}

export default App
