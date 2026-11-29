import { useEffect, type RefObject } from 'react'

// Regla 3 de docs/accesibilidad.md: cada componente interactivo tiene un nombre que
// lee el lector de pantalla (su texto, su label o un aria-label).
//
// TypeScript no puede detectar un texto vacío o un icono puesto como contenido, así
// que, mientras se desarrolla, los componentes comprueban su nombre al dibujarse y
// avisan con un error en la consola si se quedan sin él. En la versión publicada de
// la app esta comprobación no se ejecuta.

/** Texto de un elemento sin lo que está oculto al lector de pantalla (aria-hidden). */
function readableText(element: Element) {
  const copy = element.cloneNode(true) as Element
  copy.querySelectorAll('[aria-hidden="true"]').forEach((hidden) => hidden.remove())
  return copy.textContent ?? ''
}

/** Texto de los elementos a los que apunta aria-labelledby. */
function labelledByText(element: HTMLElement) {
  const ids = element.getAttribute('aria-labelledby')?.split(/\s+/) ?? []
  return ids.map((id) => {
    const target = document.getElementById(id)
    return target ? readableText(target) : ''
  }).join(' ')
}

/** Texto de los <label> unidos al campo. */
function labelsText(element: HTMLElement) {
  const labels = (element as HTMLInputElement).labels
  return labels ? [...labels].map(readableText).join(' ') : ''
}

/** El nombre que leería un lector de pantalla, con las tres fuentes de la regla. */
export function accessibleName(element: HTMLElement) {
  return [element.getAttribute('aria-label') ?? '', labelledByText(element), labelsText(element), readableText(element)]
    .map((text) => text.trim())
    .find(Boolean) ?? ''
}

/**
 * Avisa en la consola, solo mientras se desarrolla, si el elemento se queda sin
 * nombre accesible.
 */
export function useAccessibleNameCheck(ref: RefObject<HTMLElement | null>, component: string, howToFix: string) {
  useEffect(() => {
    if (!import.meta.env.DEV || !ref.current) return
    if (!accessibleName(ref.current)) {
      console.error(`DSHealth · ${component} sin nombre accesible: un lector de pantalla no sabrá qué es. ${howToFix}`)
    }
  })
}
