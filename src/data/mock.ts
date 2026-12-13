// All values in this file are invented demonstration data.
// Never replace these with live HomLab values while this repository is public.

export type ServiceState = 'online' | 'warning' | 'offline'

export const infrastructure = [
  { id: 'node-demo-01', name: 'Compute Node', role: 'Virtualization host', state: 'online' as ServiceState, cpu: 24, memory: 61, storage: 42, temperature: 48 },
  { id: 'vm-demo-02', name: 'App Server', role: 'Application workload', state: 'online' as ServiceState, cpu: 18, memory: 54, storage: 37, temperature: 43 },
  { id: 'nas-demo-03', name: 'Storage Node', role: 'Backup repository', state: 'warning' as ServiceState, cpu: 8, memory: 72, storage: 81, temperature: 39 },
]

export const services = [
  { name: 'Web Gateway', detail: 'Reverse proxy', state: 'online' as ServiceState, latency: '18 ms' },
  { name: 'Database', detail: 'Relational storage', state: 'online' as ServiceState, latency: '4 ms' },
  { name: 'Metrics Collector', detail: 'Telemetry pipeline', state: 'online' as ServiceState, latency: '—' },
  { name: 'Backup Scheduler', detail: 'Scheduled snapshots', state: 'warning' as ServiceState, latency: 'Last run delayed' },
]

export const resourceHistory = [
  { time: '00:00', cpu: 16, memory: 48 },
  { time: '04:00', cpu: 12, memory: 46 },
  { time: '08:00', cpu: 22, memory: 52 },
  { time: '12:00', cpu: 31, memory: 58 },
  { time: '16:00', cpu: 24, memory: 61 },
  { time: '20:00', cpu: 19, memory: 55 },
  { time: 'Ahora', cpu: 24, memory: 61 },
]

export const backupJobs = [
  { name: 'System snapshot', target: 'Storage Node', date: 'Hoy · 03:15', size: '2.4 GB', state: 'Completado' },
  { name: 'Application data', target: 'Backup vault', date: 'Ayer · 23:40', size: '860 MB', state: 'Completado' },
  { name: 'Configuration archive', target: 'Backup vault', date: 'Ayer · 23:35', size: '42 MB', state: 'Completado' },
]

export const events = [
  { time: '16:42', title: 'Comprobación de servicios completada', description: 'Todos los servicios principales responden.', tone: 'good' },
  { time: '15:18', title: 'Uso de almacenamiento elevado', description: 'Storage Node ha superado el umbral de aviso ficticio.', tone: 'warn' },
  { time: '12:05', title: 'Copia de seguridad completada', description: 'System snapshot · 2.4 GB.', tone: 'good' },
  { time: '09:30', title: 'Mantenimiento programado', description: 'Tarea de mantenimiento de demostración.', tone: 'neutral' },
]

export const smartHome = [
  { room: 'Salón', device: 'Luz principal', value: 'Encendida', detail: '72 %', active: true },
  { room: 'Dormitorio', device: 'Climatización', value: 'Auto', detail: '21 °C', active: true },
  { room: 'Entrada', device: 'Sensor de movimiento', value: 'Sin movimiento', detail: 'Hace 18 min', active: false },
]
