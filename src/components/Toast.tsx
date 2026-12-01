import type { ComponentProps, ReactNode } from 'react'
import {
  IconAlertCircle,
  IconAlertTriangle,
  IconBell,
  IconCircleCheck,
  IconInfoCircle,
  IconX,
  type Icon,
} from '@tabler/icons-react'
import { Button } from '@/components'

type ToastVariant = 'neutral' | 'info' | 'success' | 'warning' | 'error'

export type ToastProps = Omit<ComponentProps<'div'>, 'children' | 'role'> & {
  /**
   * Significado del aviso. Por defecto, `neutral`. Son valores propios de Toast, con
   * el nombre del rol de sus tokens (docs/prop-map.md).
   */
  variant?: ToastVariant
  /** Título del aviso: lo que ha pasado, en pocas palabras. */
  heading: ReactNode
  /** Texto debajo del título, con más detalle. */
  description?: ReactNode
  /** Icono de Tabler en lugar del de su variante. */
  iconStart?: Icon
  /** Botones debajo del texto, por ejemplo «Deshacer». */
  actions?: ReactNode
  /** Lo que pasa al pulsar el botón de cerrar. Sin `onClose`, el aviso no tiene ese botón. */
  onClose?: () => void
}

// Todas las clases de color, espaciado, borde, radio, sombra y texto son tokens de
// componente (toast.*). Ver docs/tokens.md.
const variants: Record<ToastVariant, { icon: Icon; iconClass: string }> = {
  neutral: { icon: IconBell, iconClass: 'text-toast-icon-neutral' },
  info: { icon: IconInfoCircle, iconClass: 'text-toast-icon-info' },
  success: { icon: IconCircleCheck, iconClass: 'text-toast-icon-success' },
  warning: { icon: IconAlertTriangle, iconClass: 'text-toast-icon-warning' },
  error: { icon: IconAlertCircle, iconClass: 'text-toast-icon-error' },
}

export function Toast({
  variant = 'neutral',
  heading,
  description,
  iconStart,
  actions,
  onClose,
  className = '',
  ...props
}: ToastProps) {
  const { icon: VariantIcon, iconClass } = variants[variant]
  const IconStart = iconStart ?? VariantIcon

  return (
    <div
      // Lector de pantalla: los avisos de aviso o error se leen enseguida (alert); el
      // resto, cuando termina lo que está diciendo (status).
      role={variant === 'warning' || variant === 'error' ? 'alert' : 'status'}
      className={[
        'flex w-full max-w-sm items-start gap-toast-gap p-toast-padding',
        'rounded-toast-radius border-toast-border-width border-toast-border-neutral bg-toast-background-neutral shadow-toast-elevation',
        className,
      ].join(' ')}
      {...props}
    >
      <IconStart aria-hidden className={['size-toast-icon-size shrink-0', iconClass].join(' ')} />

      <div className="flex min-w-0 flex-1 flex-col gap-toast-gap-actions">
        <div className="flex flex-col gap-toast-gap-text">
          <p className="text-toast-title text-toast-text-neutral">{heading}</p>
          {description && <p className="text-toast text-toast-text-neutral-subtle">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-toast-gap-actions">{actions}</div>}
      </div>

      {onClose && <Button variant="ghost" size="sm" iconStart={IconX} aria-label="Cerrar aviso" onClick={onClose} />}
    </div>
  )
}
