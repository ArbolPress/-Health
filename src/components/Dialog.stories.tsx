import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconTrash } from '@tabler/icons-react'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { resetFocus, tabTo } from '../stories/teclado'
import { Button } from './Button'
import { Dialog, type DialogProps } from './Dialog'
import { Textarea } from './Textarea'

const meta = {
  title: 'Componentes/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  args: {
    open: false,
    onClose: () => {},
    heading: '¿Borrar la cita?',
    description: 'Se borrará tu cita con el dentista del martes 24 a las 10:30. No se puede deshacer.',
  },
  argTypes: {
    open: { control: false },
    onClose: { control: false },
    children: { control: false },
    footer: { control: false },
  },
  parameters: {
    // El diálogo se abre encima de todo: la historia necesita sitio para verse
    docs: { story: { inline: false, iframeHeight: 420 } },
  },
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Un botón que abre el diálogo y el diálogo controlado con `open` y `onClose`.
 * `startOpen` lo deja abierto al cargar la historia, para verlo sin pulsar.
 */
function WithTrigger({
  trigger = 'Borrar cita',
  startOpen = true,
  footer,
  ...args
}: Omit<DialogProps, 'open' | 'onClose'> &
  Partial<Pick<DialogProps, 'open' | 'onClose'>> & { trigger?: string; startOpen?: boolean }) {
  const [open, setOpen] = useState(startOpen)
  const close = () => setOpen(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>{trigger}</Button>
      <Dialog
        {...args}
        open={open}
        onClose={close}
        footer={
          footer ?? (
            <>
              <Button variant="secondary" onClick={close}>
                Cancelar
              </Button>
              <Button variant="error" iconStart={IconTrash} onClick={close}>
                Borrar
              </Button>
            </>
          )
        }
      />
    </>
  )
}

/** Confirmación antes de borrar. Se cierra con Esc, con la X, pulsando fuera o con sus botones. */
export const Default: Story = {
  render: (args) => <WithTrigger {...args} />,
}

/** Sin descripción, con un campo dentro. */
export const ConContenido: Story = {
  name: 'Con contenido',
  args: { heading: 'Añadir una nota', description: undefined, size: 'lg' },
  render: (args) => (
    <WithTrigger
      {...args}
      trigger="Añadir nota"
      footer={<Button onClick={() => {}}>Guardar nota</Button>}
    >
      <Textarea label="Nota" placeholder="Qué te ha dicho tu médico…" />
    </WithTrigger>
  ),
}

/** Los tres anchos máximos. Pulsa cada botón para abrir el suyo. */
export const Tamaños: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-3">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <WithTrigger key={size} {...args} size={size} startOpen={false} trigger={`Abrir ${size}`} heading={`Diálogo ${size}`} />
      ))}
    </div>
  ),
}

/**
 * Prueba de teclado. Abre el diálogo con Enter y comprueba que:
 * - el foco entra en el diálogo;
 * - Tab recorre sus botones con el anillo doble, y lo de fuera no recibe el foco;
 * - Esc lo cierra y el foco vuelve al botón que lo abrió.
 */
export const Teclado: Story = {
  // En la página de documentación cada historia va en su propio marco, sin el foco del
  // teclado, y la prueba fallaría allí. Se ve y se ejecuta en su propia página.
  tags: ['!autodocs'],
  render: (args) => <WithTrigger {...args} startOpen={false} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const page = within(canvasElement.ownerDocument.body)
    resetFocus()
    const trigger = canvas.getByRole('button', { name: 'Borrar cita' })
    await tabTo(trigger, 'button')
    await userEvent.keyboard('{Enter}')

    const dialog = await page.findByRole('dialog', { name: '¿Borrar la cita?' })
    await waitFor(() => expect(dialog, 'el diálogo se abre').toHaveAttribute('open'))
    await expect(dialog.contains(document.activeElement), 'el foco entra en el diálogo').toBe(true)

    // El foco empieza en el botón de cerrar; Tab recorre el resto y vuelve a él
    const close = within(dialog).getByRole('button', { name: 'Cerrar' })
    await expect(close, 'el foco empieza en el botón de cerrar').toHaveFocus()
    await tabTo(within(dialog).getByRole('button', { name: 'Cancelar' }), 'button')
    await tabTo(within(dialog).getByRole('button', { name: 'Borrar' }), 'button')
    // El resto de la pantalla está inerte: el botón de fuera no puede recibir el foco.
    // (userEvent.tab() simula el Tab sin tener en cuenta lo inerte, así que se
    // comprueba directamente.)
    trigger.focus()
    await expect(trigger, 'lo de fuera del diálogo no recibe el foco').not.toHaveFocus()
    await expect(dialog.contains(document.activeElement), 'el foco sigue dentro del diálogo').toBe(true)

    // Esc: el navegador solo cierra el <dialog> con una tecla de verdad, y las pruebas
    // de Storybook simulan las teclas. Por eso se envía el aviso «cancel», que es lo
    // que el navegador manda al diálogo cuando se pulsa Esc.
    dialog.dispatchEvent(new Event('cancel', { cancelable: true }))
    await waitFor(() => expect(dialog, 'Esc cierra el diálogo').not.toHaveAttribute('open'))
    await expect(trigger, 'el foco vuelve al botón que lo abrió').toHaveFocus()
  },
}
