import { expect, userEvent, waitFor } from 'storybook/test'

// Ayudas para las pruebas de teclado de las historias «Teclado».
// Comprueban la regla 2 de docs/accesibilidad.md: todo se alcanza con Tab, en
// orden, y el foco se ve con el anillo doble (de color por dentro, blanco por fuera).

type Interactive = 'button' | 'input' | 'textarea'

/** Convierte una variable CSS de color en el color que calcula el navegador. */
function cssColor(variable: string) {
  const probe = document.createElement('span')
  probe.style.color = `var(${variable})`
  document.body.append(probe)
  const value = getComputedStyle(probe).color
  probe.remove()
  return value
}

/** Quita el foco de donde esté, para que el primer Tab empiece desde el principio. */
export function resetFocus() {
  ;(document.activeElement as HTMLElement | null)?.blur()
}

/**
 * Comprueba que `ringElement` muestra el anillo doble del foco con los tokens del
 * componente: por dentro, el anillo de color (border.focus); por fuera, el blanco
 * (border.inverted.focus).
 */
export async function expectFocusRing(ringElement: Element, component: Interactive) {
  const inner = cssColor(`--component-${component}-border-focus`)
  const outer = cssColor(`--component-${component}-border-inverted-focus`)
  // Los componentes cambian de color con una transición corta: se espera a que termine
  await waitFor(async () => {
    const style = getComputedStyle(ringElement)
    await expect(style.boxShadow, 'el anillo interior, de color, se ve').toContain(inner)
    await expect(style.outlineStyle, 'el anillo exterior se ve').toBe('solid')
    await expect(parseFloat(style.outlineWidth), 'el anillo exterior tiene grosor').toBeGreaterThan(0)
    await expect(style.outlineColor, 'el anillo exterior es blanco').toBe(outer)
  })
}

/**
 * Pulsa Tab y comprueba que el foco llega a `target` y que se ve. En Input, el
 * anillo se dibuja en la caja que rodea al campo, así que se pasa como `ringElement`.
 */
export async function tabTo(target: HTMLElement, component: Interactive, ringElement: Element = target) {
  await userEvent.tab()
  await expect(target, 'el foco llega al siguiente elemento, en orden').toHaveFocus()
  await expectFocusRing(ringElement, component)
}
