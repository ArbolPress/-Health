import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { resetFocus, tabTo } from '../stories/teclado'
import { Textarea } from '@/components'

const meta = {
  title: 'Componentes/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  args: { label: 'Notas de la consulta', placeholder: 'Qué te ha dicho tu médico…' },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

/** El campo por defecto, con cuatro líneas. Cambia sus opciones en el panel de controles. */
export const Default: Story = {}

/** Con un texto de ayuda debajo. */
export const ConAyuda: Story = {
  name: 'Con ayuda',
  args: {
    label: '¿Cómo te sientes hoy?',
    placeholder: 'Cuéntalo con tus palabras',
    description: 'Solo lo verás tú y, si quieres, tu médico.',
  },
}

/** Los tres tamaños. */
export const Tamaños: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Textarea {...args} size="sm" label="Pequeño" rows={2} />
      <Textarea {...args} size="md" label="Mediano" rows={2} />
      <Textarea {...args} size="lg" label="Grande" rows={2} />
    </div>
  ),
}

/** Campo obligatorio, marcado con un asterisco. */
export const Obligatorio: Story = {
  args: { label: 'Motivo de la cita', required: true, placeholder: 'Por ejemplo, revisión anual' },
}

/** Con un error: con `invalid`, el borde se pone rojo y aparece `errorMessage`. */
export const ConError: Story = {
  name: 'Con error',
  args: {
    label: 'Motivo de la cita',
    required: true,
    invalid: true,
    errorMessage: 'Escribe el motivo de la cita',
  },
}

/** Desactivado: no se puede escribir en él. */
export const Desactivado: Story = {
  args: { disabled: true, defaultValue: 'Revisión anual con la doctora Pérez.' },
}

/**
 * Prueba de teclado. Recorre los campos con Tab y comprueba que el foco llega a
 * cada uno en orden, que se ve con el anillo doble (también en el campo con error)
 * y que el campo desactivado se salta. En el primero escribe dos líneas: Enter
 * empieza una línea nueva.
 */
export const Teclado: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Textarea label="Notas de la consulta" rows={2} />
      <Textarea label="Motivo de la cita" rows={2} invalid errorMessage="Escribe el motivo de la cita" />
      <Textarea label="Desactivado" rows={2} disabled defaultValue="No editable" />
      <Textarea label="¿Cómo te sientes hoy?" rows={2} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    resetFocus()
    const notes = canvas.getByLabelText('Notas de la consulta')
    await tabTo(notes, 'textarea')
    await userEvent.keyboard('Tensión bien{Enter}Volver en un año')
    await expect(notes, 'se puede escribir varias líneas con el teclado').toHaveValue('Tensión bien\nVolver en un año')
    for (const label of ['Motivo de la cita', '¿Cómo te sientes hoy?']) {
      await tabTo(canvas.getByLabelText(label), 'textarea')
    }
  },
}
