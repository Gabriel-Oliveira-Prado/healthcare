import { useState, type FormEvent } from 'react'
import { useAuth } from '../auth/AuthContext'

const services = {
  Consulta: ['Clínica geral', 'Odontologia'],
  Exame: ['Hemograma', 'Ultrassonografia'],
}
const units = ['Unidade Escola Centro', 'Unidade Escola Sul']
const times = ['08:00', '09:30', '11:00', '14:00', '15:30']
type Booking = { type: keyof typeof services; specialty: string; unit: string; date: string; time: string }

function firstDate() {
  const next = new Date()
  next.setDate(next.getDate() + 1)
  return [next.getFullYear(), String(next.getMonth() + 1).padStart(2, '0'), String(next.getDate()).padStart(2, '0')].join('-')
}

function readBookings(key: string): Booking[] {
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(key) ?? '[]')
    return Array.isArray(saved) ? saved.filter(item =>
      item && Object.hasOwn(services, item.type) && typeof item.specialty === 'string'
      && units.includes(item.unit) && /^\d{4}-\d{2}-\d{2}$/.test(item.date) && times.includes(item.time)
    ) : []
  } catch {
    return []
  }
}

function Schedule({ accountId }: { accountId: string }) {
  const key = `healthcare.agenda.v1.${accountId}`
  const [bookings, setBookings] = useState(() => readBookings(key))
  const [type, setType] = useState<Booking['type']>('Consulta')
  const [specialty, setSpecialty] = useState('')
  const [unit, setUnit] = useState('')
  const [date, setDate] = useState('')
  const [showTimes, setShowTimes] = useState(false)
  const [time, setTime] = useState('')
  const [message, setMessage] = useState('')
  const earliest = firstDate()
  const available = times.filter(slot => !bookings.some(item => item.date === date && item.time === slot))

  function resetTimes() {
    setShowTimes(false)
    setTime('')
    setMessage('')
  }

  function save(next: Booking[], notice: string) {
    try {
      sessionStorage.setItem(key, JSON.stringify(next))
      setBookings(next)
      setMessage(notice)
      return true
    } catch {
      setMessage('O navegador não conseguiu salvar a alteração nesta aba. Tente novamente.')
      return false
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    if (!services[type].includes(specialty) || !units.includes(unit) || !date || date < firstDate()) {
      setMessage('Escolha o serviço, a unidade e uma data a partir de amanhã.')
      return
    }
    if (!showTimes) {
      setShowTimes(true)
      setMessage('')
      return
    }
    if (!available.includes(time)) {
      setMessage('Escolha um horário disponível.')
      return
    }
    const next = [...bookings, { type, specialty, unit, date, time }]
    next.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
    if (save(next, 'Agendamento de demonstração confirmado.')) {
      setTime('')
      setShowTimes(false)
    }
  }

  return <div className="portal-page">
    <header className="portal-page-heading">
      <h1>Agendamentos</h1>
      <p>Simule uma consulta ou um exame em uma unidade fictícia. A agenda fica salva nesta aba.</p>
    </header>
    <section className="portal-panel appointment-page-panel">
      <div className="panel-title"><span className="panel-icon"><i className="bi bi-calendar2-check" aria-hidden="true" /></span><h2>Agendar atendimento</h2></div>
      <form onSubmit={submit}>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label" htmlFor="appointment-type">Tipo de atendimento</label>
            <select className="form-select" id="appointment-type" value={type} onChange={event => { setType(event.target.value as Booking['type']); setSpecialty(''); resetTimes() }}>
              {Object.keys(services).map(item => <option key={item}>{item}</option>)}
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="appointment-specialty">Especialidade ou exame</label>
            <select required className="form-select" id="appointment-specialty" value={specialty} onChange={event => { setSpecialty(event.target.value); resetTimes() }}>
              <option value="">Selecione uma opção</option>
              {services[type].map(item => <option key={item}>{item}</option>)}
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="appointment-unit">Unidade</label>
            <select required className="form-select" id="appointment-unit" value={unit} onChange={event => { setUnit(event.target.value); resetTimes() }}>
              <option value="">Selecione uma unidade</option>
              {units.map(item => <option key={item}>{item}</option>)}
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="appointment-date">Data desejada</label>
            <input required className="form-control" id="appointment-date" type="date" min={earliest} value={date} onChange={event => { setDate(event.target.value); resetTimes() }} />
          </div>
        </div>
        {showTimes && <fieldset className="my-4">
          <legend className="fs-6 fw-semibold">Horários disponíveis</legend>
          <div className="d-flex flex-wrap gap-3">
            {available.map(slot => <label className="d-flex align-items-center gap-1" key={slot}>
              <input required type="radio" name="horario" value={slot} checked={time === slot} onChange={() => setTime(slot)} /> {slot}
            </label>)}
            {!available.length && <p>Todos os horários desta data já estão na sua agenda. Escolha outro dia.</p>}
          </div>
        </fieldset>}
        <div className="panel-actions">
          <button type="submit" disabled={showTimes && !available.length} className="btn portal-primary-button">{showTimes ? 'Confirmar agendamento' : 'Ver horários'}</button>
        </div>
      </form>
      <p role="status" className="mb-0 mt-3">{message}</p>
    </section>
    <section className="portal-panel appointment-page-panel mt-3" aria-label="Minha agenda">
      <h2 className="h5">Minha agenda</h2>
      {bookings.length === 0 ? <p className="mb-0">Você ainda não tem agendamentos nesta aba.</p> :
        <ul className="list-unstyled mb-0">{bookings.map(item =>
          <li key={item.date + item.time} className="d-flex flex-wrap justify-content-between align-items-center gap-2 border-top py-3">
            <div><strong>{item.specialty}</strong><br />{item.unit} · {item.date.split('-').reverse().join('/')} às {item.time}</div>
            <button type="button" className="btn btn-outline-secondary btn-sm" aria-label={`Cancelar ${item.specialty} às ${item.time}`} onClick={() => save(bookings.filter(other => other !== item), 'Agendamento cancelado.')}>Cancelar</button>
          </li>
        )}</ul>}
    </section>
  </div>
}

export default function Appointments() {
  const { user } = useAuth()
  return user && <Schedule key={user.id} accountId={user.id} />
}
