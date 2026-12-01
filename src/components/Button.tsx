import { useRef, type ComponentProps, type ReactNode } from 'react'
import { IconLoader2, type Icon } from '@tabler/icons-react'
import { useAccessibleNameCheck } from './accessibleName'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'error'
type ButtonSize = 'sm' | 'md' | 'lg'

type ButtonBaseProps = Omit<ComponentProps<'button'>, 'children'> & {
  /** Estilo del botón. Por defecto, `primary`. Los nombres siguen docs/prop-map.md. */
  variant?: ButtonVariant
  /** Tamaño del botón. Por defecto, `md`. */
  size?: ButtonSize
  /**
   * Muestra un indicador de carga e ignora los clics mientras dura. El botón no se
   * desactiva: así no pierde el foco del teclado al empezar a cargar.
   */
  isLoading?: boolean
  /** Ocupa todo el ancho disponible. */
  fullWidth?: boolean
}

type ButtonWithTextProps = ButtonBaseProps & {
  /** Texto del botón. */
  children: ReactNode
  /** Icono de Tabler delante del texto. */
  iconStart?: Icon
  /** Icono de Tabler detrás del texto. */
  iconEnd?: Icon
}

type IconOnlyButtonProps = ButtonBaseProps & {
  /** Sin texto: el botón muestra solo el icono. */
  children?: undefined
  /** Icono de Tabler. Obligatorio cuando el botón no tiene texto. */
  iconStart: Icon
  /** No se usa: el botón con solo icono lleva su icono en `iconStart`. */
  iconEnd?: never
  /**
   * Descripción de la acción para lectores de pantalla y para el
   * texto que aparece al pasar el ratón. Obligatoria cuando el botón no tiene texto.
   */
  'aria-label': string
}

export type ButtonProps = ButtonWithTextProps | IconOnlyButtonProps

// Todas las clases de color, espaciado, borde, radio y texto son tokens de
// componente (button.*). Ver docs/tokens.md.
const variantClasses: Record<ButtonVariant, string> = {
  primary: [
    'bg-button-background-brand text-button-text-brand-inverted',
    'enabled:hover:bg-button-background-brand-hover enabled:active:bg-button-background-brand-pressed',
    'disabled:bg-button-background-neutral-disabled',
  ].join(' '),
  secondary: [
    'border-button-border-width border-button-border-neutral-strong',
    'bg-button-background-neutral text-button-text-neutral',
    'enabled:hover:bg-button-background-neutral-hover enabled:active:bg-button-background-neutral-pressed',
    'disabled:bg-button-background-neutral-disabled',
  ].join(' '),
  ghost: [
    'text-button-text-brand',
    'enabled:hover:bg-button-background-neutral-hover enabled:active:bg-button-background-neutral-pressed',
  ].join(' '),
  error: [
    'bg-button-background-error text-button-text-error-inverted',
    'enabled:hover:bg-button-background-error-hover enabled:active:bg-button-background-error-pressed',
    'disabled:bg-button-background-neutral-disabled',
  ].join(' '),
}

// Color del icono de cada variante
const iconClasses: Record<ButtonVariant, string> = {
  primary: 'text-button-icon-brand-inverted',
  secondary: 'text-button-icon-neutral',
  ghost: 'text-button-icon-brand',
  error: 'text-button-icon-error-inverted',
}

// Botón con texto: alto fijo y espacio a los lados
const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 gap-button-gap-sm px-button-padding-x-sm text-button',
  md: 'h-10 gap-button-gap px-button-padding-x text-button',
  lg: 'h-12 gap-button-gap px-button-padding-x-lg text-button-lg',
}

// Botón con solo icono: un círculo del mismo alto que el botón con texto
const iconOnlySizeClasses: Record<ButtonSize, string> = {
  sm: 'size-8',
  md: 'size-10',
  lg: 'size-12',
}

// Tamaño de los iconos según el tamaño del botón
const iconSizeClasses: Record<ButtonSize, string> = {
  sm: 'size-button-icon-size-sm',
  md: 'size-button-icon-size',
  lg: 'size-button-icon-size-lg',
}

export function Button({
  variant = 'primary',
  size = 'md',
  iconStart: IconStart,
  iconEnd: IconEnd,
  isLoading = false,
  fullWidth = false,
  disabled,
  type = 'button',
  className = '',
  children,
  title,
  onClick,
  ref,
  ...props
}: ButtonProps) {
  // Mientras se desarrolla, avisa si el botón se queda sin nombre accesible
  // (regla 3 de docs/accesibilidad.md). Ver accessibleName.ts.
  const buttonRef = useRef<HTMLButtonElement | null>(null)
  useAccessibleNameCheck(
    buttonRef,
    'Button',
    'Escribe un texto dentro del botón o, si solo lleva icono, usa iconStart con un aria-label que diga qué hace: <Button iconStart={IconTrash} aria-label="Borrar cita" />.',
  )
  const setRef = (node: HTMLButtonElement | null) => {
    buttonRef.current = node
    if (typeof ref === 'function') ref(node)
    else if (ref) ref.current = node
  }

  const iconOnly = children === undefined || children === null
  const iconColor = `${iconSizeClasses[size]} ${iconClasses[variant]} group-disabled:text-button-icon-neutral-disabled`
  // Mientras carga, el círculo que gira ocupa el lugar del icono de delante
  const startIcon = isLoading ? (
    <IconLoader2 className={`animate-spin ${iconColor}`} aria-hidden />
  ) : IconStart ? (
    <IconStart className={iconColor} aria-hidden />
  ) : null
  const endIcon = IconEnd ? <IconEnd className={iconColor} aria-hidden /> : null

  // Mientras carga, el botón sigue pudiendo tener el foco (si se desactivara, el
  // foco se perdería y volvería al principio de la página), pero ignora los clics
  // y el envío de formularios.
  // El círculo que gira dice «está cargando», pero está oculto al lector de pantalla
  // (como todos los iconos del botón). Para que ese significado no se pierda (regla 4
  // de docs/accesibilidad.md), mientras carga el nombre del botón lo dice: con texto,
  // se añade «Cargando» oculto a la vista; con solo icono, se añade a su aria-label.
  const ariaLabel = props['aria-label']
  const loadingAriaLabel = isLoading && ariaLabel ? `${ariaLabel}, cargando` : ariaLabel

  const handleClick: typeof onClick = (event) => {
    if (isLoading) {
      event.preventDefault()
      return
    }
    onClick?.(event)
  }

  return (
    <button
      ref={setRef}
      type={type}
      disabled={disabled}
      aria-disabled={isLoading || undefined}
      aria-busy={isLoading || undefined}
      onClick={handleClick}
      // En el botón con solo icono, la descripción también aparece al pasar el ratón
      title={title ?? (iconOnly ? props['aria-label'] : undefined)}
      className={[
        'group inline-flex shrink-0 items-center justify-center rounded-button-radius transition-colors',
        // Foco del teclado: anillo doble. Por dentro, de color (ring); por fuera, blanco (outline).
        'focus-visible:ring-button-border-width-focus focus-visible:ring-button-border-focus',
        'focus-visible:outline-solid focus-visible:outline-button-border-width-focus focus-visible:outline-offset-button-border-width-focus focus-visible:outline-button-border-inverted-focus',
        'disabled:cursor-not-allowed disabled:text-button-text-neutral-disabled aria-busy:cursor-progress',
        variantClasses[variant],
        iconOnly ? iconOnlySizeClasses[size] : sizeClasses[size],
        fullWidth && !iconOnly ? 'w-full' : '',
        className,
      ].join(' ')}
      {...props}
      aria-label={loadingAriaLabel}
    >
      {iconOnly ? (
        startIcon
      ) : (
        <>
          {startIcon}
          {children}
          {isLoading && <span className="sr-only">Cargando</span>}
          {endIcon}
        </>
      )}
    </button>
  )
}
