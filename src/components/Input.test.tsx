import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { IconSearch } from '@tabler/icons-react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Input } from '@/components'

// Tests de lógica de Input: lo que hace cada prop y cada estado de
// contracts/input.json. El teclado y la accesibilidad se prueban en Storybook.

/** La caja que rodea al campo: lleva el borde, el fondo y el tamaño. */
const box = (field: HTMLElement) => field.parentElement!

afterEach(() => vi.restoreAllMocks())

describe('Input', () => {
  it('label es el título visible y el nombre del campo', () => {
    render(<Input label="Correo electrónico" />)
    const field = screen.getByLabelText('Correo electrónico')
    expect(field.tagName).toBe('INPUT')
    expect(screen.getByText('Correo electrónico').tagName).toBe('LABEL')
  })

  it('une el título al campo con el id que se pasa', () => {
    render(<Input label="Nombre" id="nombre" />)
    expect(screen.getByLabelText('Nombre')).toHaveAttribute('id', 'nombre')
  })

  it('description se muestra debajo y queda unida al campo (aria-describedby)', () => {
    render(<Input label="Nombre" description="Como en tu tarjeta sanitaria" />)
    expect(screen.getByLabelText('Nombre')).toHaveAccessibleDescription('Como en tu tarjeta sanitaria')
  })

  it('sin description ni error, no hay mensaje ni aria-describedby', () => {
    render(<Input label="Nombre" />)
    expect(screen.getByLabelText('Nombre')).not.toHaveAttribute('aria-describedby')
  })

  describe('invalid', () => {
    it('marca el campo como no válido y pone el borde de error', () => {
      render(<Input label="Correo" invalid />)
      const field = screen.getByLabelText('Correo')
      expect(field).toHaveAttribute('aria-invalid', 'true')
      expect(box(field)).toHaveClass('border-input-border-error')
    })

    it('con errorMessage, el error sustituye a la ayuda y queda unido al campo', () => {
      render(<Input label="Correo" description="Te escribiremos aquí" invalid errorMessage="Introduce un correo válido" />)
      const field = screen.getByLabelText('Correo')
      expect(field).toHaveAccessibleDescription('Introduce un correo válido')
      expect(screen.queryByText('Te escribiremos aquí')).not.toBeInTheDocument()
      expect(screen.getByText('Introduce un correo válido')).toHaveClass('text-input-text-error')
    })

    it('el mensaje de error lleva un icono oculto al lector de pantalla', () => {
      render(<Input label="Correo" invalid errorMessage="Introduce un correo válido" />)
      const icon = screen.getByText('Introduce un correo válido').querySelector('svg')
      expect(icon).toHaveClass('tabler-icon-alert-circle')
      expect(icon).toHaveAttribute('aria-hidden', 'true')
    })

    it('errorMessage sin invalid no se muestra', () => {
      render(<Input label="Correo" description="Te escribiremos aquí" errorMessage="Introduce un correo válido" />)
      expect(screen.queryByText('Introduce un correo válido')).not.toBeInTheDocument()
      expect(screen.getByLabelText('Correo')).not.toHaveAttribute('aria-invalid')
      expect(screen.getByLabelText('Correo')).toHaveAccessibleDescription('Te escribiremos aquí')
    })

    it('al quitar invalid, vuelve la ayuda', () => {
      const { rerender } = render(<Input label="Correo" description="Ayuda" invalid errorMessage="Error" />)
      rerender(<Input label="Correo" description="Ayuda" errorMessage="Error" />)
      expect(screen.getByLabelText('Correo')).toHaveAccessibleDescription('Ayuda')
      expect(box(screen.getByLabelText('Correo'))).toHaveClass('border-input-border-neutral-strong')
    })
  })

  it('iconStart pone un icono delante del texto, oculto al lector de pantalla', () => {
    render(<Input label="Buscar" iconStart={IconSearch} />)
    const field = screen.getByLabelText('Buscar')
    const icon = box(field).querySelector('svg')
    expect(icon).toHaveClass('tabler-icon-search')
    expect(icon).toHaveAttribute('aria-hidden', 'true')
    expect(icon?.nextElementSibling).toBe(field)
  })

  it.each([
    ['sm', 'h-8', 'size-input-icon-size-sm', 'text-input'],
    ['md', 'h-10', 'size-input-icon-size', 'text-input'],
    ['lg', 'h-12', 'size-input-icon-size-lg', 'text-input-lg'],
  ] as const)('size="%s" cambia el alto, el icono y el texto', (size, height, iconSize, text) => {
    render(<Input label="Buscar" size={size} iconStart={IconSearch} />)
    const field = screen.getByLabelText('Buscar')
    expect(box(field)).toHaveClass(height)
    expect(box(field).querySelector('svg')).toHaveClass(iconSize)
    expect(field).toHaveClass(text)
  })

  it('required hace el campo obligatorio y muestra un asterisco oculto al lector de pantalla', () => {
    render(<Input label="Correo" required />)
    // El asterisco no forma parte del nombre: el campo se sigue llamando «Correo»
    expect(screen.getByRole('textbox', { name: 'Correo' })).toBeRequired()
    expect(screen.getByText('*')).toHaveAttribute('aria-hidden', 'true')
  })

  it('disabled desactiva el campo: no se puede escribir', async () => {
    const onChange = vi.fn()
    render(<Input label="Nombre" disabled onChange={onChange} />)
    const field = screen.getByLabelText('Nombre')
    expect(field).toBeDisabled()
    await userEvent.type(field, 'Ana')
    expect(field).toHaveValue('')
    expect(onChange).not.toHaveBeenCalled()
  })

  it('onChange se llama al escribir, y value / defaultValue fijan el texto', async () => {
    const onChange = vi.fn()
    render(
      <>
        <Input label="Nombre" onChange={onChange} />
        <Input label="Apellido" defaultValue="García" />
        <Input label="Ciudad" value="Madrid" readOnly />
      </>,
    )
    await userEvent.type(screen.getByLabelText('Nombre'), 'Ana')
    expect(onChange).toHaveBeenCalledTimes(3)
    expect(screen.getByLabelText('Nombre')).toHaveValue('Ana')
    expect(screen.getByLabelText('Apellido')).toHaveValue('García')
    expect(screen.getByLabelText('Ciudad')).toHaveValue('Madrid')
  })

  it('pasa type y placeholder al <input>', () => {
    render(<Input label="Correo" type="email" placeholder="ana@ejemplo.com" />)
    const field = screen.getByLabelText('Correo')
    expect(field).toHaveAttribute('type', 'email')
    expect(field).toHaveAttribute('placeholder', 'ana@ejemplo.com')
  })

  it('className va al contenedor y ref al <input>', () => {
    const ref = createRef<HTMLInputElement>()
    const { container } = render(<Input label="Nombre" ref={ref} className="mt-4" />)
    expect(ref.current).toBe(screen.getByLabelText('Nombre'))
    expect(container.firstChild).toHaveClass('mt-4')
  })

  it('mientras se desarrolla, avisa en la consola si el label está vacío', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    render(<Input label="" />)
    expect(error).toHaveBeenCalledWith(expect.stringContaining('DSHealth · Input sin nombre'))
  })
})
