import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconMail, IconSearch, IconUser } from '@tabler/icons-react'
import { expect, userEvent, within } from 'storybook/test'
import { resetFocus, tabTo } from '../stories/teclado'
import { Input } from '@/components'

const meta = {
  title: 'Componentes/Input',
  component: Input,
  tags: ['autodocs'],
  args: { label: 'Nombre', placeholder: 'Escribe tu nombre' },
  argTypes: {
    iconStart: {
      options: ['Ninguno', 'IconSearch', 'IconMail', 'IconUser'],
      mapping: { Ninguno: undefined, IconSearch, IconMail, IconUser },
      control: { type: 'select' },
    },
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

/** El campo por defecto. Cambia sus opciones en el panel de controles. */
export const Default: Story = {}

/** Con un texto de ayuda debajo. */
export const ConAyuda: Story = {
  name: 'Con ayuda',
  args: { description: 'Como aparece en tu tarjeta sanitaria' },
}

/** Con un icono dentro del campo. */
export const ConIcono: Story = {
  name: 'Con icono',
  args: { label: 'Buscar medicamento', placeholder: 'Ibuprofeno', iconStart: IconSearch },
}

/** Los tres tamaños. */
export const Tamaños: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Input {...args} size="sm" label="Pequeño" />
      <Input {...args} size="md" label="Mediano" />
      <Input {...args} size="lg" label="Grande" />
    </div>
  ),
}

/** Campo obligatorio, marcado con un asterisco. */
export const Obligatorio: Story = {
  args: { label: 'Correo electrónico', type: 'email', required: true, iconStart: IconMail },
}

/** Con un error: con `invalid`, el borde se pone rojo y aparece `errorMessage`. */
export const ConError: Story = {
  name: 'Con error',
  args: {
    label: 'Correo electrónico',
    type: 'email',
    required: true,
    defaultValue: 'ana@',
    invalid: true,
    errorMessage: 'Introduce un correo válido',
  },
}

/** Desactivado: no se puede escribir en él. */
export const Desactivado: Story = {
  args: { disabled: true, defaultValue: 'Ana García' },
}

/**
 * Prueba de teclado. Recorre los campos con Tab y comprueba que el foco llega a
 * cada uno en orden, que se ve con el anillo doble (también en el campo con error)
 * y que el campo desactivado se salta. En el primero escribe un texto.
 */
export const Teclado: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Input label="Nombre" placeholder="Escribe tu nombre" />
      <Input label="Buscar medicamento" iconStart={IconSearch} placeholder="Ibuprofeno" />
      <Input label="Correo electrónico" type="email" defaultValue="ana@" invalid errorMessage="Introduce un correo válido" />
      <Input label="Desactivado" disabled defaultValue="No editable" />
      <Input label="Teléfono" type="tel" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    resetFocus()
    // En Input, el anillo se dibuja en la caja que rodea al campo
    const name = canvas.getByLabelText('Nombre')
    await tabTo(name, 'input', name.parentElement!)
    await userEvent.keyboard('Ana')
    await expect(name, 'se puede escribir con el teclado').toHaveValue('Ana')
    for (const label of ['Buscar medicamento', 'Correo electrónico', 'Teléfono']) {
      const field = canvas.getByLabelText(label)
      await tabTo(field, 'input', field.parentElement!)
    }
  },
}
