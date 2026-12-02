# AGENTS.md

Manual de trabajo para este repositorio. Léelo antes de cada tarea.

## Qué es

Este repositorio es **DSHealth**, mi design system para **Health**, una app de salud.

En Health, cada persona entra en su portal y ve sus recetas y medicación, sus análisis y chequeos del año y sus citas. También puede grabar sus consultas y tomar notas, hablar con un agente de IA sobre cómo se siente y ponerse objetivos de revisiones anuales, todo con un panel de datos y métricas.

DSHealth reúne las piezas con las que se construye la interfaz de Health: fundamentos visuales (colores, tipografía, espaciados), componentes base y componentes propios de salud. Más contexto en el [README](README.md).

## Tecnología

- **React con TypeScript** y **Vite**, con **Tailwind** para los estilos y **Tabler Icons** para los iconos.
- **Storybook** para documentar los componentes y probar su teclado y su accesibilidad, y **Vitest con Testing Library** para los tests de lógica.
- **Ninguna librería de componentes:** los componentes los creamos desde cero. No añadas MUI, Chakra, shadcn/ui, Radix, Headless UI o similares.

## Cómo trabajamos

- **En español y sin jerga:** conversaciones, commits y PR; di qué has cambiado y por qué con palabras sencillas.
- **Siempre en una rama con PR:** nunca se trabaja directamente en `main`. **Si cambias `package.json`, actualiza `package-lock.json` en la misma PR.**
- **Importa los componentes siempre desde `@/components`**, nunca con rutas como `./Button`. Cada componente nuevo se exporta, con su tipo de props, en `src/components/index.ts`.

## Antes de escribir código

- **Usa las skills que existan** en `.claude/skills/` para lo que cubren, como `tokens-to-figma` para pasar los tokens a Figma.
- **Lee el contrato** del componente que vas a usar o cambiar, en `contracts/`, y **usa el [mapa de props](docs/prop-map.md)** para cada prop y cada valor.
- **Repasa el checklist de [`docs/accesibilidad.md`](docs/accesibilidad.md)** de lo que vas a tocar.
- **Antes de crear un componente nuevo, busca uno parecido** en [`docs/componentes.md`](docs/componentes.md). Si hace **la misma función**, añade una variante o una prop al que existe; si hace **otra función**, aunque se parezca, crea uno nuevo: un acordeón no es un desplegable.

## Antes de terminar

Todo lo nuevo (componente, pantalla o prototipo) cumple esto antes de darlo por terminado:

- Usa **solo componentes de DSHealth**, **solo tokens** y **solo nombres del mapa de props**. Si falta un componente, se crea primero.
- Cumple las **4 reglas de [`docs/accesibilidad.md`](docs/accesibilidad.md)**.
- Pasan `npm run tokens -- --check`, `npm run build` y `npm test`.

## Reglas críticas

1. **Sin valores escritos a mano:** ni hex, ni valores entre corchetes, ni colores o escalas de Tailwind, ni tamaños de icono con número. Solo clases de tokens ([`docs/tokens.md`](docs/tokens.md)). *Se comprueba* buscándolos en `src/components/` y `src/screens/` (salvo `antes.tsx`, la foto de antes de las reglas).
2. **Solo nombres del mapa de props:** cada prop y cada valor están en [`docs/prop-map.md`](docs/prop-map.md) o son atributos de HTML, y ninguno está prohibido. *Se comprueba* comparando las props con el mapa.
3. **Cada componente con su contrato** en `contracts/`, que cumple `contracts/contract.schema.json` y lista todos sus tokens. *Se comprueba* con `npm run contracts`.
4. **Cada componente accesible según [`docs/accesibilidad.md`](docs/accesibilidad.md).** *Se comprueba* con su historia «Teclado» y el panel Accessibility de Storybook, sin fallos, y con `npm run contrast -- --check`.
5. **Tokens y Figma sin diferencias:** Figma es un reflejo de `tokens/tokens.json` ([ADR-003](docs/adr/003-fuente-de-verdad.md)). Cada PR que cambia los tokens sincroniza Figma con la skill `tokens-to-figma` y actualiza `figma/variables.json`; si no coinciden, se actualiza Figma, nunca los tokens. *Se comprueba* con la fecha `syncedAt` de `figma/variables.json`, que es posterior al último cambio de `tokens/tokens.json`.

## Reglas de uso

Las de cada componente están en `guidelines` y `content` de su contrato, y las de los tokens, en la sección «Reglas de uso» de [`tokens/README.md`](tokens/README.md).

## Permisos

- **Claude decide** y lo hace solo: crear ramas y PR; escribir código, historias y tests que cumplen estas reglas; usar los tokens y los componentes que ya existen.
- **Una persona decide**, y Claude lo propone y espera a que se apruebe: un token nuevo, un cambio de contrato y fusionar a `main`.

## Dónde está cada cosa

- `src/components/`: los componentes, con sus historias (`*.stories.tsx`) y sus tests (`*.test.tsx`).
- `src/screens/`: las pantallas. Cada archivo es una dirección de la app (`#/antes`).
- `src/stories/`: las páginas de fundamentos y de estado de Storybook, y las ayudas de las pruebas de teclado.
- `src/styles/`: el CSS que genera `npm run tokens`. No se edita a mano.
- `tokens/tokens.json`: los tokens. Cómo se construyen y cómo se usan, en `tokens/README.md`.
- `tokens/contrast-pairs.json`: qué colores van sobre qué fondos, para `npm run contrast`.
- `contracts/`: un contrato por componente y su esquema, `contract.schema.json`.
- `docs/componentes.md`: qué componentes hay y qué cumple cada uno.
- `docs/prop-map.md`: los nombres de las props y de sus valores.
- `docs/accesibilidad.md`: las 4 reglas de accesibilidad, con sus checklists.
- `docs/tokens.md`, `docs/contraste.md` y `docs/figma-map.md`: la clase de cada token, el contraste de cada pareja y la propiedad de Figma de cada prop. Se generan; no se editan a mano.
- `docs/audit.md`: la auditoría del sistema antes de las reglas.
- `docs/adr/`: las decisiones (ver «Decisiones»).
- `scripts/`: los programas de `npm run tokens`, `npm run contrast`, `npm run contracts` y `npm run figma-map`.
- `figma/`: `variables.json`, qué variable y qué estilo de Figma corresponde a cada token y cuándo se sincronizó (lo escribe `tokens-to-figma`), `reglas.json`, cómo se convierte cada prop en una propiedad de Figma, y `components.json`, qué componentes están ya en Figma y con qué propiedades (lo escribe `components-to-figma`).
- `.claude/skills/`: las skills: `tokens-to-figma` (los tokens), `icons-to-figma` (los iconos que usan los componentes) y `components-to-figma` (cada componente), que pasan el código a Figma.
- `.github/workflows/storybook.yml`: publica Storybook en GitHub Pages al fusionar a `main`.

## Comandos

| Comando | Para qué |
| --- | --- |
| `npm run dev` | Abrir la app en http://localhost:3000 |
| `npm run storybook` | Abrir Storybook en http://localhost:6006 |
| `npm test` | Ejecutar los tests de lógica |
| `npm run lint` | Revisar el código |
| `npm run build` | Comprobar los tipos y compilar la app |
| `npm run build-storybook` | Compilar Storybook |
| `npm run tokens` | Generar el CSS y `docs/tokens.md` desde `tokens/tokens.json`; con `-- --check`, solo comprueba que están al día |
| `npm run contrast` | Medir el contraste de los colores; con `-- --check`, solo comprueba |
| `npm run contracts` | Comprobar que cada contrato cumple su esquema y lista sus tokens |
| `npm run figma-map` | Generar `docs/figma-map.md` desde `contracts/` y `figma/reglas.json`; con `-- --check`, solo comprueba |

## Errores típicos

Sacados de [`docs/audit.md`](docs/audit.md):
1. **Inventar valores en una pantalla**, como `size-14`, `text-lg`, `rounded-2xl` o un icono de 28 px (5.1).
2. **Copiar los estilos de un componente en vez de usarlo**, como una caja con el borde de una Card (5.2).
3. **Construir a mano lo que debería ser un componente**, como un estado vacío o una burbuja de mensaje: se crea el componente primero (5.2).
4. **Usar un componente para otra cosa**, como un Badge para decir «Escribiendo…» (5.2).
5. **Elegir un significado por su color**, como `success` para «Disponible» (5.3).
6. **Usar el color de la marca en algo que no se pulsa**, como una burbuja de mensaje (5.2).
7. **Olvidar `type="submit"`** en el botón que envía un formulario: Button es `type="button"` por defecto (4).
8. **Cambiar el aspecto de Input con `className`**: va al contenedor y solo sirve para maquetar (4).

## Mantenimiento

- **Cuando crees o cambies algo, actualiza en la misma PR su propio archivo**: el contrato, los tokens, `docs/componentes.md`, la skill o el ADR.
- **En AGENTS.md solo se añade** una línea en «Dónde está cada cosa», si hay un archivo nuevo, y una fila en «Decisiones», si hay un ADR nuevo. **Nunca se copia aquí lo que ya está en otro archivo.**

## Decisiones

Las decisiones del design system viven en `docs/adr/`, una por archivo. Cada una es un ADR (*Architecture Decision Record*, registro de decisión).

- **Léelas antes de proponer cualquier cambio** que afecte al alcance de DSHealth o a sus principios, y **nunca las contradigas sin escribir un ADR nuevo**: primero el ADR que la sustituye, explicando por qué, y después el cambio. **Cada ADR nuevo se apunta en la tabla de abajo en la misma PR** en la que se crea.

| ADR | Qué decide |
| --- | --- |
| [ADR-001 · Alcance y principios](docs/adr/001-alcance.md) | Qué entra y qué queda fuera de DSHealth, los cinco principios que debe cumplir todo cambio y la lista de comprobación de cada PR. Su principio 4 está sustituido por el ADR-002, y su principio 5, por las reglas de [`docs/accesibilidad.md`](docs/accesibilidad.md). |
| [ADR-002 · Nombres de props y variantes](docs/adr/002-api.md) | Los nombres de las props y de sus valores son los del [mapa de props](docs/prop-map.md): siempre el que un agente usaría por defecto, sin renombrar los atributos de HTML. También dice quién decide un nombre nuevo. Sustituye al principio 4 del ADR-001. |
| [ADR-003 · Fuente de verdad](docs/adr/003-fuente-de-verdad.md) | Los tokens (`tokens/tokens.json`) y los contratos (`contracts/`) mandan; Figma y Storybook son reflejos. Si no coinciden, se actualiza Figma, no los tokens. |
