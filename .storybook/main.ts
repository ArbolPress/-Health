import { fileURLToPath } from 'node:url'
import type { StorybookConfig } from '@storybook/react-vite'
import { mergeConfig } from 'vite'

const config: StorybookConfig = {
  // Dónde busca Storybook las historias y las páginas de documentación
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: [
    '@storybook/addon-docs',
    // Revisa la accesibilidad de cada historia y muestra sus fallos en el panel «Accessibility»
    '@storybook/addon-a11y',
  ],
  framework: '@storybook/react-vite',
  // El mismo alias que en vite.config.ts: @ es la carpeta src (@/components)
  viteFinal: (config) =>
    mergeConfig(config, {
      resolve: { alias: { '@': fileURLToPath(new URL('../src', import.meta.url)) } },
    }),
}

export default config
