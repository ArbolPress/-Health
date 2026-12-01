import { useEffect, useId, useRef, type ComponentProps, type ReactNode } from 'react'
import { IconX } from '@tabler/icons-react'
import { Button } from '@/components'

type DialogSize = 'sm' | 'md' | 'lg'

export type DialogProps = Omit<ComponentProps<'dialog'>, 'open' | 'onClose' | 'onCancel' | 'children'> & {
  /** Si el diálogo está abierto. Se abre como modal: el resto de la pantalla no se puede usar. */
  open: boolean
  /**
   * Lo que pasa cuando la persona pide cerrarlo: con Esc, con el botón de cerrar o
   * pulsando fuera. Quien usa el diálogo pone `open` a `false`.
   */
  onClose: () => void
  /** Título visible. Es un h2 y es el nombre accesible del diálogo. */
  heading: ReactNode
  /** Texto debajo del título. Se lee al abrir el diálogo. */
  description?: ReactNode
  /** Contenido del diálogo. */
  children?: ReactNode
  /** Botones de la parte de abajo, por ejemplo «Cancelar» y «Borrar». */
  footer?: ReactNode
  /** Ancho máximo del diálogo. Por defecto, `md`. */
  size?: DialogSize
}

// Todas las clases de color, espaciado, radio, sombra y texto son tokens de
// componente (dialog.*). Ver docs/tokens.md. El ancho máximo es una clase de
// maquetación (principio 2 del ADR-001).
const sizeClasses: Record<DialogSize, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
}

export function Dialog({
  open,
  onClose,
  heading,
  description,
  children,
  footer,
  size = 'md',
  id,
  className = '',
  ...props
}: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  // Si el clic empezó en la capa de detrás (por ejemplo, al seleccionar texto y soltar
  // fuera, el clic acaba en la capa pero empezó dentro y no debe cerrar)
  const pressedOnBackdrop = useRef(false)

  const generatedId = useId()
  const dialogId = id ?? generatedId
  const headingId = `${dialogId}-heading`
  const descriptionId = `${dialogId}-description`

  // El <dialog> nativo se abre con showModal(): el navegador atrapa el foco dentro,
  // hace inerte el resto de la pantalla, cierra con Esc y, al cerrarse, devuelve el
  // foco al elemento que lo abrió.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    else if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      id={dialogId}
      aria-labelledby={headingId}
      aria-describedby={description ? descriptionId : undefined}
      // Esc: el navegador lo cerraría solo. Se impide y se avisa con onClose, para que
      // `open` siga mandando.
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      // Si algo lo cierra por otra vía (por ejemplo, un formulario con method="dialog")
      onClose={() => {
        if (open) onClose()
      }}
      // La capa de detrás pertenece al propio <dialog>: un clic que empieza y acaba en
      // ella cierra el diálogo. Dentro, el panel cubre todo el <dialog>.
      onPointerDown={(event) => {
        pressedOnBackdrop.current = event.target === event.currentTarget
      }}
      onClick={(event) => {
        if (pressedOnBackdrop.current && event.target === event.currentTarget) onClose()
        pressedOnBackdrop.current = false
      }}
      className={[
        'm-auto w-full rounded-dialog-radius bg-dialog-background-neutral text-dialog text-dialog-text-neutral shadow-dialog-elevation',
        'backdrop:bg-dialog-background-neutral-overlay',
        sizeClasses[size],
        className,
      ].join(' ')}
      {...props}
    >
      <div className="flex flex-col gap-dialog-gap p-dialog-padding">
        <div className="flex items-start gap-dialog-gap-header">
          <div className="flex min-w-0 flex-1 flex-col gap-dialog-gap-text">
            <h2 id={headingId} className="text-dialog-title">
              {heading}
            </h2>
            {description && (
              <p id={descriptionId} className="text-dialog-text-neutral-subtle">
                {description}
              </p>
            )}
          </div>
          <Button variant="ghost" size="sm" iconStart={IconX} aria-label="Cerrar" onClick={onClose} />
        </div>

        {children && <div>{children}</div>}

        {footer && <div className="flex flex-wrap justify-end gap-dialog-gap-footer">{footer}</div>}
      </div>
    </dialog>
  )
}
