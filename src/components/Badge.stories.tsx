import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconAlertTriangle, IconCheck, IconClock, IconInfoCircle, IconX } from '@tabler/icons-react'
import { expect, within } from 'storybook/test'
import { resetFocus, tabTo } from '../stories/teclado'
import { Badge } from './Badge'
import { Button } from './Button'

const meta = {
  title: 'Componentes/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { children: 'Pendiente' },
  argTypes: {
    variant: {
      options: ['neutral', 'info', 'success', 'warning', 'error'],
      control: { type: 'inline-radio' },
    },
    iconStart: {
      options: ['Ninguno', 'IconCheck', 'IconClock', 'IconAlertTriangle', 'IconInfoCircle', 'IconX'],
      mapping: {
        Ninguno: undefined,
        IconCheck,
        IconClock,
        IconAlertTriangle,
        IconInfoCircle,
        IconX,
      },
      control: { type: 'select' },
    },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

/** La etiqueta por defecto. Cambia sus opciones en el panel de controles. */
export const Default: Story = {}

/** Las cinco variantes, según su significado. */
export const Variantes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge {...args} variant="neutral">Neutral</Badge>
      <Badge {...args} variant="info">Info</Badge>
      <Badge {...args} variant="success">Hecho</Badge>
      <Badge {...args} variant="warning">Pendiente</Badge>
      <Badge {...args} variant="error">Urgente</Badge>
    </div>
  ),
}

/** Los dos tamaños. */
export const Tamaños: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge {...args} size="sm">Pequeño</Badge>
      <Badge {...args} size="md">Mediano</Badge>
    </div>
  ),
}

/** Con un icono delante del texto (iconStart). */
export const ConIcono: Story = {
  name: 'Con icono',
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge {...args} variant="info" iconStart={IconInfoCircle}>Nueva</Badge>
      <Badge {...args} variant="success" iconStart={IconCheck}>Hecho</Badge>
      <Badge {...args} variant="warning" iconStart={IconClock}>Pendiente</Badge>
      <Badge {...args} variant="error" iconStart={IconAlertTriangle}>Urgente</Badge>
    </div>
  ),
}

/** Con un punto de color antes del texto. */
export const ConPunto: Story = {
  name: 'Con punto',
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge {...args} variant="neutral" dot>Borrador</Badge>
      <Badge {...args} variant="success" dot>Activa</Badge>
      <Badge {...args} variant="error" dot>Caducada</Badge>
    </div>
  ),
}

/**
 * Prueba de teclado. Las etiquetas no se pueden usar, así que el Tab no debe
 * pararse en ellas: el primer Tab llega directamente al botón que hay después.
 */
export const Teclado: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge variant="info" iconStart={IconInfoCircle}>Nueva</Badge>
      <Badge variant="success" dot>Activa</Badge>
      <Badge variant="error">Urgente</Badge>
      <Button size="sm">Siguiente</Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    resetFocus()
    await tabTo(canvas.getByRole('button', { name: 'Siguiente' }), 'button')
    for (const badge of canvasElement.querySelectorAll('span.inline-flex')) {
      await expect(badge, 'la etiqueta no se puede alcanzar con Tab').not.toHaveAttribute('tabindex')
    }
  },
}
