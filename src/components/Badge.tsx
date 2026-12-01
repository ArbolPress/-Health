import { useRef, type ComponentProps, type ReactNode } from 'react'
import type { Icon } from '@tabler/icons-react'
import { useAccessibleNameCheck } from './accessibleName'

type BadgeVariant = 'neutral' | 'info' | 'success' | 'warning' | 'error'
type BadgeSize = 'sm' | 'md'

export type BadgeProps = Omit<ComponentProps<'span'>, 'children'> & {
  /**
   * Texto de la etiqueta. Es obligatorio: el icono y el punto están ocultos al lector
   * de pantalla, así que sin texto la etiqueta no diría nada.
   */
  children: ReactNode
  /**
   * Estilo según el significado. Por defecto, `neutral`. Son valores propios de Badge,
   * con el nombre del rol de sus tokens (docs/prop-map.md).
   */
  variant?: BadgeVariant
  /** Tamaño de la etiqueta. Por defecto, `md`. */
  size?: BadgeSize
  /** Icono de Tabler delante del texto. */
  iconStart?: Icon
  /** Muestra un punto de color antes del texto (se ignora si hay icono). */
  dot?: boolean
}

// Todas las clases de color, espaciado, borde, radio y texto son tokens de
// componente (badge.*). Ver docs/tokens.md.
const variantClasses: Record<BadgeVariant, { badge: string; icon: string; dot: string }> = {
  neutral: {
    badge: 'bg-badge-background-neutral-subtle text-badge-text-neutral border-badge-border-neutral',
    icon: 'text-badge-icon-neutral-subtle',
    dot: 'bg-badge-icon-neutral-subtle',
  },
  info: {
    badge: 'bg-badge-background-info-subtle text-badge-text-info border-badge-border-info',
    icon: 'text-badge-icon-info',
    dot: 'bg-badge-icon-info',
  },
  success: {
    badge: 'bg-badge-background-success-subtle text-badge-text-success border-badge-border-success',
    icon: 'text-badge-icon-success',
    dot: 'bg-badge-icon-success',
  },
  warning: {
    badge: 'bg-badge-background-warning-subtle text-badge-text-warning border-badge-border-warning',
    icon: 'text-badge-icon-warning',
    dot: 'bg-badge-icon-warning',
  },
  error: {
    badge: 'bg-badge-background-error-subtle text-badge-text-error border-badge-border-error',
    icon: 'text-badge-icon-error',
    dot: 'bg-badge-icon-error',
  },
}

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'h-5 gap-badge-gap px-badge-padding-x-sm text-badge-sm',
  md: 'h-6 gap-badge-gap px-badge-padding-x text-badge',
}

export function Badge({
  variant = 'neutral',
  size = 'md',
  iconStart: IconStart,
  dot = false,
  className = '',
  children,
  ref,
  ...props
}: BadgeProps) {
  // Mientras se desarrolla, avisa si la etiqueta se queda sin texto (regla 4 de
  // docs/accesibilidad.md). Ver accessibleName.ts.
  const badgeRef = useRef<HTMLSpanElement | null>(null)
  useAccessibleNameCheck(
    badgeRef,
    'Badge',
    'Escribe el texto de la etiqueta: el icono y el punto no los lee el lector de pantalla. <Badge variant="success" iconStart={IconCheck}>Hecho</Badge>.',
  )
  const setRef = (node: HTMLSpanElement | null) => {
    badgeRef.current = node
    if (typeof ref === 'function') ref(node)
    else if (ref) ref.current = node
  }

  return (
    <span
      ref={setRef}
      className={[
        'inline-flex items-center whitespace-nowrap rounded-badge-radius border-badge-border-width',
        variantClasses[variant].badge,
        sizeClasses[size],
        className,
      ].join(' ')}
      {...props}
    >
      {IconStart ? (
        <IconStart
          aria-hidden
          className={[size === 'sm' ? 'size-badge-icon-size-sm' : 'size-badge-icon-size', variantClasses[variant].icon].join(' ')}
        />
      ) : (
        dot && (
          <span
            className={['size-1.5 rounded-badge-radius', variantClasses[variant].dot].join(' ')}
            aria-hidden
          />
        )
      )}
      {children}
    </span>
  )
}
