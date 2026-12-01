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
    heading: 'Ibuprofeno 600 mg',
    description: '1 comprimido cada 8 horas',
    children: 'Tomar después de las comidas.',
  },
  argTypes: {
    iconStart: {
      options: ['Ninguno', 'IconPill', 'IconCalendarEvent', 'IconStethoscope'],
      mapping: { Ninguno: undefined, IconPill, IconCalendarEvent, IconStethoscope },
      control: { type: 'select' },
    },
    actions: { control: false },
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
      <Card {...args} variant="outlined" heading="Outlined" />
      <Card {...args} variant="elevated" heading="Elevated" />
      <Card {...args} variant="filled" heading="Filled" />
    </div>
  ),
}

/** Los tres tamaños: espacio interior y separación entre sus partes. */
export const Tamaños: Story = {
  decorators: narrow,
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Card {...args} size="sm" heading="Tamaño sm" />
      <Card {...args} size="md" heading="Tamaño md" />
      <Card {...args} size="lg" heading="Tamaño lg" />
    </div>
  ),
}

/** Completa: icono, etiqueta en la cabecera y botones abajo. */
export const Completa: Story = {
  decorators: narrow,
  args: {
    iconStart: IconPill,
    actions: (
      <Badge variant="success" size="sm">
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
    heading: 'Dentista',
    description: 'Martes 24 de noviembre, 10:30',
    iconStart: IconCalendarEvent,
    children: undefined,
    actions: (
      <Badge variant="info" size="sm">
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
    iconStart: IconPill,
    actions: (
      <Badge variant="success" size="sm">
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
      <Card {...args} headingLevel={3} heading="Dentista" description="Martes 24 de noviembre, 10:30" iconStart={IconCalendarEvent} />
      <Card {...args} headingLevel={3} heading="Oftalmólogo" description="Jueves 3 de diciembre, 17:00" iconStart={IconCalendarEvent} />
    </section>
  ),
  args: { children: undefined },
}
