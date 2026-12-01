#!/usr/bin/env node
// Comprueba los contratos de los componentes de DSHealth.
//
// Para cada contracts/<componente>.json comprueba que:
//   1. cumple contracts/contract.schema.json (JSON Schema 2020-12);
//   2. "$schema" es su primer campo;
//   3. su archivo (file) existe y su línea import nombra al componente;
//   4. sus tokens existen en tokens/tokens.json, son de su componente y no falta
//      ninguno de los que tiene en la capa component.
// Y que cada componente exportado en src/components/index.ts tiene su contrato.
//
// Uso:
//   npm run contracts    comprueba y, si algo falla, dice qué y termina con error

import { readdir, readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import Ajv2020 from 'ajv/dist/2020.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const CONTRACTS = 'contracts'
const SCHEMA = 'contracts/contract.schema.json'
const TOKENS = 'tokens/tokens.json'
const INDEX = 'src/components/index.ts'

const readJson = async (path) => JSON.parse(await readFile(join(root, path), 'utf8'))
const schema = await readJson(SCHEMA)
const tokens = await readJson(TOKENS)
const validate = new Ajv2020({ allErrors: true, strict: false }).compile(schema)

/** El error de Ajv, dicho en español para los casos habituales. */
function message(e) {
  const p = e.params
  switch (e.keyword) {
    case 'required': return `falta el campo obligatorio «${p.missingProperty}»`
    case 'additionalProperties': return `el campo «${p.additionalProperty}» no existe en el esquema`
    case 'type': return `tiene que ser ${p.type}`
    case 'enum': return `tiene que ser uno de estos valores: ${p.allowedValues.join(', ')}`
    case 'pattern': return `no tiene la forma esperada (${p.pattern})`
    case 'minItems': return `tiene que tener al menos ${p.limit} elemento(s)`
    case 'minLength': return `es demasiado corto (mínimo ${p.limit} caracteres)`
    default: return e.message
  }
}

/** Rutas de todos los tokens de un componente, como component.button.padding-x. */
function componentTokens(component) {
  const out = []
  const walk = (node, path) => {
    if (!node || typeof node !== 'object') return
    if ('$value' in node) out.push(path.join('.'))
    for (const [key, child] of Object.entries(node)) {
      if (key === '$root') walk(child, path)
      else if (!key.startsWith('$')) walk(child, [...path, key])
    }
  }
  walk(tokens.component?.[component], ['component', component])
  return out
}

/** Si una ruta existe en tokens.json (un token guardado en $root se nombra por su grupo). */
function tokenExists(path) {
  let node = tokens
  for (const part of path.split('.')) node = node?.[part]
  return Boolean(node && typeof node === 'object' && ('$value' in node || '$root' in node))
}

const files = (await readdir(join(root, CONTRACTS))).filter((f) => f.endsWith('.json') && f !== 'contract.schema.json')
const errors = []
const contracted = new Set()

for (const file of files.sort()) {
  const path = `${CONTRACTS}/${file}`
  const raw = await readFile(join(root, path), 'utf8')
  const contract = JSON.parse(raw)
  const problems = []

  // 1. El esquema
  if (!validate(contract)) {
    for (const e of validate.errors) problems.push(`no cumple el esquema en ${e.instancePath || '(raíz)'}: ${message(e)}`)
  }

  // 2. "$schema" primero
  if (Object.keys(contract)[0] !== '$schema') problems.push('"$schema" no es el primer campo')

  // 3. El archivo y la línea import
  const name = contract.name
  if (name) contracted.add(name)
  if (contract.file && !existsSync(join(root, contract.file))) problems.push(`no existe ${contract.file}`)
  if (name && contract.import && !new RegExp(`\\{ ${name}[ ,]`).test(contract.import)) {
    problems.push(`la línea import no importa ${name}`)
  }

  // 4. Los tokens
  const component = file.replace(/\.json$/, '')
  const listed = contract.tokens ?? []
  const own = componentTokens(component)
  for (const token of listed) {
    if (!tokenExists(token)) problems.push(`el token ${token} no existe en ${TOKENS}`)
    else if (!token.startsWith(`component.${component}.`)) problems.push(`el token ${token} no es de ${component}`)
  }
  const missing = own.filter((token) => !listed.includes(token))
  if (missing.length) {
    const count = missing.length === 1 ? 'falta 1 token' : `faltan ${missing.length} tokens`
    problems.push(`${count} de ${component}: ${missing.join(', ')}`)
  }

  if (problems.length) errors.push(...problems.map((p) => `${path}: ${p}`))
  else console.log(`✓ ${path}`)
}

// Cada componente exportado tiene su contrato
const index = await readFile(join(root, INDEX), 'utf8')
for (const [, name] of index.matchAll(/^export \{ (\w+)/gm)) {
  if (!contracted.has(name)) errors.push(`${INDEX}: ${name} no tiene contrato en ${CONTRACTS}/`)
}

if (errors.length) {
  console.error(`\n${errors.length} problema(s):`)
  for (const e of errors) console.error(`  ✗ ${e}`)
  process.exit(1)
}
console.log(`\nLos ${files.length} contratos cumplen el esquema y sus tokens están completos.`)
