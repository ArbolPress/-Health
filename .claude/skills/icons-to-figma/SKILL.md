---
name: icons-to-figma
description: Lleva a la página Icons de Figma, como componentes de 24 × 24 px, los iconos outline de Tabler Icons que usan los componentes de src/components, y solo esos, con el conector de Figma que esté conectado (el MCP de Figma o figma-cli). Úsala después de tokens-to-figma y antes de components-to-figma, y cada vez que un componente empiece a usar un icono nuevo.
---

# Iconos a Figma

## Alcance

- **Pasa a Figma los iconos que usan los componentes de `src/components/`**, no toda la librería de Tabler Icons.
- **Solo la versión outline.** Nunca la filled: si un componente usa un icono filled (`Icon…Filled`), para y dilo.
- **Se usa antes de `components-to-figma`**, que pone estos iconos dentro de los componentes con un intercambio de instancia.
- **Requisito: `tokens-to-figma` ya ejecutada.** El color de los iconos se enlaza a la variable `color/icon/neutral`. Si `figma/variables.json` no existe o esas variables no están en el archivo, para y dilo.
- **Lo demás lo pasan otras skills:** los tokens, `tokens-to-figma`; los componentes, `components-to-figma`.
- **Manda el código** ([ADR-003](../../../docs/adr/003-fuente-de-verdad.md)): el dibujo de cada icono es el de Tabler Icons tal cual, sin retocarlo en Figma.

## Archivos que lee

- **`src/components/*.tsx`:** qué iconos importan de `@tabler/icons-react`. Solo los componentes: no las historias (`*.stories.tsx`) ni los tests (`*.test.tsx`), que usan iconos de ejemplo. El tipo `Icon` no es un icono.
- **El dibujo de cada icono**, en `node_modules/@tabler/icons-react/dist/esm/icons/Icon<Nombre>.mjs`:
  - **`__iconNode`:** la lista de sus paths (`["path", { "d": "…" }]`);
  - **`createReactComponent("outline", …)`:** confirma que es outline;
  - **`node_modules/@tabler/icons-react/dist/esm/defaultAttributes.mjs`:** los atributos de la versión outline: lienzo de 24 × 24, sin relleno, trazo de 2 px y extremos y uniones redondeados.

  Si un icono trae una pieza que no es `path` (`circle`, `rect`, `line`…), se incluye igual, con sus atributos tal cual.
- **`figma/variables.json`:** el ID de la variable `semantic.color.icon.neutral` y el archivo de Figma (`fileKey`).

## Pasos

### Preparar

- **Conector:**
  - con el **MCP de Figma**, carga antes su skill `figma-use` (obligatoria para `use_figma`) y llama a `create_session` con el archivo de `figma/variables.json`;
  - con **figma-cli**, ejecuta el mismo código de la Plugin API con su orden para ello (ver `figma-cli --help`).
  - Si no hay ninguno conectado, para y dilo.
- **Llamadas:** las que cambian el archivo van **de una en una**, nunca en paralelo.

### 1. Crear solo los que falten

- **Lee la página Icons:**
  - si no existe, créala;
  - si ya tiene iconos, lista sus componentes por nombre.
- **Crea solo los iconos que falten.** No dupliques ninguno ni rehagas los que ya están. Así, cuando un componente use un icono nuevo, basta con volver a usar esta skill.
- **Si un icono de la página ya no lo usa ningún componente**, no lo borres: dilo al terminar, para que lo decida una persona.

### 2. Nombre

- **El del código, sin el prefijo `Icon`:** `IconPlus` → `Plus`, `IconAlertCircle` → `AlertCircle`.
- **Nunca** `IconPlus` ni `tabler/Plus`.

### 3. Un componente de 24 × 24 px

**Cada icono es un componente nativo de Figma de 24 × 24 px, sin fondo**, listo para intercambiarse dentro de otros componentes (intercambio de instancia).

### 4. El dibujo, tal cual

- **Monta un SVG** con los paths de `__iconNode` y los atributos de la versión outline (`viewBox="0 0 24 24"`, sin relleno, trazo de 2 px, extremos y uniones redondeados). Impórtalo con `figma.createNodeFromSvg`.
- **Junta todos los paths en un único vector**, con `figma.flatten`, y **conviértelo en relleno** («Outline stroke», `outlineStroke()`), en **una sola capa que se llama siempre `SVG`**.
  - Se dibuja con el trazo de Tabler (2 px, redondeado) y después se convierte: así, al hacer el icono más pequeño, el grosor se estrecha con él, igual que en el código.
  - No queda ningún trazo ni ningún marco o grupo intermedio.
- **No cambies nada del dibujo.** El vector conserva su **tamaño y su posición naturales dentro de los 24 px**: no se estira ni se deforma. Sus restricciones son **Escalar** (`SCALE`) en horizontal y en vertical, para que escale con el componente.
- **Color:** el relleno se enlaza al token semántico **`color/icon/neutral`**, de la colección `Semantic`.

### 5. Grosor

**El grosor es el de Tabler, 2 px, y queda dibujado en el relleno.** Como ya no es un trazo, no se enlaza a ninguna variable.

### 6. Descripción

**La descripción del componente dice que es un icono outline de Tabler Icons, su nombre completo y su trazo**, y nada más. Por ejemplo:

> Icono outline de Tabler Icons · IconPlus · trazo 2px

**No dice qué componentes lo usan:** eso cambia y está en el código.

### 7. Cuadrícula

- **Los iconos van directamente en la página**, sin marcos, secciones ni grupos que los agrupen.
- **Forman una cuadrícula en orden alfabético**, con 24 px entre uno y otro, en horizontal y en vertical.
- **Los nuevos van en el siguiente hueco libre**, sin mover los que ya estaban.

### 8. Devolver la lista

Al terminar, **devuelve la lista nombre → componente**, para que `components-to-figma` los use en el intercambio de instancia:

```json
{
  "AlertCircle": { "code": "IconAlertCircle", "id": "12:34", "key": "…" },
  "X": { "code": "IconX", "id": "12:40", "key": "…" }
}
```

- **`id`:** el ID del componente, el que ha devuelto Figma.
- **`key`:** su clave de componente.

Di también qué iconos se han creado ahora, cuáles ya estaban, y si alguno de la página ya no lo usa ningún componente.

## Resultado

**La página Icons en Figma, con un componente por icono** de los que usan los componentes de `src/components/`.

## Checklist

Antes de terminar, comprueba en Figma:

- [ ] **Nombres sin prefijo:** `Plus`, no `IconPlus` ni `tabler/Plus`.
- [ ] **Cada icono es un componente de 24 × 24 px.**
- [ ] **Una sola capa `SVG`**: un único vector en relleno (trazo convertido), sin trazos, marcos ni grupos dentro.
- [ ] **El dibujo es igual que el de Tabler Icons:** mismos paths, con el grosor de 2 px y los extremos redondeados.
- [ ] **Ningún icono deformado:** el vector conserva el tamaño y la posición que tiene en el lienzo de 24 px, y sus restricciones son Escalar.
- [ ] **Enlace:** el color del relleno, al token `color/icon/neutral`.
- [ ] **Descripción:** «Icono outline de Tabler Icons · Icon… · trazo 2px», con el nombre completo y el trazo.
- [ ] **Ningún duplicado:** un solo componente por nombre en la página.
- [ ] **Solo los iconos que usan los componentes**, todos outline. Si sobra alguno de antes, está dicho en la respuesta.
- [ ] **Cuadrícula:** los iconos directamente en la página, con 24 px entre uno y otro.
