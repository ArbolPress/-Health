import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { IconCalendarCheck } from '@tabler/icons-react'
import { describe, expect, it, vi } from 'vitest'
import { Button, Toast } from '@/components'

// Tests de lógica de Toast: lo que hace cada prop de contracts/toast.json. Toast no
// tiene estados. El teclado y la accesibilidad se prueban en Storybook.

/** El icono principal del aviso (el primero). */
const mainIcon = (toast: HTMLElement) => toast.querySelector('svg')!

describe('Toast', () => {
  it('heading es el título del aviso', () => {
    render(<Toast heading="Cita guardada" />)
    expect(screen.getByText('Cita guardada')).toHaveClass('text-toast-title')
  })

  it('description se muestra debajo del título', () => {
    render(<Toast heading="Cita guardada" description="Martes 24 a las 10:30" />)
    const description = screen.getByText('Martes 24 a las 10:30')
    expect(description).toHaveClass('text-toast-text-neutral-subtle')
    expect(screen.getByText('Cita guardada').nextElementSibling).toBe(description)
  })

  it.each([
    ['neutral', 'status', 'tabler-icon-bell', 'text-toast-icon-neutral'],
    ['info', 'status', 'tabler-icon-info-circle', 'text-toast-icon-info'],
    ['success', 'status', 'tabler-icon-circle-check', 'text-toast-icon-success'],
    ['warning', 'alert', 'tabler-icon-alert-triangle', 'text-toast-icon-warning'],
    ['error', 'alert', 'tabler-icon-alert-circle', 'text-toast-icon-error'],
  ] as const)('variant="%s": role %s, su icono (%s) y su color', (variant, role, icon, color) => {
    render(<Toast variant={variant} heading="Aviso" />)
    const toast = screen.getByRole(role)
    expect(mainIcon(toast)).toHaveClass(icon, color)
    expect(mainIcon(toast)).toHaveAttribute('aria-hidden', 'true')
  })

  it('por defecto es neutral (role status)', () => {
    render(<Toast heading="Tienes un mensaje" />)
    expect(mainIcon(screen.getByRole('status'))).toHaveClass('tabler-icon-bell')
  })

  it('iconStart cambia el icono, pero mantiene el color de su variante', () => {
    render(<Toast variant="success" heading="Cita guardada" iconStart={IconCalendarCheck} />)
    expect(mainIcon(screen.getByRole('status'))).toHaveClass('tabler-icon-calendar-check', 'text-toast-icon-success')
  })

  it('actions pone sus botones debajo del texto', () => {
    render(<Toast heading="Nota borrada" actions={<Button size="sm">Deshacer</Button>} />)
    const actions = screen.getByRole('button', { name: 'Deshacer' }).parentElement!
    expect(actions.previousElementSibling).toHaveTextContent('Nota borrada')
  })

  describe('onClose', () => {
    it('sin onClose, no hay botón de cerrar', () => {
      render(<Toast heading="Cita guardada" />)
      expect(screen.queryByRole('button')).not.toBeInTheDocument()
    })

    it('con onClose, hay un botón «Cerrar aviso» que lo llama', async () => {
      const onClose = vi.fn()
      render(<Toast heading="Cita guardada" onClose={onClose} />)
      await userEvent.click(screen.getByRole('button', { name: 'Cerrar aviso' }))
      expect(onClose).toHaveBeenCalledTimes(1)
    })

    it('no se cierra solo: sigue ahí pasado un rato', () => {
      vi.useFakeTimers()
      render(<Toast heading="Cita guardada" onClose={() => {}} />)
      vi.advanceTimersByTime(60_000)
      expect(screen.getByText('Cita guardada')).toBeInTheDocument()
      vi.useRealTimers()
    })
  })

  it('usa sus tokens: fondo, borde, radio y sombra', () => {
    render(<Toast heading="Aviso" />)
    expect(screen.getByRole('status')).toHaveClass(
      'bg-toast-background-neutral',
      'border-toast-border-neutral',
      'rounded-toast-radius',
      'shadow-toast-elevation',
    )
  })

  it('pasa className e id al contenedor', () => {
    render(<Toast heading="Aviso" id="aviso" className="mt-4" />)
    expect(screen.getByRole('status')).toHaveAttribute('id', 'aviso')
    expect(screen.getByRole('status')).toHaveClass('mt-4')
  })
})
