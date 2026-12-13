import { useState } from 'react'
import {
  Activity, Archive, CheckCircle2, CircleAlert, Clock3, Cpu, Database,
  HardDrive, House, Lightbulb, Network, Server, ShieldCheck, Thermometer,
  Wifi, Zap,
} from 'lucide-react'
import { backupJobs, events, infrastructure, services, smartHome } from '../data/mock'

type Section = 'Infraestructura' | 'Servicios' | 'Backups' | 'Domótica' | 'Eventos'

function Status({ state }: { state: 'online' | 'warning' | 'offline' }) {
  const labels = { online: 'Operativo', warning: 'Aviso', offline: 'Sin conexión' }
  return <span className={`status status--${state}`}><i />{labels[state]}</span>
}

function PageHeader({ icon: Icon, title, description, tag }: {
  icon: typeof Server; title: string; description: string; tag: string
}) {
  return <div className="section-intro">
    <div className="section-intro-icon"><Icon size={21} /></div>
    <div><div className="eyebrow">{tag} · DATOS DE DEMOSTRACIÓN</div><h2>{title}</h2><p>{description}</p></div>
    <span className="demo-pill"><i /> Entorno ficticio</span>
  </div>
}

function InfrastructureView() {
  return <>
    <PageHeader icon={Server} title="Infraestructura" description="Inventario y utilización de los nodos de ejemplo." tag="PLATAFORMA" />
    <div className="section-stat-grid">
      <article className="section-stat"><span>Nodos registrados</span><strong>03</strong><small>Inventario de demostración</small></article>
      <article className="section-stat"><span>Nodos operativos</span><strong>02 <em>/ 03</em></strong><small>Un aviso simulado</small></article>
      <article className="section-stat"><span>CPU media</span><strong>17 <em>%</em></strong><small>Uso agregado ficticio</small></article>
      <article className="section-stat"><span>Almacenamiento medio</span><strong>53 <em>%</em></strong><small>Capacidad de ejemplo</small></article>
    </div>
    <section className="panel detail-panel">
      <div className="panel-heading"><div><h2>Nodos y recursos</h2><p>Valores inventados para probar la interfaz.</p></div><span className="subtle-label">3 ELEMENTOS</span></div>
      <div className="infra-list">{infrastructure.map(node => <article className="infra-card" key={node.id}>
        <div className="infra-card-head"><span className="infra-symbol"><Server size={19} /></span><div className="infra-name"><strong>{node.name}</strong><small>{node.id} · {node.role}</small></div><Status state={node.state} /></div>
        <div className="resource-bars">
          <div><div className="resource-label"><span><Cpu size={13} /> CPU</span><strong>{node.cpu}%</strong></div><div className="resource-track"><i style={{width:`${node.cpu}%`}} /></div></div>
          <div><div className="resource-label"><span><Activity size={13} /> Memoria</span><strong>{node.memory}%</strong></div><div className="resource-track resource-track--green"><i style={{width:`${node.memory}%`}} /></div></div>
          <div><div className="resource-label"><span><HardDrive size={13} /> Disco</span><strong>{node.storage}%</strong></div><div className="resource-track resource-track--amber"><i style={{width:`${node.storage}%`}} /></div></div>
        </div>
        <div className="infra-card-foot"><span><Thermometer size={13} /> Temperatura simulada: {node.temperature} °C</span><span>Lectura de muestra</span></div>
      </article>)}</div>
    </section>
  </>
}

function ServicesView() {
  return <>
    <PageHeader icon={Network} title="Servicios" description="Estado y disponibilidad de los servicios ficticios." tag="APLICACIONES" />
    <div className="section-stat-grid">
      <article className="section-stat"><span>Servicios definidos</span><strong>{services.length.toString().padStart(2,'0')}</strong><small>Catálogo de demostración</small></article>
      <article className="section-stat"><span>Operativos</span><strong>03 <em>/ 04</em></strong><small>Estado simulado</small></article>
      <article className="section-stat"><span>Incidencias</span><strong>01</strong><small>Sin impacto real</small></article>
      <article className="section-stat"><span>Monitorización</span><strong>24/7</strong><small>Representación visual</small></article>
    </div>
    <section className="panel detail-panel">
      <div className="panel-heading"><div><h2>Catálogo de servicios</h2><p>Sin conexiones ni comprobaciones de red reales.</p></div><span className="subtle-label">SOLO LECTURA</span></div>
      <div className="service-cards">{services.map((service, index) => <article className="service-card" key={service.name}>
        <div className="service-card-top"><span className="service-symbol"><Database size={17} /></span><Status state={service.state} /></div>
        <h3>{service.name}</h3><p>{service.detail}</p>
        <div className="service-card-meta"><span>Latencia / último dato</span><strong>{service.latency}</strong></div>
        <div className="service-card-meta"><span>Identificador</span><strong>svc-demo-0{index + 1}</strong></div>
      </article>)}</div>
    </section>
  </>
}

function BackupsView() {
  return <>
    <PageHeader icon={Archive} title="Copias de seguridad" description="Historial ficticio de tareas, destinos y resultados." tag="PROTECCIÓN DE DATOS" />
    <div className="section-stat-grid">
      <article className="section-stat"><span>Tareas registradas</span><strong>03</strong><small>Conjunto de ejemplo</small></article>
      <article className="section-stat"><span>Completadas</span><strong>03</strong><small>Resultados simulados</small></article>
      <article className="section-stat"><span>Fallidas</span><strong>00</strong><small>Sin errores en la demo</small></article>
      <article className="section-stat"><span>Última ejecución</span><strong className="stat-date">03:15</strong><small>Hora ficticia · hoy</small></article>
    </div>
    <section className="panel detail-panel">
      <div className="panel-heading"><div><h2>Historial de copias</h2><p>Los tamaños, fechas y destinos son inventados.</p></div><span className="subtle-label">HISTORIAL DEMO</span></div>
      <div className="table-scroll"><table className="detail-table"><thead><tr><th>TAREA</th><th>DESTINO</th><th>FECHA</th><th>TAMAÑO</th><th>RESULTADO</th></tr></thead><tbody>
        {backupJobs.map(job => <tr key={job.name}><td><div className="table-primary"><Archive size={15}/><strong>{job.name}</strong></div></td><td>{job.target}</td><td>{job.date}</td><td>{job.size}</td><td><span className="backup-success"><CheckCircle2 size={13}/>{job.state}</span></td></tr>)}
      </tbody></table></div>
      <div className="notice-strip"><ShieldCheck size={16}/><span>Esta pantalla no ejecuta, programa ni restaura copias de seguridad.</span></div>
    </section>
  </>
}

function SmartHomeView() {
  const [states, setStates] = useState(() => smartHome.map(device => device.active))
  const icons = [Lightbulb, Thermometer, Wifi]
  return <>
    <PageHeader icon={House} title="Domótica" description="Vista de ejemplo de dispositivos y estados del hogar." tag="HOGAR CONECTADO" />
    <div className="section-stat-grid">
      <article className="section-stat"><span>Dispositivos</span><strong>{smartHome.length.toString().padStart(2,'0')}</strong><small>Dispositivos ficticios</small></article>
      <article className="section-stat"><span>Activos en demo</span><strong>{states.filter(Boolean).length.toString().padStart(2,'0')}</strong><small>Estado local de la interfaz</small></article>
      <article className="section-stat"><span>Estancias</span><strong>03</strong><small>Distribución de muestra</small></article>
      <article className="section-stat"><span>Integración</span><strong>Mock</strong><small>Sin conexión domótica</small></article>
    </div>
    <section className="panel detail-panel">
      <div className="panel-heading"><div><h2>Dispositivos</h2><p>Los controles solo cambian el estado visual de esta demo.</p></div><span className="subtle-label">SIMULACIÓN LOCAL</span></div>
      <div className="device-grid">{smartHome.map((device, index) => {
        const Icon = icons[index % icons.length]
        return <article className="device-card" key={device.device}>
          <div className="device-card-head"><span className="device-large-icon"><Icon size={22}/></span><span className={`device-state ${states[index] ? 'device-state--on' : ''}`}>{states[index] ? 'Activo' : 'Inactivo'}</span></div>
          <small>{device.room}</small><h3>{device.device}</h3><p>{device.value} · {device.detail}</p>
          <button className={`demo-toggle ${states[index] ? 'demo-toggle--on' : ''}`} aria-pressed={states[index]} onClick={() => setStates(current => current.map((value,i) => i === index ? !value : value))}>
            <span />{states[index] ? 'Desactivar en demo' : 'Activar en demo'}
          </button>
        </article>
      })}</div>
      <div className="notice-strip"><Zap size={16}/><span>Los cambios no se envían a ningún dispositivo ni sistema real.</span></div>
    </section>
  </>
}

function EventsView() {
  return <>
    <PageHeader icon={Activity} title="Eventos" description="Cronología de actividad y avisos generados para la demostración." tag="OBSERVABILIDAD" />
    <div className="section-stat-grid">
      <article className="section-stat"><span>Eventos mostrados</span><strong>{events.length.toString().padStart(2,'0')}</strong><small>Registros de muestra</small></article>
      <article className="section-stat"><span>Informativos</span><strong>02</strong><small>Actividad normal</small></article>
      <article className="section-stat"><span>Avisos</span><strong>01</strong><small>Severidad baja simulada</small></article>
      <article className="section-stat"><span>Críticos</span><strong>00</strong><small>Sin alertas críticas demo</small></article>
    </div>
    <section className="panel detail-panel">
      <div className="panel-heading"><div><h2>Registro de eventos</h2><p>Mensajes y marcas temporales completamente ficticios.</p></div><span className="subtle-label">ÚLTIMOS EVENTOS</span></div>
      <div className="event-timeline">{events.map(event => <article className="timeline-item" key={event.time}>
        <span className={`timeline-marker timeline-marker--${event.tone}`}>{event.tone === 'warn' ? <CircleAlert size={14}/> : <CheckCircle2 size={14}/>}</span>
        <div className="timeline-copy"><div><strong>{event.title}</strong><time>{event.time}</time></div><p>{event.description}</p><small>Origen: sistema de demostración</small></div>
      </article>)}</div>
    </section>
  </>
}

export default function SectionViews({ section }: { section: Section }) {
  switch (section) {
    case 'Infraestructura': return <InfrastructureView />
    case 'Servicios': return <ServicesView />
    case 'Backups': return <BackupsView />
    case 'Domótica': return <SmartHomeView />
    case 'Eventos': return <EventsView />
  }
}
