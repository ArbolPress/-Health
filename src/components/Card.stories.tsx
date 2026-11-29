import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconCalendarEvent, IconPill, IconStethoscope } from '@tabler/icons-react'
import { Badge } from './Badge'
import { Button } from './Button'
import { within } from 'storybook/test'
import { resetFocus, tabTo } from '../stories/teclado'
import { Card } from './Card'

const meta = {
  title: 'Componentes/Card',
  component: Card,
  tags: ['autodocs'],
  args: {
    title: 'Ibuprofeno 600 mg',
    description: '1 comprimido cada 8 horas',
    children: 'Tomar después de las comidas.',
  },
  argTypes: {
    icon: {
      options: ['Ninguno', 'IconPill', 'IconCalendarEvent', 'IconStethoscope'],
      mapping: { Ninguno: undefined, IconPill, IconCalendarEvent, IconStethoscope },
      control: { type: 'select' },
    },
    action: { control: false },
    footer: { control: false },
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

// Las tarjetas sueltas se muestran con un ancho limitado, como en la app
const narrow: Story['decorators'] = [
  (Story) => (
    <div className="max-w-sm">
      <Story />
    </div>
  ),
]

/** La tarjeta por defecto. Cambia sus opciones en el panel de controles. */
export const Default: Story = { decorators: narrow }

/** Los tres estilos: con borde, con sombra y con fondo gris. */
export const Variantes: Story = {
  render: (args) => (
    <div className="grid gap-4 sm:grid-cols-3">
      <Card {...args} variant="outlined" title="Outlined" />
      <Card {...args} variant="elevated" title="Elevated" />
      <Card {...args} variant="filled" title="Filled" />
    </div>
  ),
}

/** Los tres espacios interiores. */
export const Padding: Story = {
  decorators: narrow,
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Card {...args} padding="sm" title="Padding sm" />
      <Card {...args} padding="md" title="Padding md" />
      <Card {...args} padding="lg" title="Padding lg" />
    </div>
  ),
}

/** Completa: icono, etiqueta en la cabecera y botones abajo. */
export const Completa: Story = {
  decorators: narrow,
  args: {
    icon: IconPill,
    action: (
      <Badge color="success" size="sm">
        Activa
      </Badge>
    ),
    footer: (
      <>
        <Button size="sm">Ver receta</Button>
        <Button size="sm" variant="ghost">
          Recordar
        </Button>
      </>
    ),
  },
}

/** Solo con título y descripción, sin contenido. */
export const SoloCabecera: Story = {
  name: 'Solo cabecera',
  decorators: narrow,
  args: {
    title: 'Dentista',
    description: 'Martes 24 de noviembre, 10:30',
    icon: IconCalendarEvent,
    children: undefined,
    action: (
      <Badge color="info" size="sm">
        Próxima
      </Badge>
    ),
  },
}

/**
 * Prueba de teclado. La tarjeta no se puede usar por sí misma, así que el Tab no
 * se para en ella ni en su etiqueta: va directamente a los botones del pie, en
 * orden, y en cada uno el foco se ve con el anillo doble.
 */
export const Teclado: Story = {
  decorators: narrow,
  args: {
    icon: IconPill,
    action: (
      <Badge color="success" size="sm">
        Activa
      </Badge>
    ),
    footer: (
      <>
        <Button size="sm">Ver receta</Button>
        <Button size="sm" variant="ghost">
          Recordar
        </Button>
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    resetFocus()
    for (const name of ['Ver receta', 'Recordar']) {
      await tabTo(canvas.getByRole('button', { name }), 'button')
    }
  },
}

/**
 * El nivel del título se elige por el lugar de la tarjeta en la página, no por su
 * tamaño: el aspecto es siempre el mismo. Aquí las tarjetas están dentro de una
 * sección con h2, así que su título es h3. Si colgaran directamente del título de la
 * pantalla (h1), usarían `headingLevel={2}`.
 */
export const NivelDeEncabezado: Story = {
  name: 'Nivel de encabezado',
  render: (args) => (
    <section className="flex max-w-sm flex-col gap-4">
      <h2 className="text-heading">Tus citas</h2>
      <Card {...args} headingLevel={3} title="Dentista" description="Martes 24 de noviembre, 10:30" icon={IconCalendarEvent} />
      <Card {...args} headingLevel={3} title="Oftalmólogo" description="Jueves 3 de diciembre, 17:00" icon={IconCalendarEvent} />
    </section>
  ),
  args: { children: undefined },
}
