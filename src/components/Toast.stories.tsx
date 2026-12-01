import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconCalendarCheck } from '@tabler/icons-react'
import { expect, userEvent, within } from 'storybook/test'
import { resetFocus, tabTo } from '../stories/teclado'
import { Button } from './Button'
import { Toast } from './Toast'

const meta = {
  title: 'Componentes/Toast',
  component: Toast,
  tags: ['autodocs'],
  args: {
    heading: 'Cita guardada',
    description: 'Dentista, martes 24 de noviembre a las 10:30.',
    variant: 'success',
  },
  argTypes: {
    iconStart: {
      options: ['Por defecto', 'IconCalendarCheck'],
      mapping: { 'Por defecto': undefined, IconCalendarCheck },
      control: { type: 'select' },
    },
    actions: { control: false },
    onClose: { control: false },
  },
} satisfies Meta<typeof Toast>

export default meta
type Story = StoryObj<typeof meta>

/** El aviso por defecto. Cambia sus opciones en el panel de controles. */
export const Default: Story = {}

/** Las cinco variantes. Cada una tiene su icono, así que el color no es la única señal. */
export const Variantes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      <Toast {...args} variant="neutral" heading="Tienes un mensaje nuevo" description="Del asistente de salud." />
      <Toast {...args} variant="info" heading="Análisis disponibles" description="Ya puedes ver tus resultados de octubre." />
      <Toast {...args} variant="success" heading="Cita guardada" description="Dentista, martes 24 a las 10:30." />
      <Toast {...args} variant="warning" heading="Tu receta caduca pronto" description="Pide una nueva antes del 30 de noviembre." />
      <Toast {...args} variant="error" heading="No se ha podido guardar" description="Revisa tu conexión y vuelve a intentarlo." />
    </div>
  ),
}

/** Con un botón de acción y con botón de cerrar (`onClose`). */
export const ConAcciones: Story = {
  name: 'Con acciones',
  args: {
    variant: 'neutral',
    heading: 'Nota borrada',
    description: undefined,
    actions: (
      <Button variant="secondary" size="sm">
        Deshacer
      </Button>
    ),
    onClose: () => {},
  },
}

/** Con un icono propio en lugar del de su variante. */
export const ConIcono: Story = {
  name: 'Con icono',
  args: { iconStart: IconCalendarCheck },
}

/**
 * Cómo se usa en una pantalla: un contenedor fijo que ya está en la página y dentro
 * los avisos que se van mostrando. Pulsa «Guardar cita» y ciérralo con la X.
 */
export const EnUnaPantalla: Story = {
  name: 'En una pantalla',
  render: (args) => {
    function Example() {
      const [visible, setVisible] = useState(false)
      return (
        <div className="flex min-h-64 flex-col items-start">
          <Button onClick={() => setVisible(true)}>Guardar cita</Button>
          <div className="fixed right-4 bottom-4 flex flex-col gap-2">
            {visible && <Toast {...args} onClose={() => setVisible(false)} />}
          </div>
        </div>
      )
    }
    return <Example />
  },
}

/**
 * Prueba de teclado. El aviso no recibe el foco: el Tab va directo a sus botones,
 * en orden, y cada uno muestra el anillo doble. Enter en la X cierra el aviso.
 */
export const Teclado: Story = {
  render: (args) => {
    function Example() {
      const [visible, setVisible] = useState(true)
      return visible ? (
        <Toast
          {...args}
          variant="neutral"
          heading="Nota borrada"
          description={undefined}
          actions={
            <Button variant="secondary" size="sm">
              Deshacer
            </Button>
          }
          onClose={() => setVisible(false)}
        />
      ) : (
        <p>Aviso cerrado</p>
      )
    }
    return <Example />
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    resetFocus()
    await tabTo(canvas.getByRole('button', { name: 'Deshacer' }), 'button')
    await tabTo(canvas.getByRole('button', { name: 'Cerrar aviso' }), 'button')
    await userEvent.keyboard('{Enter}')
    await expect(await canvas.findByText('Aviso cerrado'), 'Enter en la X cierra el aviso').toBeInTheDocument()
  },
}
