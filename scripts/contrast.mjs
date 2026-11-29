#!/usr/bin/env node
// Comprueba el contraste de los colores de DSHealth a partir de reglas por grupos.
//
// Lee tokens/contrast-pairs.json (las reglas) y tokens/tokens.json (los colores),
// genera todas las parejas color + fondo que salen de las reglas, calcula el
// contraste de cada una según WCAG y escribe el resultado en docs/contraste.md.
//
// Uso:
//   npm run contrast               escribe docs/contraste.md
//   npm run contrast -- --check    solo comprueba que docs/contraste.md está al día

import { readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const TOKENS = 'tokens/tokens.json'
const RULES = 'tokens/contrast-pairs.json'
const OUTPUT = 'docs/contraste.md'

const tokens = JSON.parse(await readFile(join(root, TOKENS), 'utf8'))
const config = JSON.parse(await readFile(join(root, RULES), 'utf8'))

// ---------------------------------------------------------------------------
// 1. Todos los colores semánticos, con su valor final y el primitivo del que salen
// ---------------------------------------------------------------------------

function findNode(path) {
  let node = tokens
  for (const part of path) node = node?.[part]
  if (node && !('$value' in node) && '$root' in node) node = node.$root
  return node
}

/** Sigue la cadena de alias hasta el valor real. Devuelve también el primitivo. */
function resolve(value) {
  let primitive = null
  while (typeof value === 'string' && value.startsWith('{')) {
    const path = value.slice(1, -1).split('.').filter((p) => p !== '$root')
    if (path[0] === 'primitive') primitive = path.slice(1).join('.')
    value = findNode(path).$value
  }
  return { value, primitive }
}

/** Lista plana de los colores de semantic: «color.text.neutral» → { hex, primitive } */
function semanticColors() {
  const out = new Map()
  const walk = (node, path) => {
    for (const [key, child] of Object.entries(node)) {
      if (key.startsWith('$') && key !== '$root') continue
      const childPath = key === '$root' ? path : [...path, key]
      if (child && typeof child === 'object' && '$value' in child) {
        const { value, primitive } = resolve(child.$value)
        out.set(childPath.join('.'), { hex: value.hex, primitive })
      } else if (child && typeof child === 'object') {
        walk(child, childPath)
      }
    }
  }
  walk(tokens.semantic.color, ['color'])
  return out
}

const colors = semanticColors()

// ---------------------------------------------------------------------------
// 2. Patrones de nombres: * es una parte, ** son una o varias
// ---------------------------------------------------------------------------

function toRegExp(pattern) {
  const source = pattern
    .split('.')
    .map((part) => (part === '**' ? '[^.]+(?:\\.[^.]+)*' : part === '*' ? '[^.]+' : part.replace(/[-]/g, '\\-')))
    .join('\\.')
  return new RegExp(`^${source}$`)
}

const matchesAny = (name, patterns = []) => patterns.some((p) => toRegExp(p).test(name))
const isExempt = (name) => matchesAny(name, config.exempt?.match)

function foregroundsOf(rule) {
  return [...colors.keys()].filter(
    (name) => matchesAny(name, rule.foreground.match) && !matchesAny(name, rule.foreground.exclude) && !isExempt(name),
  )
}

// ---------------------------------------------------------------------------
// 3. Contraste según WCAG 2.2
// ---------------------------------------------------------------------------

function luminance(hex) {
  const channel = (i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5)
}

function contrast(a, b) {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (high + 0.05) / (low + 0.05)
}

// ---------------------------------------------------------------------------
// 4. Generar las parejas
// ---------------------------------------------------------------------------

const errors = []
for (const [id, group] of Object.entries(config.groups)) {
  for (const name of group.tokens) {
    if (!colors.has(name)) errors.push(`El grupo «${id}» incluye ${name}, que no existe en ${TOKENS}.`)
  }
}

const results = config.rules.map((rule) => {
  const group = config.groups[rule.background]
  if (!group) errors.push(`La regla «${rule.id}» usa el grupo «${rule.background}», que no existe.`)
  const foregrounds = foregroundsOf(rule)
  if (foregrounds.length === 0) errors.push(`La regla «${rule.id}» no encaja con ningún color.`)
  const pairs = []
  for (const fg of foregrounds) {
    for (const bg of group?.tokens ?? []) {
      if (!colors.has(bg)) continue
      const ratio = contrast(colors.get(fg).hex, colors.get(bg).hex)
      pairs.push({ fg, bg, ratio, pass: ratio >= rule.min })
    }
  }
  return { rule, foregrounds, pairs }
})

if (errors.length) {
  for (const e of errors) console.error(e)
  process.exit(1)
}

// ---------------------------------------------------------------------------
// 5. Escribir docs/contraste.md
// ---------------------------------------------------------------------------

const fmt = (n) => n.toFixed(2).replace('.', ',')
const minLabel = (rule) => `${String(rule.min).replace('.', ',')}:1`
const swatchName = (name) => `\`${name}\` (${colors.get(name).primitive})`
const KIND = { text: 'texto', ui: 'interfaz' }

const all = results.flatMap((r) => r.pairs.map((p) => ({ ...p, rule: r.rule })))
const failing = all.filter((p) => !p.pass)

const out = [
  '# Contraste de los colores',
  '',
  `> Archivo generado por \`scripts/contrast.mjs\` a partir de \`${RULES}\` y \`${TOKENS}\`. No lo edites a mano: ejecuta \`npm run contrast\`.`,
  '',
  `Las parejas salen de las **reglas por grupos** de \`${RULES}\`: cada regla dice qué colores, por su nombre, van sobre qué grupo de fondos. Un color nuevo entra solo en su regla por su nombre, y un fondo nuevo solo hay que añadirlo a su grupo. Las reglas de accesibilidad están en [\`docs/accesibilidad.md\`](accesibilidad.md).`,
  '',
  '## Resumen',
  '',
  `**${all.length} parejas: ${all.length - failing.length} pasan y ${failing.length} no pasan.**`,
  '',
  '| Regla | Qué comprueba | Tipo | Mínimo | Parejas | Pasan | No pasan |',
  '| --- | --- | --- | --- | ---: | ---: | ---: |',
  ...results.map(
    ({ rule, pairs }) =>
      `| \`${rule.id}\` | ${rule.$description} | ${KIND[rule.kind]} | ${minLabel(rule)} | ${pairs.length} | ${pairs.filter((p) => p.pass).length} | ${pairs.filter((p) => !p.pass).length} |`,
  ),
  '',
  '## Parejas que no pasan',
  '',
]
if (failing.length === 0) {
  out.push('Ninguna. ✅', '')
} else {
  out.push('| Color | Fondo | Contraste | Mínimo | Regla |', '| --- | --- | ---: | ---: | --- |')
  for (const p of failing.sort((a, b) => a.ratio - b.ratio)) {
    out.push(`| ${swatchName(p.fg)} | ${swatchName(p.bg)} | ${fmt(p.ratio)}:1 | ${minLabel(p.rule)} | \`${p.rule.id}\` |`)
  }
  out.push('')
}
out.push('## Grupos de fondos', '')
for (const [id, group] of Object.entries(config.groups)) {
  out.push(`- **\`${id}\`:** ${group.$description}`, `  ${group.tokens.map((t) => `\`${t}\``).join(', ')}.`)
}
out.push('', `**Fuera de las reglas:** ${config.exempt.$description}`, '', '## Todas las parejas, por regla', '')
for (const { rule, pairs } of results) {
  out.push(`### \`${rule.id}\``, '', `${rule.$description} Tipo ${KIND[rule.kind]}, mínimo ${minLabel(rule)}.`, '')
  out.push('| Color | Fondo | Contraste | ¿Pasa? |', '| --- | --- | ---: | :---: |')
  for (const p of pairs) out.push(`| ${swatchName(p.fg)} | ${swatchName(p.bg)} | ${fmt(p.ratio)}:1 | ${p.pass ? '✅' : '❌'} |`)
  out.push('')
}
const content = out.join('\n')

if (process.argv.includes('--check')) {
  const current = await readFile(join(root, OUTPUT), 'utf8').catch(() => null)
  if (current !== content) {
    console.error(`${OUTPUT} no está al día. Ejecuta «npm run contrast».`)
    process.exit(1)
  }
  console.log(`${OUTPUT} está al día.`)
} else {
  await writeFile(join(root, OUTPUT), content)
  console.log(`Generado ${OUTPUT}: ${all.length} parejas, ${all.length - failing.length} pasan y ${failing.length} no pasan.`)
  for (const p of failing) console.log(`  ✗ ${p.fg} sobre ${p.bg}: ${fmt(p.ratio)}:1 (mínimo ${minLabel(p.rule)})`)
}
