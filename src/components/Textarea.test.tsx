import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Textarea } from '@/components'

// Tests de lógica de Textarea: lo que hace cada prop y cada estado de
// contracts/textarea.json. El teclado y la accesibilidad se prueban en Storybook.

afterEach(() => vi.restoreAllMocks())

describe('Textarea', () => {
  it('label es el título visible y el nombre del campo, que es un <textarea>', () => {
    render(<Textarea label="Notas de la consulta" />)
    expect(screen.getByLabelText('Notas de la consulta').tagName).toBe('TEXTAREA')
    expect(screen.getByRole('textbox', { name: 'Notas de la consulta' })).toBeInTheDocument()
  })

  it('por defecto tiene 4 líneas, y rows lo cambia', () => {
    render(
      <>
        <Textarea label="Notas" />
        <Textarea label="Motivo" rows={2} />
      </>,
    )
    expect(screen.getByLabelText('Notas')).toHaveAttribute('rows', '4')
    expect(screen.getByLabelText('Motivo')).toHaveAttribute('rows', '2')
  })

  it('description se muestra debajo y queda unida al campo (aria-describedby)', () => {
    render(<Textarea label="Notas" description="Solo lo verás tú" />)
    expect(screen.getByLabelText('Notas')).toHaveAccessibleDescription('Solo lo verás tú')
  })

  describe('invalid', () => {
    it('marca el campo como no válido y pone el borde de error', () => {
      render(<Textarea label="Motivo" invalid />)
      const field = screen.getByLabelText('Motivo')
      expect(field).toHaveAttribute('aria-invalid', 'true')
      expect(field).toHaveClass('border-textarea-border-error')
    })

    it('con errorMessage, el error sustituye a la ayuda, lleva icono y queda unido al campo', () => {
      render(<Textarea label="Motivo" description="Ayuda" invalid errorMessage="Escribe el motivo" />)
      const field = screen.getByLabelText('Motivo')
      expect(field).toHaveAccessibleDescription('Escribe el motivo')
      expect(screen.queryByText('Ayuda')).not.toBeInTheDocument()
      const message = screen.getByText('Escribe el motivo')
      expect(message).toHaveClass('text-textarea-text-error')
      expect(message.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    })

    it('errorMessage sin invalid no se muestra', () => {
      render(<Textarea label="Motivo" errorMessage="Escribe el motivo" />)
      expect(screen.queryByText('Escribe el motivo')).not.toBeInTheDocument()
      expect(screen.getByLabelText('Motivo')).toHaveClass('border-textarea-border-neutral-strong')
    })
  })

  it.each([
    ['sm', 'py-textarea-padding-y-sm', 'text-textarea'],
    ['md', 'py-textarea-padding-y', 'text-textarea'],
    ['lg', 'py-textarea-padding-y-lg', 'text-textarea-lg'],
  ] as const)('size="%s" cambia el espacio interior y el texto', (size, padding, text) => {
    render(<Textarea label="Notas" size={size} />)
    expect(screen.getByLabelText('Notas')).toHaveClass(padding, text)
  })

  it('required hace el campo obligatorio y muestra un asterisco oculto al lector de pantalla', () => {
    render(<Textarea label="Motivo" required />)
    // El asterisco no forma parte del nombre: el campo se sigue llamando «Motivo»
    expect(screen.getByRole('textbox', { name: 'Motivo' })).toBeRequired()
    expect(screen.getByText('*')).toHaveAttribute('aria-hidden', 'true')
  })

  it('disabled desactiva el campo: no se puede escribir', async () => {
    render(<Textarea label="Notas" disabled />)
    const field = screen.getByLabelText('Notas')
    expect(field).toBeDisabled()
    await userEvent.type(field, 'Hola')
    expect(field).toHaveValue('')
  })

  it('se escriben varias líneas, y onChange se llama con cada tecla', async () => {
    const onChange = vi.fn()
    render(<Textarea label="Notas" onChange={onChange} />)
    await userEvent.type(screen.getByLabelText('Notas'), 'Bien{Enter}Ok')
    expect(screen.getByLabelText('Notas')).toHaveValue('Bien\nOk')
    // B, i, e, n, Enter, O y k: 7 pulsaciones
    expect(onChange).toHaveBeenCalledTimes(7)
  })

  it('maxLength limita los caracteres', async () => {
    render(<Textarea label="Notas" maxLength={5} />)
    await userEvent.type(screen.getByLabelText('Notas'), 'Revisión anual')
    expect(screen.getByLabelText('Notas')).toHaveValue('Revis')
  })

  it('value, defaultValue y placeholder llegan al <textarea>', () => {
    render(
      <>
        <Textarea label="Notas" defaultValue="Tensión bien" />
        <Textarea label="Motivo" value="Revisión" readOnly />
        <Textarea label="Cómo estás" placeholder="Cuéntalo" />
      </>,
    )
    expect(screen.getByLabelText('Notas')).toHaveValue('Tensión bien')
    expect(screen.getByLabelText('Motivo')).toHaveValue('Revisión')
    expect(screen.getByLabelText('Cómo estás')).toHaveAttribute('placeholder', 'Cuéntalo')
  })

  it('className va al contenedor, ref al <textarea> e id une título y campo', () => {
    const ref = createRef<HTMLTextAreaElement>()
    const { container } = render(<Textarea label="Notas" id="notas" ref={ref} className="mt-4" />)
    expect(ref.current).toBe(screen.getByLabelText('Notas'))
    expect(ref.current).toHaveAttribute('id', 'notas')
    expect(container.firstChild).toHaveClass('mt-4')
  })

  it('mientras se desarrolla, avisa en la consola si el label está vacío', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    render(<Textarea label="" />)
    expect(error).toHaveBeenCalledWith(expect.stringContaining('DSHealth · Textarea sin nombre'))
  })
})
