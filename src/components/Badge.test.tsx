import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import { IconCheck } from '@tabler/icons-react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Badge } from '@/components'

// Tests de lógica de Badge: lo que hace cada prop de contracts/badge.json. Badge no
// tiene estados. La accesibilidad se prueba en Storybook.

afterEach(() => vi.restoreAllMocks())

describe('Badge', () => {
  it('children es el texto de la etiqueta', () => {
    render(<Badge>Pendiente</Badge>)
    expect(screen.getByText('Pendiente').tagName).toBe('SPAN')
  })

  it.each([
    ['neutral', 'bg-badge-background-neutral-subtle'],
    ['info', 'bg-badge-background-info-subtle'],
    ['success', 'bg-badge-background-success-subtle'],
    ['warning', 'bg-badge-background-warning-subtle'],
    ['error', 'bg-badge-background-error-subtle'],
  ] as const)('variant="%s" usa sus tokens (%s)', (variant, token) => {
    render(<Badge variant={variant}>Estado</Badge>)
    expect(screen.getByText('Estado')).toHaveClass(token)
  })

  it('por defecto es neutral y md', () => {
    render(<Badge>Estado</Badge>)
    expect(screen.getByText('Estado')).toHaveClass('bg-badge-background-neutral-subtle', 'h-6', 'text-badge')
  })

  it.each([
    ['sm', 'h-5', 'text-badge-sm', 'size-badge-icon-size-sm'],
    ['md', 'h-6', 'text-badge', 'size-badge-icon-size'],
  ] as const)('size="%s" cambia el alto, el texto y el icono', (size, height, text, iconSize) => {
    render(
      <Badge size={size} iconStart={IconCheck}>
        Hecho
      </Badge>,
    )
    const badge = screen.getByText('Hecho')
    expect(badge).toHaveClass(height, text)
    expect(badge.querySelector('svg')).toHaveClass(iconSize)
  })

  it('iconStart pone un icono del color de su variante, oculto al lector de pantalla', () => {
    render(
      <Badge variant="success" iconStart={IconCheck}>
        Hecho
      </Badge>,
    )
    const icon = screen.getByText('Hecho').querySelector('svg')
    expect(icon).toHaveClass('tabler-icon-check', 'text-badge-icon-success')
    expect(icon).toHaveAttribute('aria-hidden', 'true')
  })

  it('dot pone un punto del color de su variante, oculto al lector de pantalla', () => {
    render(
      <Badge variant="info" dot>
        Disponible
      </Badge>,
    )
    const dot = screen.getByText('Disponible').firstElementChild
    expect(dot).toHaveClass('bg-badge-icon-info')
    expect(dot).toHaveAttribute('aria-hidden', 'true')
  })

  it('con iconStart, dot no se muestra', () => {
    render(
      <Badge dot iconStart={IconCheck}>
        Hecho
      </Badge>,
    )
    const badge = screen.getByText('Hecho')
    expect(badge.children).toHaveLength(1)
    expect(badge.firstElementChild?.tagName.toLowerCase()).toBe('svg')
  })

  it('pasa className y ref al <span>', () => {
    const ref = createRef<HTMLSpanElement>()
    render(
      <Badge ref={ref} className="ml-2">
        Estado
      </Badge>,
    )
    expect(ref.current).toBe(screen.getByText('Estado'))
    expect(ref.current).toHaveClass('ml-2')
  })

  it('mientras se desarrolla, avisa en la consola si se queda sin texto', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    render(<Badge iconStart={IconCheck}>{''}</Badge>)
    expect(error).toHaveBeenCalledWith(expect.stringContaining('DSHealth · Badge sin nombre'))
  })
})
