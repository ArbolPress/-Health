import { createRef } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { IconArrowRight, IconTrash } from '@tabler/icons-react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Button } from '@/components'

// Tests de lógica de Button: lo que hace cada prop y cada estado de
// contracts/button.json. El teclado y la accesibilidad se prueban en Storybook.

/** Iconos de Tabler dentro de un elemento, por su nombre (tabler-icon-<nombre>). */
const icons = (element: HTMLElement) =>
  [...element.querySelectorAll('svg')].map((svg) => [...svg.classList].find((c) => c.startsWith('tabler-icon-')))

afterEach(() => vi.restoreAllMocks())

describe('Button', () => {
  it('por defecto es primary, md y de tipo button (no envía formularios)', () => {
    render(<Button>Guardar</Button>)
    const button = screen.getByRole('button', { name: 'Guardar' })
    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveClass('bg-button-background-brand', 'h-10', 'px-button-padding-x')
  })

  it.each([
    ['primary', 'bg-button-background-brand'],
    ['secondary', 'border-button-border-neutral-strong'],
    ['ghost', 'text-button-text-brand'],
    ['error', 'bg-button-background-error'],
  ] as const)('variant="%s" usa sus tokens (%s)', (variant, token) => {
    render(<Button variant={variant}>Guardar</Button>)
    expect(screen.getByRole('button')).toHaveClass(token)
  })

  it.each([
    ['sm', 'h-8', 'size-button-icon-size-sm'],
    ['md', 'h-10', 'size-button-icon-size'],
    ['lg', 'h-12', 'size-button-icon-size-lg'],
  ] as const)('size="%s" cambia el alto y el tamaño del icono', (size, height, iconSize) => {
    render(
      <Button size={size} iconStart={IconTrash}>
        Borrar
      </Button>,
    )
    const button = screen.getByRole('button')
    expect(button).toHaveClass(height)
    expect(button.querySelector('svg')).toHaveClass(iconSize)
  })

  it('children es el texto y el nombre del botón', () => {
    render(<Button>Pedir cita</Button>)
    expect(screen.getByRole('button', { name: 'Pedir cita' })).toHaveTextContent('Pedir cita')
  })

  it('iconStart va delante del texto e iconEnd detrás, ocultos al lector de pantalla', () => {
    render(
      <Button iconStart={IconTrash} iconEnd={IconArrowRight}>
        Seguir
      </Button>,
    )
    const button = screen.getByRole('button')
    expect(icons(button)).toEqual(['tabler-icon-trash', 'tabler-icon-arrow-right'])
    expect(button.firstChild).toBe(button.querySelector('.tabler-icon-trash'))
    expect(button.lastChild).toBe(button.querySelector('.tabler-icon-arrow-right'))
    for (const svg of button.querySelectorAll('svg')) expect(svg).toHaveAttribute('aria-hidden', 'true')
  })

  it('solo con icono: es un círculo, su nombre es el aria-label y lo repite en title', () => {
    render(<Button iconStart={IconTrash} aria-label="Borrar cita" />)
    const button = screen.getByRole('button', { name: 'Borrar cita' })
    expect(button).toHaveClass('size-10')
    expect(button).not.toHaveClass('px-button-padding-x')
    expect(button).toHaveAttribute('title', 'Borrar cita')
  })

  it('title propio gana al aria-label en el botón con solo icono', () => {
    render(<Button iconStart={IconTrash} aria-label="Borrar cita" title="Borrar la cita del martes" />)
    expect(screen.getByRole('button')).toHaveAttribute('title', 'Borrar la cita del martes')
  })

  it('onClick se llama al pulsar', async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Guardar</Button>)
    await userEvent.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  describe('isLoading', () => {
    it('ignora los clics: onClick no se llama', async () => {
      const onClick = vi.fn()
      render(
        <Button isLoading onClick={onClick}>
          Guardar
        </Button>,
      )
      await userEvent.click(screen.getByRole('button'))
      expect(onClick).not.toHaveBeenCalled()
    })

    it('no envía el formulario', () => {
      const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault())
      render(
        <form onSubmit={onSubmit}>
          <Button type="submit" isLoading>
            Enviar
          </Button>
        </form>,
      )
      fireEvent.click(screen.getByRole('button'))
      expect(onSubmit).not.toHaveBeenCalled()
    })

    it('se marca como desactivado y ocupado (aria-disabled y aria-busy), sin el atributo disabled', () => {
      render(<Button isLoading>Guardar</Button>)
      const button = screen.getByRole('button')
      expect(button).toHaveAttribute('aria-disabled', 'true')
      expect(button).toHaveAttribute('aria-busy', 'true')
      // No se desactiva de verdad: así no pierde el foco del teclado al empezar a cargar
      expect(button).not.toBeDisabled()
    })

    it('el círculo que gira sustituye a iconStart; iconEnd se queda', () => {
      render(
        <Button isLoading iconStart={IconTrash} iconEnd={IconArrowRight}>
          Borrar
        </Button>,
      )
      expect(icons(screen.getByRole('button'))).toEqual(['tabler-icon-loader-2', 'tabler-icon-arrow-right'])
    })

    it('con texto, su nombre añade «Cargando»', () => {
      render(<Button isLoading>Guardar</Button>)
      expect(screen.getByRole('button', { name: 'Guardar Cargando' })).toBeInTheDocument()
    })

    it('con solo icono, su aria-label añade «, cargando»', () => {
      render(<Button isLoading iconStart={IconTrash} aria-label="Borrar cita" />)
      expect(screen.getByRole('button', { name: 'Borrar cita, cargando' })).toBeInTheDocument()
    })

    it('al terminar, vuelve a aceptar clics', async () => {
      const onClick = vi.fn()
      const { rerender } = render(
        <Button isLoading onClick={onClick}>
          Guardar
        </Button>,
      )
      rerender(<Button onClick={onClick}>Guardar</Button>)
      const button = screen.getByRole('button', { name: 'Guardar' })
      expect(button).not.toHaveAttribute('aria-busy')
      await userEvent.click(button)
      expect(onClick).toHaveBeenCalledTimes(1)
    })
  })

  it('disabled desactiva el botón: no se puede pulsar', async () => {
    const onClick = vi.fn()
    render(
      <Button disabled onClick={onClick}>
        Guardar
      </Button>,
    )
    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
    await userEvent.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('type="submit" envía el formulario', async () => {
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault())
    render(
      <form onSubmit={onSubmit}>
        <Button type="submit">Enviar</Button>
      </form>,
    )
    await userEvent.click(screen.getByRole('button'))
    expect(onSubmit).toHaveBeenCalledTimes(1)
  })

  it('fullWidth ocupa todo el ancho, salvo en el botón con solo icono', () => {
    render(
      <>
        <Button fullWidth>Guardar</Button>
        <Button fullWidth iconStart={IconTrash} aria-label="Borrar" />
      </>,
    )
    expect(screen.getByRole('button', { name: 'Guardar' })).toHaveClass('w-full')
    expect(screen.getByRole('button', { name: 'Borrar' })).not.toHaveClass('w-full')
  })

  it('pasa className y ref al <button>', () => {
    const ref = createRef<HTMLButtonElement>()
    render(
      <Button ref={ref} className="mt-4">
        Guardar
      </Button>,
    )
    expect(ref.current).toBe(screen.getByRole('button'))
    expect(ref.current).toHaveClass('mt-4')
  })

  it('mientras se desarrolla, avisa en la consola si se queda sin nombre', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    render(<Button iconStart={IconTrash} aria-label="" />)
    expect(error).toHaveBeenCalledWith(expect.stringContaining('DSHealth · Button sin nombre'))
  })
})
