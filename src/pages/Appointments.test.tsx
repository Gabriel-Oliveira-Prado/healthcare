import { beforeEach, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Appointments from './Appointments'

const account = vi.hoisted(() => ({ id: 'conta-a' }))
vi.mock('../auth/AuthContext', () => ({ useAuth: () => ({ user: account }) }))
beforeEach(() => { sessionStorage.clear(); account.id = 'conta-a' })

it('valida o formulário, reserva um horário, separa as contas e permite cancelar', async () => {
  const user = userEvent.setup()
  const view = render(<Appointments />)
  await user.click(screen.getByRole('button', { name: 'Ver horários' }))
  expect(screen.queryByRole('radio')).toBeNull()
  await user.selectOptions(screen.getByLabelText('Tipo de atendimento'), 'Exame')
  expect(screen.queryByRole('option', { name: 'Odontologia' })).toBeNull()
  await user.selectOptions(screen.getByLabelText('Especialidade ou exame'), 'Hemograma')
  await user.selectOptions(screen.getByLabelText('Unidade'), 'Unidade Escola Sul')
  const date = screen.getByLabelText('Data desejada') as HTMLInputElement
  fireEvent.change(date, { target: { value: '2000-01-01' } })
  expect(date.checkValidity()).toBe(false)
  fireEvent.change(date, { target: { value: date.min } })
  await user.click(screen.getByRole('button', { name: 'Ver horários' }))
  await user.click(screen.getByLabelText('09:30'))
  await user.click(screen.getByRole('button', { name: 'Confirmar agendamento' }))
  expect(screen.getByRole('status').textContent).toMatch(/confirmado/)
  await user.click(screen.getByRole('button', { name: 'Ver horários' }))
  expect(screen.queryByLabelText('09:30')).toBeNull()
  account.id = 'conta-b'
  view.rerender(<Appointments />)
  expect(screen.queryByRole('button', { name: /Cancelar/ })).toBeNull()
  account.id = 'conta-a'
  view.rerender(<Appointments />)
  await user.click(screen.getByRole('button', { name: 'Cancelar Hemograma às 09:30' }))
  expect(screen.getByText('Você ainda não tem agendamentos nesta aba.')).toBeTruthy()
})
