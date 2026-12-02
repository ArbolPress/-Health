import type { Preview } from '@storybook/react-vite'
// Carga Tailwind para que los componentes se vean igual que en la app
import '../src/index.css'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    // Complemento de accesibilidad: revisa cada historia con axe y muestra sus fallos
    // en el panel «Accessibility». Se limita a las normas WCAG 2.0, 2.1 y 2.2 de
    // nivel A y AA, que es el objetivo de docs/accesibilidad.md, y añade el orden de los
    // encabezados (heading-order), que pide la regla 4 de docs/accesibilidad.md. Con
    // test: 'error', un fallo de accesibilidad cuenta como error si las historias se
    // ejecutan como pruebas.
    a11y: {
      options: {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
        rules: { 'heading-order': { enabled: true } },
      },
      test: 'error',
    },
  },
}

export default preview
