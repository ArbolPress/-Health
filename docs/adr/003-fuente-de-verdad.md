# ADR-003 · Fuente de verdad

| | |
| --- | --- |
| **Autoría** | ArbolPress |
| **Fecha** | 2 de diciembre de 2026 |
| **Afecta a** | Los tokens, los contratos, el código de los componentes, Storybook y el archivo de Figma de DSHealth |

## Estado

**Aceptado.**

**Cómo se revisa:** en cada PR que cambia un token o un contrato, con la regla crítica 5 de `AGENTS.md`: después del cambio, Figma se sincroniza con la skill `tokens-to-figma`.

## Contexto

DSHealth ya existe en varios sitios a la vez:

| Dónde | Qué guarda |
| --- | --- |
| `tokens/tokens.json` | Los tokens: colores, tipografía, espaciados, radios, sombras y tamaños de icono |
| `contracts/` | Un contrato por componente: sus props, estados, partes, tokens, accesibilidad y reglas de uso |
| `src/components/` | El código de los componentes |
| Storybook | Las historias de los componentes y las páginas de fundamentos |
| Figma | Las variables, los estilos y la página Fundamentos, que pasa la skill `tokens-to-figma` |

Si dos de estos sitios dicen cosas distintas, hay que saber cuál tiene razón. Sin una regla escrita:
- un cambio hecho a mano en Figma podría acabar copiado en el código, o al revés;
- nadie sabría cuál de los dos vale;
- con el tiempo, el diseño y el código se separarían sin que nadie lo decidiera.

## Decisión

### 1. Los tokens y los contratos mandan

- **`tokens/tokens.json`** es la única fuente de los valores visuales. Lo que genera, `src/styles/` y `docs/tokens.md`, sale de él con `npm run tokens`.
- **`contracts/`** es la única fuente de lo que es cada componente: sus props, estados, partes, tokens, accesibilidad y reglas de uso. El código del componente cumple su contrato, y `npm run contracts` lo comprueba.

### 2. Figma y Storybook son reflejos

- **Storybook** se construye desde el código y desde `tokens/tokens.json`. No guarda nada propio: si algo no cuadra, se corrige el código, las historias o los tokens, nunca Storybook a mano.
- **Figma** es una copia de los tokens, que hace la skill `tokens-to-figma`. `figma/variables.json` dice qué variable y qué estilo de Figma corresponde a cada token, y cuándo se sincronizó por última vez (`syncedAt`).

### 3. Si no coinciden, se actualiza Figma, no los tokens

- **Cuando Figma y `tokens/tokens.json` no coinciden, gana `tokens/tokens.json`.** Se vuelve a ejecutar `tokens-to-figma`, que deja Figma igual que el código.
- **Un cambio de diseño hecho en Figma no se copia al código tal cual.** Se propone como un cambio de `tokens/tokens.json` en una PR, y un token nuevo lo decide una persona (ver «Permisos» en `AGENTS.md`). Cuando se fusiona, se sincroniza Figma.
- **Lo mismo con los contratos:**
  - si el código no cumple su contrato, se corrige el código;
  - si lo que tiene que cambiar es el contrato, se cambia primero el contrato, y lo decide una persona;
  - después se cambian el código y Storybook.

### 4. Sin diferencias entre tokens y Figma

**Cada PR que cambia `tokens/tokens.json` sincroniza Figma** con `tokens-to-figma`, y actualiza `figma/variables.json` en la misma PR. Así, `syncedAt` siempre es posterior al último cambio de los tokens.

## Consecuencias

### Lo que se gana

- **Una sola respuesta** a «¿cuál vale?»: el código.
- **Figma y Storybook se pueden rehacer en cualquier momento** desde el repositorio, sin perder nada.
- **Ningún cambio de diseño entra sin revisar:** todo pasa por una PR.

### Lo que cuesta

- **Lo que se cambie a mano en Figma se pierde** en la siguiente sincronización. Quien diseña propone sus cambios como PR, no los hace solo en Figma.
- **Cada cambio de tokens pide un paso más:** volver a sincronizar Figma.
- **La comprobación no es automática:** hoy la hacen la skill `tokens-to-figma` y la revisión de cada PR, mirando la fecha `syncedAt` de `figma/variables.json`.

### Lo que queda pendiente

- **Los componentes en Figma:** cuando exista la skill `components-to-figma`, los componentes de Figma serán también un reflejo de `contracts/` y `src/components/`.
- **Una comprobación automática** que compare `tokens/tokens.json` con `figma/variables.json` en cada PR.
