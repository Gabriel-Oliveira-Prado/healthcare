import { expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Campaigns from './Campaigns'
import HealthContent from './health/HealthContent'

it('filtra campanhas, abre detalhes e oferece o destino de cada ação', async () => {
  const user = userEvent.setup()
  render(<Campaigns />)
  expect(screen.getAllByRole('article')).toHaveLength(2)
  await user.click(screen.getByRole('button', { name: 'Prevenção' }))
  expect(screen.queryByText('Dia da caderneta')).toBeNull()
  await user.click(screen.getByText('Sobre a ação'))
  expect(screen.getByText(/O encontro demonstrativo/).closest('details')?.open).toBe(true)
  expect(screen.getByRole('link', { name: 'Ver conteúdos de saúde' }).getAttribute('href')).toBe('#/conteudos')
  await user.click(screen.getByRole('button', { name: 'Vacinação' }))
  expect(screen.getByRole('link', { name: 'Localizar uma unidade' }).getAttribute('href')).toBe('#/unidades')
  await user.click(screen.getByRole('button', { name: 'Todas' }))
  expect(screen.getAllByRole('article')).toHaveLength(2)
})

it('permite explorar uma categoria da biblioteca, seguir um tema relacionado e voltar', async () => {
  const user = userEvent.setup()
  render(<HealthContent />)
  await user.click(screen.getByRole('button', { name: /Alimentação e Nutrição/ }))
  expect(screen.getByRole('heading', { name: 'A importância da hidratação' })).toBeTruthy()
  await user.click(screen.getByRole('button', { name: 'Saúde Mental' }))
  expect(screen.getByRole('heading', { name: 'Sono e saúde mental' })).toBeTruthy()
  await user.click(screen.getByRole('button', { name: 'Todos os conteúdos' }))
  expect(screen.getByRole('heading', { name: 'Conteúdos de Saúde' })).toBeTruthy()
})
