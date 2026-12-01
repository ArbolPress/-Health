import { useId, useRef, type ComponentProps } from 'react'
import { IconAlertCircle } from '@tabler/icons-react'
import { useAccessibleNameCheck } from './accessibleName'

type TextareaSize = 'sm' | 'md' | 'lg'

// Como Input: el nombre del campo es siempre su título visible (label), así que no
// acepta aria-label ni aria-labelledby.
export type TextareaProps = Omit<ComponentProps<'textarea'>, 'aria-label' | 'aria-labelledby'> & {
  /** Texto que aparece encima del campo. Es su nombre accesible: no puede estar vacío. */
  label: string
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
  /** Tamaño del campo. Por defecto, `md`. */
  size?: TextareaSize
}

// Todas las clases de color, espaciado, borde, radio y texto son tokens de
// componente (textarea.*). Ver docs/tokens.md.

const sizeClasses: Record<TextareaSize, string> = {
  sm: 'px-textarea-padding-x-sm py-textarea-padding-y-sm text-textarea',
  md: 'px-textarea-padding-x py-textarea-padding-y text-textarea',
  lg: 'px-textarea-padding-x-lg py-textarea-padding-y-lg text-textarea-lg',
}

export function Textarea({
  label,
  description,
  invalid = false,
  errorMessage,
  size = 'md',
  rows = 4,
  id,
  required,
  className = '',
  ref,
  ...props
}: TextareaProps) {
  // Mientras se desarrolla, avisa si el campo se queda sin nombre accesible
  // (regla 3 de docs/accesibilidad.md). Ver accessibleName.ts.
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)
  useAccessibleNameCheck(
    textareaRef,
    'Textarea',
    'Dale un label que diga qué hay que escribir: <Textarea label="Notas de la consulta" />.',
  )
  const setRef = (node: HTMLTextAreaElement | null) => {
    textareaRef.current = node
    if (typeof ref === 'function') ref(node)
    else if (ref) ref.current = node
  }

  const generatedId = useId()
  const textareaId = id ?? generatedId
  const messageId = `${textareaId}-message`
  // Con error, su mensaje sustituye a la ayuda (los nombres siguen docs/prop-map.md)
  const showError = invalid && Boolean(errorMessage)
  const message = showError ? errorMessage : description

  return (
    <div className={['flex flex-col gap-textarea-gap', className].join(' ')}>
      <label htmlFor={textareaId} className="flex gap-textarea-gap text-textarea-label text-textarea-text-neutral">
        {label}
        {required && (
          <span className="text-textarea-text-error" aria-hidden>
            *
          </span>
        )}
      </label>

      <textarea
        ref={setRef}
        id={textareaId}
        rows={rows}
        required={required}
        aria-invalid={invalid || undefined}
        aria-describedby={message ? messageId : undefined}
        className={[
          'block w-full resize-y rounded-textarea-radius border-textarea-border-width bg-textarea-background-neutral transition-colors outline-none',
          'text-textarea-text-neutral placeholder:text-textarea-text-neutral-subtle',
          invalid ? 'border-textarea-border-error' : 'border-textarea-border-neutral-strong',
          // Foco: el mismo anillo doble que Input, también con error. Por dentro, de
          // color (ring); por fuera, blanco (outline).
          'focus-visible:ring-textarea-border-width-focus focus-visible:ring-textarea-border-focus',
          'focus-visible:outline-solid focus-visible:outline-textarea-border-width-focus focus-visible:outline-offset-textarea-border-width-focus focus-visible:outline-textarea-border-inverted-focus',
          'disabled:cursor-not-allowed disabled:border-textarea-border-neutral disabled:bg-textarea-background-neutral-disabled disabled:text-textarea-text-neutral-disabled',
          sizeClasses[size],
        ].join(' ')}
        {...props}
      />

      {message && (
        <p
          id={messageId}
          className={[
            'flex items-center gap-textarea-gap text-textarea-message',
            showError ? 'text-textarea-text-error' : 'text-textarea-text-neutral-subtle',
          ].join(' ')}
        >
          {showError && (
            <IconAlertCircle aria-hidden className="size-textarea-icon-size-message shrink-0 text-textarea-icon-error" />
          )}
          {message}
        </p>
      )}
    </div>
  )
}
