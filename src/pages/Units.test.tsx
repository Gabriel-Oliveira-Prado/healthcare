import type { ReactNode } from 'react'
import { afterEach, expect, it, vi } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Units from './Units'

type MapEvents = { moveend?: () => void }
const map = vi.hoisted(() => ({
  flyTo: vi.fn(),
  getCenter: vi.fn(() => ({ lat: Number(-3.7305), lng: Number(-38.5218) })),
  getBounds: vi.fn(() => ({
    getSouth: () => Number(-3.75), getWest: () => Number(-38.55), getNorth: () => Number(-3.71), getEast: () => Number(-38.49),
  })),
}))
const mapEvents = vi.hoisted(() => ({ current: null as MapEvents | null }))
vi.mock('react-leaflet', () => ({
  MapContainer: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  CircleMarker: () => null, Popup: () => null, TileLayer: () => null,
  useMap: () => map,
  useMapEvents: (events: MapEvents) => { mapEvents.current = events; return map },
}))
afterEach(() => {
  vi.unstubAllGlobals()
  map.getCenter.mockReturnValue({ lat: Number(-3.7305), lng: Number(-38.5218) })
  map.getBounds.mockReturnValue({
    getSouth: () => Number(-3.75), getWest: () => Number(-38.55), getNorth: () => Number(-3.71), getEast: () => Number(-38.49),
  })
  mapEvents.current = null
})

function queryFromBody(body: BodyInit | null | undefined) {
  return body instanceof URLSearchParams ? body.get('data') : null
}

it('pesquisa o nome sem acentos, filtra o tipo, centraliza e trata a busca vazia', async () => {
  const elements = [
    { type: 'node', id: 1, lat: -3.731, lon: -38.52, tags: { name: 'Farmácia Escola', amenity: 'pharmacy' } },
    { type: 'way', id: 2, center: { lat: -3.72, lon: -38.51 }, tags: { name: 'Hospital Escola', amenity: 'hospital' } },
  ]
  const fetchPlaces = vi.fn(async (_input: RequestInfo | URL, _init?: RequestInit) => Response.json({ elements }))
  vi.stubGlobal('fetch', fetchPlaces)
  const user = userEvent.setup()
  render(<Units />)
  await screen.findByRole('button', { name: /Farmácia Escola/ })
  expect(queryFromBody(fetchPlaces.mock.calls[0][1]?.body)).toContain('(-3.75000,-38.55000,-3.71000,-38.49000)')
  expect(queryFromBody(fetchPlaces.mock.calls[0][1]?.body)).not.toContain('around:')

  await act(async () => {
    map.getCenter.mockReturnValue({ lat: -3.72, lng: -38.51 })
    map.getBounds.mockReturnValue({
      getSouth: () => Number(-3.74), getWest: () => Number(-38.54), getNorth: () => Number(-3.70), getEast: () => Number(-38.48),
    })
    mapEvents.current?.moveend?.()
  })
  await user.click(screen.getByRole('button', { name: 'Buscar nesta área' }))
  await screen.findByRole('button', { name: /Farmácia Escola/ })
  expect(queryFromBody(fetchPlaces.mock.calls[1][1]?.body)).toContain('(-3.74000,-38.54000,-3.70000,-38.48000)')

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
