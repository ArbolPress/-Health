import { render, screen } from '@testing-library/react'
import { IconPill } from '@tabler/icons-react'
import { describe, expect, it } from 'vitest'
import { Badge, Button, Card } from '@/components'

// Tests de lógica de Card: lo que hace cada prop de contracts/card.json. Card no
// tiene estados. El teclado y la accesibilidad se prueban en Storybook.

describe('Card', () => {
  it('heading es el título visible, un h3 por defecto', () => {
    render(<Card heading="Ibuprofeno" />)
    expect(screen.getByRole('heading', { name: 'Ibuprofeno', level: 3 })).toHaveClass('text-card-title')
  })

  it.each([2, 3, 4, 5, 6] as const)('headingLevel={%i} cambia el nivel, no el aspecto', (level) => {
    render(<Card heading="Ibuprofeno" headingLevel={level} />)
    const heading = screen.getByRole('heading', { name: 'Ibuprofeno' })
    expect(heading.tagName).toBe(`H${level}`)
    expect(heading).toHaveClass('text-card-title')
  })

  it('title es el atributo de HTML (texto al pasar el ratón), no el título visible', () => {
    const { container } = render(<Card title="Más información" />)
    expect(container.firstChild).toHaveAttribute('title', 'Más información')
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
  })

  it('description se muestra debajo del título', () => {
    render(<Card heading="Ibuprofeno" description="600 mg cada 8 horas" />)
    expect(screen.getByText('600 mg cada 8 horas')).toHaveClass('text-card-text-neutral-subtle')
  })

  it('iconStart pone el icono en un cuadro de color, oculto al lector de pantalla', () => {
    render(<Card heading="Ibuprofeno" iconStart={IconPill} />)
    const icon = document.querySelector('.tabler-icon-pill')
    expect(icon).toHaveAttribute('aria-hidden', 'true')
    expect(icon).toHaveClass('size-card-icon-size')
    expect(icon?.parentElement).toHaveClass('bg-card-background-brand-subtle')
  })

  it('actions va a la derecha de la cabecera', () => {
    render(<Card heading="Ibuprofeno" actions={<Badge variant="success">Activa</Badge>} />)
    const header = screen.getByRole('heading').closest('div')!.parentElement!
    expect(header.lastElementChild).toHaveTextContent('Activa')
  })

  it('footer va abajo, separado por una línea', () => {
    render(<Card heading="Ibuprofeno" footer={<Button size="sm">Ver receta</Button>} />)
    const footer = screen.getByRole('button', { name: 'Ver receta' }).parentElement!
    expect(footer).toHaveClass('border-t-card-border-width')
  })

  it('children es el contenido, entre la cabecera y el pie', () => {
    const { container } = render(
      <Card heading="Ibuprofeno" footer={<Button size="sm">Ver receta</Button>}>
        Tomar con comida
      </Card>,
    )
    const parts = [...(container.firstChild as HTMLElement).children]
    expect(parts.map((part) => part.textContent)).toEqual(['Ibuprofeno', 'Tomar con comida', 'Ver receta'])
  })

  it('sin heading, description, iconStart ni actions, no hay cabecera', () => {
    const { container } = render(<Card>Solo contenido</Card>)
    expect((container.firstChild as HTMLElement).children).toHaveLength(1)
  })

  it.each([
    ['outlined', 'border-card-border-neutral'],
    ['elevated', 'shadow-card-elevation'],
    ['filled', 'bg-card-background-neutral-subtle'],
  ] as const)('variant="%s" usa sus tokens (%s)', (variant, token) => {
    const { container } = render(<Card variant={variant}>Contenido</Card>)
    expect(container.firstChild).toHaveClass(token)
  })

  it('por defecto es outlined y md', () => {
    const { container } = render(<Card>Contenido</Card>)
    expect(container.firstChild).toHaveClass('border-card-border-neutral', 'p-card-padding', 'gap-card-gap')
  })

  it.each([
    ['sm', 'p-card-padding-sm'],
    ['md', 'p-card-padding'],
    ['lg', 'p-card-padding-lg'],
  ] as const)('size="%s" cambia el espacio interior', (size, padding) => {
    const { container } = render(<Card size={size}>Contenido</Card>)
    expect(container.firstChild).toHaveClass(padding)
  })

  it('pasa className, id y el resto de atributos al contenedor', () => {
    const { container } = render(
      <Card className="mt-4" id="receta" data-testid="tarjeta">
        Contenido
      </Card>,
    )
    expect(container.firstChild).toHaveClass('mt-4')
    expect(container.firstChild).toHaveAttribute('id', 'receta')
    expect(screen.getByTestId('tarjeta')).toBe(container.firstChild)
  })
})
