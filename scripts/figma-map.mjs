#!/usr/bin/env node
// Genera docs/figma-map.md: qué propiedad de Figma le toca a cada prop de cada
// componente, según las reglas de figma/reglas.json y las excepciones de su contrato.
//
// Lee contracts/*.json (props, estados, partes y excepciones) y figma/reglas.json.
// Para cada prop prueba las reglas en orden y gana la primera que encaja. Una
// excepción del contrato con el campo figma manda sobre la regla. Si una prop no
// encaja en ninguna regla y no tiene excepción, el comando lo dice y termina con error.
//
// Uso:
//   npm run figma-map               escribe docs/figma-map.md
//   npm run figma-map -- --check    solo comprueba que docs/figma-map.md está al día

import { readdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const RULES = 'figma/reglas.json'
const CONTRACTS = 'contracts'
const OUTPUT = 'docs/figma-map.md'

const readJson = async (path) => JSON.parse(await readFile(join(root, path), 'utf8'))
const reglas = await readJson(RULES)
const files = (await readdir(join(root, CONTRACTS))).filter((f) => f.endsWith('.json') && f !== 'contract.schema.json').sort()
const contracts = await Promise.all(files.map((f) => readJson(`${CONTRACTS}/${f}`)))

// ---------------------------------------------------------------------------
// 1. Qué tipo tiene cada prop (ver «types» en figma/reglas.json)
// ---------------------------------------------------------------------------

const ENUM = /^\s*('[^']*'|-?\d+)(\s*\|\s*('[^']*'|-?\d+))+\s*$/

function kinds(prop) {
  const t = prop.type.trim()
  const out = new Set()
  if (t === 'boolean') out.add('boolean')
  if (ENUM.test(t)) out.add('enum')
  if (t.endsWith('[]')) out.add('list')
  if (/^Icon\b/.test(t)) out.add('icon')
  if (t === 'string' || t === 'ReactNode') out.add('text')
  if (t === 'ReactNode') out.add('node')
  return out
}

const enumValues = (type) => [...type.matchAll(/'([^']*)'|(-?\d+)/g)].map((m) => m[1] ?? m[2])

// ---------------------------------------------------------------------------
// 2. Qué regla encaja con cada prop
// ---------------------------------------------------------------------------

function matches(match, prop, contract) {
  if (match.anyOf) return match.anyOf.some((m) => matches(m, prop, contract))
  if (match.type && !kinds(prop).has(match.type)) return false
  if (match.names && !match.names.includes(prop.name)) return false
  if (match.namePattern && !new RegExp(match.namePattern).test(prop.name)) return false
  if (match.inherited !== undefined && prop.inherited !== match.inherited) return false
  if (match.required !== undefined && prop.required !== match.required) return false
  if (match.unlessPart && contract.anatomy.some((a) => a.part === match.unlessPart)) return false
  return true
}

function figmaProperties(template, prop) {
  return template.map((p) => ({
    name: p.name.replace('{name}', prop.name),
    type: p.type,
    values: p.values === '{values}' ? enumValues(prop.type) : p.values,
  }))
}

const errors = []

function mapContract(contract) {
  const exceptions = (contract.exceptions ?? []).filter((e) => e.figma)
  const exceptionFor = (name) => exceptions.find((e) => e.figma.prop === name)
  const rows = []
  for (const prop of contract.props) {
    const exception = exceptionFor(prop.name)
    if (exception) {
      rows.push({ prop: prop.name, properties: exception.figma.properties, rule: 'excepción', why: exception.reason })
      continue
    }
    const rule = reglas.rules.find((r) => matches(r.match, prop, contract))
    if (!rule) {
      errors.push(`${contract.name}.${prop.name} (${prop.type}) no encaja en ninguna regla de ${RULES}: añade una excepción con el campo figma en su contrato.`)
      continue
    }
    rows.push({ prop: prop.name, properties: figmaProperties(rule.figma, prop), rule: rule.id, why: rule.why })
  }
  // Las propiedades que solo existen en Figma, al final
  for (const extra of reglas.figmaOnly) {
    const applies = extra.when === 'intrinsicStates' && contract.states.intrinsic.length > 0
    const exception = exceptionFor(extra.figma[0].name)
    if (exception) {
      rows.push({ prop: null, properties: exception.figma.properties, rule: 'excepción', why: exception.reason, figmaOnly: extra.figma[0].name })
    } else if (applies) {
      rows.push({ prop: null, properties: extra.figma, rule: extra.id, why: extra.why, figmaOnly: extra.figma[0].name })
    }
  }
  // Una excepción que no corresponde a ninguna prop es un error de escritura
  for (const e of exceptions) {
    const known = contract.props.some((p) => p.name === e.figma.prop) || reglas.figmaOnly.some((x) => x.figma[0].name === e.figma.prop)
    if (!known) errors.push(`${contract.name}: la excepción figma habla de «${e.figma.prop}», que no es una prop del contrato.`)
  }
  return rows
}

// ---------------------------------------------------------------------------
// 3. Escribir docs/figma-map.md
// ---------------------------------------------------------------------------

const code = (s) => `\`${s}\``
// Los nombres de las capas, en camelCase como las props: icon-start → iconStart
const camel = (s) => s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase())
const cell = (s) => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ')

const out = [
  '# Del código a Figma',
  '',
  `> Archivo generado por \`scripts/figma-map.mjs\` a partir de \`contracts/\` y \`${RULES}\`. No lo edites a mano: ejecuta \`npm run figma-map\`.`,
  '',
  'Qué propiedad de Figma le toca a cada prop de cada componente. Lo que acaba en Figma (nombres de las propiedades, tipos, valores y nombres de las capas) va en inglés, igual que en el código. Las propiedades van en el mismo orden que las props del contrato.',
  '',
  '## Las reglas',
  '',
  `Para cada prop se prueban en este orden y gana la primera que encaja. Lo que no encaja en ninguna, o encaja mal, va como excepción en el contrato del componente, y la aprueba una persona.`,
  '',
  '| Regla | A qué props se aplica | Propiedades en Figma |',
  '| --- | --- | --- |',
]
const templ = (fig) => (fig.length ? fig.map((p) => `${code(p.name)} ${p.type}${p.values ? ` (${Array.isArray(p.values) ? p.values.join(', ') : 'sus valores'})` : ''}`).join(' + ') : 'Ninguna')
for (const r of reglas.rules) out.push(`| ${code(r.id)} | ${cell(r.description)} | ${cell(templ(r.figma))} |`)
for (const r of reglas.figmaOnly) out.push(`| ${code(r.id)} | ${cell(r.description)} | ${cell(templ(r.figma))} |`)
out.push('')

for (const contract of contracts) {
  const rows = mapContract(contract)
  out.push(`## ${contract.name}`, '', '| Prop | Propiedad en Figma | Tipo | Valores | Regla | Por qué |', '| --- | --- | --- | --- | --- | --- |')
  for (const row of rows) {
    const propCell = row.prop ? code(row.prop) : `${code(row.figmaOnly)} (solo en Figma)`
    const ruleCell = row.rule === 'excepción' ? '**excepción**' : code(row.rule)
    if (row.properties.length === 0) {
      out.push(`| ${propCell} | — | — | — | ${ruleCell} | ${cell(row.why)} |`)
      continue
    }
    row.properties.forEach((p, i) => {
      out.push(
        `| ${i === 0 ? propCell : ''} | ${code(p.name)} | ${p.type} | ${p.values ? p.values.map(code).join(', ') : '—'} | ${i === 0 ? ruleCell : ''} | ${i === 0 ? cell(row.why) : ''} |`,
      )
    })
  }
  out.push('', `**Capas** (las partes de su contrato, en camelCase): ${contract.anatomy.map((a) => code(camel(a.part))).join(', ')}.`, '')
}

if (errors.length) {
  console.error(`${errors.length} problema(s):`)
  for (const e of errors) console.error(`  ✗ ${e}`)
  process.exit(1)
}

const content = out.join('\n')
if (process.argv.includes('--check')) {
  const current = await readFile(join(root, OUTPUT), 'utf8').catch(() => null)
  if (current !== content) {
    console.error(`${OUTPUT} no está al día. Ejecuta «npm run figma-map».`)
    process.exit(1)
  }
  console.log(`${OUTPUT} está al día.`)
} else {
  await writeFile(join(root, OUTPUT), content)
  console.log(`Generado ${OUTPUT}: ${contracts.length} componentes.`)
}
