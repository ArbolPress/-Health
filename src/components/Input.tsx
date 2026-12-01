import { useId, useRef, type ComponentProps } from 'react'
import { IconAlertCircle, type Icon } from '@tabler/icons-react'
import { useAccessibleNameCheck } from './accessibleName'

type InputSize = 'sm' | 'md' | 'lg'

// El nombre del campo es siempre su título visible (label), así que no acepta
// aria-label ni aria-labelledby: un nombre distinto del que se ve confunde a quien
// usa un lector de pantalla o controla el ordenador con la voz.
export type InputProps = Omit<ComponentProps<'input'>, 'size' | 'aria-label' | 'aria-labelledby'> & {
  /** Texto que aparece encima del campo. Es su nombre accesible: no puede estar vacío. */
  label: string
  // En JSX, los atributos con guion que no están en el tipo no se comprueban, así que
  // se declaran como prohibidos para que TypeScript avise si alguien los usa.
  /** No se usa: el nombre del campo es su `label`. */
  'aria-label'?: never
  /** No se usa: el nombre del campo es su `label`. */
  'aria-labelledby'?: never
  /** Texto de ayuda debajo del campo. */
  description?: string
  /** El valor no es válido: el campo se marca en rojo y se anuncia como no válido. */
  invalid?: boolean
  /** Texto que explica el error. Solo se muestra si `invalid` es `true`, y sustituye a la ayuda. */
  errorMessage?: string
  /** Icono de Tabler dentro del campo, delante del texto. */
  iconStart?: Icon
  /** Tamaño del campo. Por defecto, `md`. */
  size?: InputSize
}

// Todas las clases de color, espaciado, borde, radio y texto son tokens de
// componente (input.*). Ver docs/tokens.md.

// La caja del campo: el borde, el fondo y el espacio lateral van aquí, y dentro
// se colocan el icono y el texto uno al lado del otro.
const boxSizeClasses: Record<InputSize, string> = {
  sm: 'h-8 px-input-padding-x-sm',
  md: 'h-10 px-input-padding-x',
  lg: 'h-12 px-input-padding-x-lg',
}

const textSizeClasses: Record<InputSize, string> = {
  sm: 'text-input',
  md: 'text-input',
  lg: 'text-input-lg',
}

// Tamaño del icono según el tamaño del campo
const iconSizeClasses: Record<InputSize, string> = {
  sm: 'size-input-icon-size-sm',
  md: 'size-input-icon-size',
  lg: 'size-input-icon-size-lg',
}

export function Input({
  label,
  description,
  invalid = false,
  errorMessage,
  iconStart: IconStart,
  size = 'md',
  id,
  required,
  className = '',
  ref,
  ...props
}: InputProps) {
  // Mientras se desarrolla, avisa si el campo se queda sin nombre accesible
  // (regla 3 de docs/accesibilidad.md). Ver accessibleName.ts.
  const inputRef = useRef<HTMLInputElement | null>(null)
  useAccessibleNameCheck(
    inputRef,
    'Input',
    'Dale un label que diga qué hay que escribir: <Input label="Correo electrónico" />.',
  )
  const setRef = (node: HTMLInputElement | null) => {
    inputRef.current = node
    if (typeof ref === 'function') ref(node)
    else if (ref) ref.current = node
  }

  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = `${inputId}-message`
  // Con error, su mensaje sustituye a la ayuda (los nombres siguen docs/prop-map.md)
  const showError = invalid && Boolean(errorMessage)
  const message = showError ? errorMessage : description

  return (
    <div className={['flex flex-col gap-input-gap', className].join(' ')}>
      <label htmlFor={inputId} className="flex gap-input-gap text-input-label text-input-text-neutral">
        {label}
        {required && (
          <span className="text-input-text-error" aria-hidden>
            *
          </span>
        )}
      </label>

      <div
        className={[
          'flex items-center gap-input-gap rounded-input-radius border-input-border-width bg-input-background-neutral transition-colors',
          // Foco: el mismo anillo doble que el botón, también con error. Por dentro,
          // de color (ring); por fuera, blanco (outline).
          'focus-within:ring-input-border-width-focus focus-within:ring-input-border-focus',
          'focus-within:outline-solid focus-within:outline-input-border-width-focus focus-within:outline-offset-input-border-width-focus focus-within:outline-input-border-inverted-focus',
          invalid ? 'border-input-border-error' : 'border-input-border-neutral-strong',
          'has-disabled:cursor-not-allowed has-disabled:border-input-border-neutral has-disabled:bg-input-background-neutral-disabled',
          boxSizeClasses[size],
        ].join(' ')}
      >
        {IconStart && (
          <IconStart
            aria-hidden
            className={[
              'pointer-events-none shrink-0 text-input-icon-neutral-subtle',
              iconSizeClasses[size],
            ].join(' ')}
          />
        )}
        <input
          ref={setRef}
          id={inputId}
          required={required}
          aria-invalid={invalid || undefined}
          aria-describedby={message ? messageId : undefined}
          className={[
            'h-full min-w-0 flex-1 bg-transparent outline-none',
            'text-input-text-neutral placeholder:text-input-text-neutral-subtle',
            'disabled:cursor-not-allowed disabled:text-input-text-neutral-disabled',
            textSizeClasses[size],
          ].join(' ')}
          {...props}
        />
      </div>

      {message && (
        <p
          id={messageId}
          className={[
            'flex items-center gap-input-gap text-input-message',
            showError ? 'text-input-text-error' : 'text-input-text-neutral-subtle',
          ].join(' ')}
        >
          {showError && <IconAlertCircle aria-hidden className="size-input-icon-size-message shrink-0 text-input-icon-error" />}
          {message}
        </p>
      )}
    </div>
  )
}
