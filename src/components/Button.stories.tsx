import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  IconArrowRight,
  IconDeviceFloppy,
  IconDotsVertical,
  IconHeart,
  IconMicrophone,
  IconPencil,
  IconPlus,
  IconTrash,
  IconX,
} from '@tabler/icons-react'
import { useState } from 'react'
import { expect, userEvent, within } from 'storybook/test'
import { resetFocus, tabTo } from '../stories/teclado'
import { Button } from '@/components'

const meta = {
  title: 'Componentes/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Guardar' },
  argTypes: {
    iconStart: {
      options: [
        'Ninguno',
        'IconPlus',
        'IconDeviceFloppy',
        'IconArrowRight',
        'IconTrash',
        'IconMicrophone',
        'IconPencil',
      ],
      mapping: {
        Ninguno: undefined,
        IconPlus,
        IconDeviceFloppy,
        IconArrowRight,
        IconTrash,
        IconMicrophone,
        IconPencil,
      },
      control: { type: 'select' },
    },
    iconEnd: {
      options: [
        'Ninguno',
        'IconPlus',
        'IconDeviceFloppy',
        'IconArrowRight',
        'IconTrash',
        'IconMicrophone',
        'IconPencil',
      ],
      mapping: {
        Ninguno: undefined,
        IconPlus,
        IconDeviceFloppy,
        IconArrowRight,
        IconTrash,
        IconMicrophone,
        IconPencil,
      },
      control: { type: 'select' },
    },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

/** El botón por defecto. Cambia sus opciones en el panel de controles. */
export const Default: Story = {}

/** Los cuatro estilos disponibles. */
export const Variantes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} variant="primary">Primary</Button>
      <Button {...args} variant="secondary">Secondary</Button>
      <Button {...args} variant="ghost">Ghost</Button>
      <Button {...args} variant="error">Error</Button>
    </div>
  ),
}

/** Los tres tamaños. */
export const Tamaños: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} size="sm">Pequeño</Button>
      <Button {...args} size="md">Mediano</Button>
      <Button {...args} size="lg">Grande</Button>
    </div>
  ),
}

/** Con un icono delante (iconStart) o detrás (iconEnd) del texto. */
export const ConIcono: Story = {
  name: 'Con icono',
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} iconStart={IconPlus}>Añadir cita</Button>
      <Button {...args} iconEnd={IconArrowRight} variant="secondary">
        Siguiente
      </Button>
      <Button {...args} iconStart={IconTrash} variant="error">Borrar</Button>
    </div>
  ),
}

/** Estados: normal, desactivado y cargando. */
export const Estados: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args}>Normal</Button>
      <Button {...args} disabled>Desactivado</Button>
      <Button {...args} isLoading>Guardando</Button>
    </div>
  ),
}

/** Ocupa todo el ancho disponible. */
export const AnchoCompleto: Story = {
  name: 'Ancho completo',
  args: { fullWidth: true, children: 'Confirmar cita' },
}

/**
 * Botón con solo icono, sin texto. Es un círculo del mismo alto que el botón con texto.
 * Necesita `aria-label`: describe la acción para los lectores de pantalla
 * y aparece al pasar el ratón por encima.
 */
export const SoloIcono: Story = {
  name: 'Solo icono',
  args: { children: undefined, iconStart: IconMicrophone, 'aria-label': 'Grabar consulta' },
}

/** Los cuatro estilos con solo icono. */
export const SoloIconoVariantes: Story = {
  name: 'Solo icono: variantes',
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary" iconStart={IconPlus} aria-label="Añadir cita" />
      <Button variant="secondary" iconStart={IconPencil} aria-label="Editar" />
      <Button variant="ghost" iconStart={IconDotsVertical} aria-label="Más opciones" />
      <Button variant="error" iconStart={IconTrash} aria-label="Borrar" />
    </div>
  ),
}

/** Los tres tamaños con solo icono, junto al botón con texto del mismo tamaño. */
export const SoloIconoTamaños: Story = {
  name: 'Solo icono: tamaños',
  render: () => (
    <div className="flex flex-col gap-3">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <div key={size} className="flex items-center gap-3">
          <Button size={size} iconStart={IconHeart} aria-label="Añadir a favoritos" />
          <Button size={size} iconStart={IconHeart}>
            Favorito
          </Button>
        </div>
      ))}
    </div>
  ),
}

/** Estados con solo icono: normal, desactivado y cargando. */
export const SoloIconoEstados: Story = {
  name: 'Solo icono: estados',
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="secondary" iconStart={IconX} aria-label="Cerrar" />
      <Button variant="secondary" iconStart={IconX} aria-label="Cerrar" disabled />
      <Button iconStart={IconDeviceFloppy} aria-label="Guardar" isLoading />
    </div>
  ),
}

/** Botón que se pone a cargar 2 segundos al pulsarlo, para probar que no pierde el foco. */
function GuardarConCarga() {
  const [isLoading, setIsLoading] = useState(false)
  return (
    <Button
      iconStart={IconDeviceFloppy}
      isLoading={isLoading}
      onClick={() => {
        setIsLoading(true)
        setTimeout(() => setIsLoading(false), 2000)
      }}
    >
      Guardar
    </Button>
  )
}

/**
 * Prueba de teclado. Recorre los botones con Tab y comprueba que el foco llega a
 * cada uno en orden, que se ve con el anillo doble y que el botón desactivado se
 * salta. Al final pulsa Enter en «Guardar»: el botón se pone a cargar y no pierde
 * el foco.
 */
export const Teclado: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="error">Error</Button>
      <Button iconStart={IconPlus} aria-label="Añadir cita" />
      <Button disabled>Desactivado</Button>
      <GuardarConCarga />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    resetFocus()
    for (const name of ['Primary', 'Secondary', 'Ghost', 'Error', 'Añadir cita']) {
      const button = canvas.getByRole('button', { name })
      await tabTo(button, 'button')
    }
    // «Desactivado» no recibe el foco: el siguiente Tab llega a «Guardar»
    const save = canvas.getByRole('button', { name: 'Guardar' })
    await tabTo(save, 'button')
    await userEvent.keyboard('{Enter}')
    await expect(save, 'el botón se pone a cargar').toHaveAttribute('aria-busy', 'true')
    await expect(save, 'mientras carga, el botón no pierde el foco').toHaveFocus()
  },
}
