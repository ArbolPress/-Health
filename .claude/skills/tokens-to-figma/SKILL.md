---
name: tokens-to-figma
description: Pasa todos los tokens de DSHealth (tokens/tokens.json) a un archivo de Figma como variables, estilos de texto, estilos de sombra y una página Fundamentos, con el conector de Figma que esté conectado (el MCP de Figma o figma-cli). Úsala cuando haya que llevar los tokens a Figma por primera vez o volver a sincronizarlos después de cambiar tokens/tokens.json.
---

# Tokens a Figma

## Alcance

- **Esta skill pasa los tokens a Figma:** variables, estilos de texto, estilos de sombra y la página Fundamentos.
- **No pasa los iconos** (eso es `icons-to-figma`) **ni los componentes** (eso es `components-to-figma`).
- **No cambia ningún token.** Si en Figma algo no cuadra con el código, manda el código ([ADR-003](../../../docs/adr/003-fuente-de-verdad.md)): se corrige `tokens/tokens.json` en su propia PR (un token nuevo lo decide una persona, ver «Permisos» en `AGENTS.md`) y se vuelve a ejecutar esta skill.

## Archivos que lee

- **`tokens/*.json`:** los tokens (`tokens.json`) y las parejas de contraste (`contrast-pairs.json`), que se usan en la página Fundamentos.
- **`tokens/README.md`:** las tres capas, la fórmula de los nombres, `$root` y las reglas de uso, para documentarlas.
- **`src/styles/tokens.css`:** el nombre CSS de cada token, que es su nombre en el código.

## Pasos

### 1. Preparar

1. **Conector:**
   - con el **MCP de Figma**, carga antes su skill `figma-use` (obligatoria para `use_figma`) y llama a `create_session` con el archivo;
   - con **figma-cli**, ejecuta el mismo código de la Plugin API con su orden para ello (ver `figma-cli --help`).
   - Si no hay ninguno conectado, para y dilo.
2. **Archivo:** pide a la persona el enlace del archivo de Figma. Si no hay archivo, propón crear uno y espera a que diga que sí.
3. **Inventario:** lee las colecciones, variables y estilos que ya hay en el archivo. Si ya existen los de una sincronización anterior, actualízalos en su sitio, sin duplicarlos y sin cambiar sus IDs.
4. Las llamadas que cambian el archivo van **de una en una**, nunca en paralelo.

### 2. Colecciones y variables

- **Tres colecciones, una por capa:** `Primitives`, `Semantic` y `Component`, con un solo modo.
- **El nombre de cada variable es su ruta en el código, sin la capa y con `/`**, para que Figma las agrupe en carpetas:
  - `semantic.color.background.brand` → `color/background/brand`, en `Semantic`;
  - `primitive.color.brand.500` → `color/brand/500`, en `Primitives`;
  - `component.button.background.brand` → `button/background/brand`, en `Component`.
- **`$root`:** un token guardado en `$root` se llama como su grupo (`color/background/neutral`). Si Figma no deja usar ese nombre porque coincide con una carpeta, usa `<carpeta>/default` y anótalo en `figma/variables.json`.
- **Los breakpoints (`primitive.breakpoint`) no se pasan.**
- **Las sombras (`elevation`) no son variables:** Figma no tiene variables de sombra. Pasan como estilos de sombra (paso 4).

**Valores:**
- **`Primitives`:** el valor real.
  - Colores: desde su `hex` (con transparencia, si tiene `alpha`).
  - Medidas: en px. Los rem se multiplican por 16: `1.5rem` son `24px`.
  - Pesos: el número (400, 500, 600 o 700).
  - Familias: el nombre de la primera familia como texto (`Inter`).
- **`Semantic`:** siempre un **alias a su variable de `Primitives`**, nunca un valor copiado.
- **`Component`:** siempre un **alias a su variable de `Semantic`**.

**Tipo y dónde se ofrece cada variable** (los alcances, *scopes*): nunca «todos». Cada color solo aparece donde tiene sentido:

| Tokens | Tipo en Figma | Alcance |
| --- | --- | --- |
| Todos los de `Primitives` | El de su valor | Ninguno: no se ofrecen; se usan a través de `Semantic` |
| `color.background.*` | Color | Relleno de marcos y formas |
| `color.text.*` | Color | Relleno de texto |
| `color.icon.*` | Color | **Solo el trazo** (los iconos de Tabler son vectores de trazo) |
| `color.border.*` | Color | Trazo |
| `space.*`, `padding*` y `gap*` | Número | Separación (*gap*) |
| `radius*` | Número | Radio de las esquinas |
| `border-width*` | Número | Grosor del trazo |
| `icon-size*` | Número | Ancho y alto |
| `typography.font-size.*` y `font-size*` | Número, en px | Tamaño de texto |
| `typography.line-height.*` y `line-height*` | Número, en px | Interlineado |
| `typography.font-weight.*` y `font-weight*` | Número (400, 500, 600 o 700) | Peso de texto |

Los de `Component` usan el alcance de su semántico: `button.icon.*` es de icono, así que solo trazo.

**Nombre en el código:** cada variable guarda el nombre que tiene en `src/styles/tokens.css`, en la sintaxis de código de Figma para la web (`WEB`), con `var()`:
- `color/background/brand`, de `Semantic` → `var(--semantic-color-background-brand)`;
- `color/brand/500`, de `Primitives` → `var(--primitive-color-brand-500)`;
- `button/background/brand`, de `Component` → `var(--component-button-background-brand)`.

Así, quien inspecciona en Figma ve el mismo nombre que en el código. Comprueba que cada nombre existe en `tokens.css`; si alguno no existe, para y dilo.

**Descripción:** cada variable lleva el `$description` de su token.

### 3. Estilos de texto

- **Un estilo por cada clase de texto de `docs/tokens.md`** (`text-label`, `text-button-lg`…), en carpetas:
  - `Semantic/label`, para los semánticos;
  - `Component/button/lg`, para los de componente.
- **Cada estilo enlaza sus cuatro propiedades a variables**, cada una con el tipo que Figma necesita:
  - **`font-family`:** como texto, con el nombre de la familia (`Inter`), enlazada a la variable de la familia de `Primitives`;
  - **`font-weight`:** como número (400, 500, 600 o 700);
  - **`font-size` y `line-height`:** en píxeles, porque Figma solo las enlaza en píxeles. Se convierten los rem del código: 1rem son 16px, así que `0.875rem` son `14px` y `1.5rem` son `24px`.
- **Si a un estilo de componente le falta una pieza**, usa la de su caso normal, como hace `npm run tokens`: por ejemplo, `button/lg` usa el peso de `button`.
- **Antes de crear los estilos, carga la fuente** en los cuatro pesos (Regular, Medium, Semi Bold y Bold). Si Figma no la tiene, para y dilo.

### 4. Estilos de sombra

- **Un estilo de sombra por cada `semantic.elevation`:** `elevation/sm`, `elevation/md` y `elevation/lg`.
- **Cada valor del estilo**, en px (desplazamiento, desenfoque, extensión y color), **se enlaza a su variable de `Primitives`** (`primitive.shadow.*`).
- **Los `elevation` de `Component`** (`card.elevation`, `dialog.elevation`, `toast.elevation`) no tienen estilo propio: usan el estilo semántico al que apuntan, y se anotan así en `figma/variables.json`.

### 5. Página Fundamentos

Una página **Fundamentos** con los tokens documentados de forma visual. Cada muestra usa su variable o su estilo, nunca un valor copiado, para que cambie si cambia el token:

- **Color:**
  - una muestra por variable, agrupada por capa y por carpeta;
  - con su nombre de Figma, su nombre CSS y el valor final;
  - en `Semantic`, el texto y el icono sobre el fondo para el que están pensados, con el contraste que dice `docs/contraste.md`.
- **Tipografía:** un texto de ejemplo con cada estilo de texto.
- **Espaciado, radios, grosores de borde y tamaños de icono:** una barra, un cuadrado, una línea o un icono de cada tamaño.
- **Sombras:** una tarjeta con cada estilo de sombra.
- **Encabezado:**
  - de dónde salen los tokens (`tokens/tokens.json`);
  - la fecha de la sincronización;
  - las tres capas, en dos o tres frases sacadas de `tokens/README.md`.

Antes de terminar, revisa la página a tamaño normal: que no haya textos cortados, cajas vacías ni muestras sin variable.

### 6. Guardar el resultado

Escribe `figma/variables.json`: un mapa del código a Figma, para la próxima sincronización y para las skills `icons-to-figma` y `components-to-figma`.

```json
{
  "syncedAt": "2026-12-01T10:30:00Z",
  "fileKey": "…",
  "collections": { "Primitives": "VariableCollectionId:…", "Semantic": "…", "Component": "…" },
  "variables": {
    "semantic.color.background.brand": {
      "collection": "Semantic",
      "name": "color/background/brand",
      "id": "VariableID:…",
      "codeSyntax": "var(--semantic-color-background-brand)"
    }
  },
  "textStyles": { "text-label": { "name": "Semantic/label", "id": "S:…" } },
  "effectStyles": { "semantic.elevation.sm": { "name": "elevation/sm", "id": "S:…" } },
  "pages": { "Fundamentos": "…" }
}
```

- **`syncedAt`:** la fecha y la hora de la sincronización, en formato ISO 8601.
- **Los IDs:** los que ha devuelto Figma, nunca inventados.

`figma/variables.json` entra en una rama con su PR, como cualquier cambio (ver `AGENTS.md`).

## Resultado

- **En Figma:**
  - las colecciones `Primitives`, `Semantic` y `Component`, con sus variables;
  - los estilos de texto y de sombra;
  - la página Fundamentos.
- **En el repo:** `figma/variables.json`, con la fecha en `syncedAt`, en una PR.

## Checklist

Antes de terminar, comprueba en Figma y en `figma/variables.json`:

- [ ] **Cuántas hay:**
  - cada colección tiene una variable por token de su capa en `tokens/tokens.json`;
  - no hay ningún breakpoint;
  - las sombras (`elevation`) son estilos, no variables.
- [ ] **Nombres:** iguales que en el código, con `/` y sin la capa; los `$root` que no se pudieron usar tal cual están anotados.
- [ ] **Alias:**
  - ninguna variable de `Semantic` tiene un valor copiado: todas son alias a `Primitives`;
  - ninguna de `Component` tiene un valor copiado: todas son alias a `Semantic`;
  - ningún alias está roto.
- [ ] **Alcances:**
  - ninguna variable tiene «todos»;
  - las de `Primitives` no tienen ninguno;
  - las de `icon` solo tienen el trazo.
- [ ] **Nombre en el código:** cada variable tiene su `var(--…)` para la web, y ese nombre existe en `src/styles/tokens.css`.
- [ ] **Valores:** las medidas que en el código están en rem están en px (×16); los pesos son números, y la familia es texto.
- [ ] **Estilos de texto:** hay uno por cada clase `text-…` de `docs/tokens.md`, y sus cuatro propiedades están enlazadas a variables.
- [ ] **Estilos de sombra:** hay uno por cada `semantic.elevation`, con sus valores enlazados a `primitive.shadow.*`.
- [ ] **Página Fundamentos:** cada muestra usa su variable o su estilo, y se ve entera, sin textos cortados.
- [ ] **`figma/variables.json`:** existe, tiene `syncedAt` con la fecha de hoy, y sus IDs son los que devolvió Figma.
- [ ] **No queda nada a medias:** se han borrado las pruebas o los marcos temporales, solo por los IDs que se crearon en esta sincronización.
- [ ] **Si `figma/` es una carpeta nueva**, tiene su línea en «Dónde está cada cosa» de `AGENTS.md`.
