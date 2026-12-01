import { useState } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button, Dialog, type DialogProps } from '@/components'

// Tests de lógica de Dialog: lo que hace cada prop y cada estado de
// contracts/dialog.json. El foco y la tecla Esc con el teclado se prueban en
// Storybook; aquí se prueba que el componente responde a cada forma de cerrarse.

/** El <dialog>, abierto o no (cerrado, el navegador lo oculta del árbol accesible). */
const dialogElement = () => document.querySelector('dialog')!

function renderDialog(props: Partial<DialogProps> = {}) {
  const onClose = vi.fn()
  const utils = render(<Dialog open heading="¿Borrar la cita?" onClose={onClose} {...props} />)
  return { onClose, ...utils }
}

describe('Dialog', () => {
  describe('open', () => {
    it('con open, se abre como modal (showModal)', () => {
      const showModal = vi.spyOn(HTMLDialogElement.prototype, 'showModal')
      renderDialog()
      expect(showModal).toHaveBeenCalledTimes(1)
      expect(dialogElement().open).toBe(true)
      showModal.mockRestore()
    })

    it('sin open, está cerrado', () => {
      renderDialog({ open: false })
      expect(dialogElement().open).toBe(false)
    })

    it('al pasar open a false, se cierra; al volver a true, se abre', () => {
      const onClose = vi.fn()
      const { rerender } = render(<Dialog open heading="Título" onClose={onClose} />)
      rerender(<Dialog open={false} heading="Título" onClose={onClose} />)
      expect(dialogElement().open).toBe(false)
      rerender(<Dialog open heading="Título" onClose={onClose} />)
      expect(dialogElement().open).toBe(true)
      // Cerrarlo desde open no cuenta como que la persona lo haya pedido
      expect(onClose).not.toHaveBeenCalled()
    })
  })

  describe('onClose', () => {
    it('se llama con el botón de cerrar («Cerrar»)', async () => {
      const { onClose } = renderDialog()
      await userEvent.click(screen.getByRole('button', { name: 'Cerrar' }))
      expect(onClose).toHaveBeenCalledTimes(1)
    })

    it('se llama con Esc (el aviso «cancel» del navegador), y el diálogo no se cierra solo', () => {
      const { onClose } = renderDialog()
      const cancel = new Event('cancel', { cancelable: true })
      dialogElement().dispatchEvent(cancel)
      expect(onClose).toHaveBeenCalledTimes(1)
      // Se impide el cierre del navegador: manda open
      expect(cancel.defaultPrevented).toBe(true)
      expect(dialogElement().open).toBe(true)
    })

    it('se llama con un clic que empieza y acaba en la capa de detrás', () => {
      const { onClose } = renderDialog()
      fireEvent.pointerDown(dialogElement())
      fireEvent.click(dialogElement())
      expect(onClose).toHaveBeenCalledTimes(1)
    })

    it('no se llama con un clic dentro del diálogo', async () => {
      const { onClose } = renderDialog({ description: 'Texto' })
      await userEvent.click(screen.getByText('Texto'))
      expect(onClose).not.toHaveBeenCalled()
    })

    it('no se llama si el clic empezó dentro y acabó en la capa (por ejemplo, al seleccionar texto)', () => {
      const { onClose } = renderDialog({ description: 'Texto' })
      fireEvent.pointerDown(screen.getByText('Texto'))
      fireEvent.click(dialogElement())
      expect(onClose).not.toHaveBeenCalled()
    })

    it('se llama si algo cierra el diálogo por otra vía (por ejemplo, method="dialog")', () => {
      const { onClose } = renderDialog()
      dialogElement().close()
      expect(onClose).toHaveBeenCalledTimes(1)
    })

    it('con open y onClose juntos, el diálogo se cierra de verdad', async () => {
      function Example() {
        const [open, setOpen] = useState(true)
        return <Dialog open={open} onClose={() => setOpen(false)} heading="Título" />
      }
      render(<Example />)
      await userEvent.click(screen.getByRole('button', { name: 'Cerrar' }))
      expect(dialogElement().open).toBe(false)
    })
  })

  it('heading es un h2 y el nombre del diálogo (aria-labelledby)', () => {
    renderDialog()
    const heading = screen.getByRole('heading', { level: 2, name: '¿Borrar la cita?' })
    expect(dialogElement()).toHaveAttribute('aria-labelledby', heading.id)
    expect(screen.getByRole('dialog', { name: '¿Borrar la cita?' })).toBe(dialogElement())
  })

  it('description se lee al abrirlo (aria-describedby); sin ella, no hay aria-describedby', () => {
    const { unmount } = renderDialog({ description: 'No se puede deshacer.' })
    expect(dialogElement()).toHaveAccessibleDescription('No se puede deshacer.')
    unmount()
    renderDialog()
    expect(dialogElement()).not.toHaveAttribute('aria-describedby')
  })

  it('children es el contenido y footer los botones de abajo, en ese orden', () => {
    renderDialog({
      children: <p>Dentista, martes 24</p>,
      footer: (
        <>
          <Button variant="secondary">Cancelar</Button>
          <Button variant="error">Borrar</Button>
        </>
      ),
    })
    const content = screen.getByText('Dentista, martes 24')
    const footer = screen.getByRole('button', { name: 'Borrar' }).parentElement!
    expect(content.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(footer).toHaveClass('justify-end')
  })

  it.each([
    ['sm', 'max-w-sm'],
    ['md', 'max-w-md'],
    ['lg', 'max-w-lg'],
  ] as const)('size="%s" cambia el ancho máximo', (size, width) => {
    renderDialog({ size })
    expect(dialogElement()).toHaveClass(width)
  })

  it('usa sus tokens: fondo, capa de detrás, radio y sombra', () => {
    renderDialog()
    expect(dialogElement()).toHaveClass(
      'bg-dialog-background-neutral',
      'backdrop:bg-dialog-background-neutral-overlay',
      'rounded-dialog-radius',
      'shadow-dialog-elevation',
    )
  })

  it('pasa id y className al <dialog>', () => {
    renderDialog({ id: 'borrar', className: 'mt-4' })
    expect(dialogElement()).toHaveAttribute('id', 'borrar')
    expect(dialogElement()).toHaveClass('mt-4')
    expect(screen.getByRole('heading')).toHaveAttribute('id', 'borrar-heading')
  })
})
