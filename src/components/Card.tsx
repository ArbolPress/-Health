import type { ComponentProps, ReactNode } from 'react'
import type { Icon } from '@tabler/icons-react'

type CardVariant = 'outlined' | 'elevated' | 'filled'
type CardSize = 'sm' | 'md' | 'lg'
type CardHeadingLevel = 2 | 3 | 4 | 5 | 6

// `title` no se redefine: es el atributo de HTML de siempre (texto al pasar el ratón).
// El título visible de la tarjeta es `heading` (docs/prop-map.md).
export type CardProps = ComponentProps<'div'> & {
  /** Título visible de la tarjeta. Es un encabezado (h2 a h6, según `headingLevel`). */
  heading?: ReactNode
  /**
   * Nivel de encabezado del título, según dónde esté la tarjeta en la página: 2 si
   * cuelga directamente del título de la pantalla (h1), 3 si está dentro de una
   * sección con h2, etc. No cambia su tamaño, solo su lugar en el índice que usa el
   * lector de pantalla. Por defecto, 3.
   */
  headingLevel?: CardHeadingLevel
  /** Texto corto debajo del título. */
  description?: ReactNode
  /** Icono de Tabler delante del título. */
  iconStart?: Icon
  /** Contenido de la parte derecha de la cabecera (por ejemplo, un Badge). */
  actions?: ReactNode
  /** Contenido de la parte de abajo (por ejemplo, botones). */
  footer?: ReactNode
  /**
   * Estilo de la tarjeta. Por defecto, `outlined`. Son valores propios de Card
   * (estilos de superficie), recogidos en docs/prop-map.md.
   */
  variant?: CardVariant
  /** Tamaño: espacio interior y separación entre sus partes. Por defecto, `md`. */
  size?: CardSize
}

// Todas las clases de color, espaciado, borde, radio, sombra y texto son tokens
// de componente (card.*). Ver docs/tokens.md.
const variantClasses: Record<CardVariant, string> = {
  outlined: 'border-card-border-width border-card-border-neutral bg-card-background-neutral',
  elevated: 'bg-card-background-neutral shadow-card-elevation',
  filled: 'bg-card-background-neutral-subtle',
}

const sizeClasses: Record<CardSize, string> = {
  sm: 'p-card-padding-sm gap-card-gap-sm',
  md: 'p-card-padding gap-card-gap',
  lg: 'p-card-padding-lg gap-card-gap-lg',
}

export function Card({
  heading,
  headingLevel = 3,
  description,
  iconStart: IconStart,
  actions,
  footer,
  variant = 'outlined',
  size = 'md',
  className = '',
  children,
  ...props
}: CardProps) {
  const hasHeader = heading || description || IconStart || actions
  // El encabezado se elige por su lugar en la página, no por su tamaño (regla 4 de
  // docs/accesibilidad.md): el aspecto es siempre text-card-title.
  const Heading = `h${headingLevel}` as const

  return (
    <div
      className={[
        'flex flex-col rounded-card-radius text-card-text-neutral',
        variantClasses[variant],
        sizeClasses[size],
        className,
      ].join(' ')}
      {...props}
    >
      {hasHeader && (
        <div className="flex items-start gap-card-gap-header">
          {IconStart && (
            <span className="flex size-10 shrink-0 items-center justify-center rounded-card-radius-icon bg-card-background-brand-subtle text-card-icon-brand">
              <IconStart aria-hidden className="size-card-icon-size" />
            </span>
          )}
          <div className="min-w-0 flex-1">
            {heading && <Heading className="text-card-title">{heading}</Heading>}
            {description && (
              <p className="text-card text-card-text-neutral-subtle">{description}</p>
            )}
          </div>
          {actions && <div className="shrink-0">{actions}</div>}
        </div>
      )}

      {children && <div className="text-card text-card-text-neutral">{children}</div>}

      {footer && (
        <div className="flex flex-wrap items-center gap-card-gap-footer border-t-card-border-width border-card-border-neutral pt-card-padding-footer">
          {footer}
        </div>
      )}
    </div>
  )
}
