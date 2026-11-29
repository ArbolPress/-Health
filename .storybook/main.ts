import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  // Dónde busca Storybook las historias y las páginas de documentación
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: [
    '@storybook/addon-docs',
    // Revisa la accesibilidad de cada historia y muestra sus fallos en el panel «Accessibility»
    '@storybook/addon-a11y',
  ],
  framework: '@storybook/react-vite',
}

export default config
