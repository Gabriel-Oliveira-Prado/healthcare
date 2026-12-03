import type { ReactNode } from 'react'
import { afterEach, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Units from './Units'

const map = vi.hoisted(() => ({ flyTo: vi.fn() }))
vi.mock('react-leaflet', () => ({
  MapContainer: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  CircleMarker: () => null, Popup: () => null, TileLayer: () => null,
  useMap: () => map, useMapEvents: () => map,
}))
afterEach(() => vi.unstubAllGlobals())

it('pesquisa o nome sem acentos, filtra o tipo, centraliza e trata a busca vazia', async () => {
  const elements = [
    { type: 'node', id: 1, lat: -3.731, lon: -38.52, tags: { name: 'Farmácia Escola', amenity: 'pharmacy' } },
    { type: 'way', id: 2, center: { lat: -3.72, lon: -38.51 }, tags: { name: 'Hospital Escola', amenity: 'hospital' } },
  ]
  vi.stubGlobal('fetch', vi.fn(async () => Response.json({ elements })))
  const user = userEvent.setup()
  render(<Units />)
  await screen.findByRole('button', { name: /Farmácia Escola/ })
  await user.click(screen.getByRole('button', { name: 'Hospitais' }))
  expect(screen.queryByRole('button', { name: /Farmácia Escola/ })).toBeNull()
  await user.click(screen.getByRole('button', { name: /Hospital Escola/ }))
  expect(map.flyTo).toHaveBeenCalledWith([-3.72, -38.51], 15)
  await user.click(screen.getByRole('button', { name: 'Todos' }))
  await user.type(screen.getByRole('searchbox', { name: 'Pesquisar pelo nome' }), 'farmacia')
  expect(screen.getByRole('button', { name: /Farmácia Escola/ })).toBeTruthy()
  await user.type(screen.getByRole('searchbox'), ' xyz')
  expect(screen.getByText(/Nenhum local corresponde/)).toBeTruthy()
})

it('usa a seleção local identificada em Fortaleza quando os dois serviços falham e permite tentar novamente', async () => {
  const fetchPlaces = vi.fn().mockResolvedValueOnce(Response.json({ remark: 'timeout' }))
    .mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce(Response.json({ elements: [] }))
  vi.stubGlobal('fetch', fetchPlaces)
  render(<Units />)
  await screen.findByText(/Consulta ao vivo indisponível/)
  expect(screen.getByRole('button', { name: /Posto de Saúde Paulo Marcelo/ })).toBeTruthy()
  await userEvent.click(screen.getByRole('button', { name: 'Buscar nesta área' }))
  await screen.findByText(/Nenhum local corresponde/)
  expect(screen.queryByText(/seleção salva/)).toBeNull()
})
