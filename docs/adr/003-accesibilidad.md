# ADR-003 · Accesibilidad

| | |
| --- | --- |
| **Autoría** | ArbolPress |
| **Fecha** | 29 de noviembre de 2026 |
| **Afecta a** | Todos los componentes y pantallas de DSHealth |
| **Sustituye a** | El principio 5 del [ADR-001 · Alcance y principios](001-alcance.md) |

> **Sobre el número:** el ADR-002 está reservado para «Fundamentos», que el ADR-001 cita varias veces y que todavía no se ha escrito. Por eso este es el ADR-003.

## Estado

**Aceptado.**

**Cómo se revisa:** a mano en cada PR, con los cuatro checklists de [`docs/accesibilidad.md`](../accesibilidad.md).

## Contexto

El principio 5 del ADR-001 pedía comprobar en cada PR cinco cosas de WCAG 2.2 AA: contraste, teclado, nombres, zonas pulsables de al menos 24 × 24 px y que el color no fuera la única señal.

Al escribir la guía de accesibilidad de DSHealth se ha decidido otra cosa:
- **Cuatro reglas bien explicadas**, cada una con ejemplos y un checklist:
  - contraste;
  - navegación por teclado;
  - nombre accesible;
  - lectura con lector de pantalla.
- **Una tabla explícita de lo que no se cubre**, en lugar de dar por cubierto lo que no se comprueba.

Eso cambia el principio 5 en tres puntos:
1. **El tamaño de las zonas pulsables y «no depender solo del color» dejan de comprobarse en cada PR.** Pasan a la tabla de lo no cubierto.
2. **Entra una regla nueva: la lectura con lector de pantalla.** Pide encabezados en orden y textos alternativos.
3. **El foco del teclado se concreta en un anillo doble:** uno de color por dentro y otro blanco por fuera.
   - Un anillo de un solo color no basta. El de hoy (`color.border.focus`, `brand.600`) tiene 3,85:1 sobre el fondo base, pero solo 1,46:1 sobre el fondo de un botón de la marca (`brand.700`).
   - El blanco por fuera tiene 5,86:1 sobre ese mismo botón.

Según `AGENTS.md`, una decisión no se contradice sin escribir un ADR nuevo. Este es ese ADR.

## Decisión

1. **DSHealth cubre cuatro reglas de accesibilidad**, explicadas con ejemplos y checklists en [`docs/accesibilidad.md`](../accesibilidad.md):

   | Regla | Qué exige |
   | --- | --- |
   | 1. Contraste | Texto, al menos 4,5:1. Iconos con significado, bordes de los campos y anillo de foco, al menos 3:1. |
   | 2. Navegación por teclado | Todo lo que se usa con el ratón se usa con Tab, Enter, Espacio o Esc, en un orden lógico. El foco se ve siempre, con un anillo doble: de color por dentro y blanco por fuera. |
   | 3. Nombre accesible | Cada componente interactivo tiene un nombre que lee el lector de pantalla: su texto, su `label` o un `aria-label`. |
   | 4. Lectura con lector de pantalla | Encabezados en orden (`h1`, `h2`, `h3`). Cada icono o imagen con significado tiene texto alternativo, y los decorativos se ocultan. |

2. **Esto sustituye al principio 5 del ADR-001.** En su lista de comprobación de cada PR, el punto 5 pasa a ser: «Accesibilidad: se cumplen los cuatro checklists de `docs/accesibilidad.md` en lo que cambia la PR».

3. **Lo que no se cubre queda escrito** en la tabla final de `docs/accesibilidad.md`. Esa tabla incluye la zona táctil mínima y no depender solo del color. Para empezar a cubrir cualquiera de esos criterios hará falta un ADR nuevo.

4. **`docs/accesibilidad.md` es la fuente.** Las reglas no se copian en otros sitios: se enlazan.

## Consecuencias

### Lo que se gana

- **Reglas que cualquiera entiende y puede revisar**, con ejemplos de lo correcto y lo incorrecto.
- **Un foco visible sobre cualquier fondo**, también sobre los botones de color y las zonas oscuras.
- **Una pantalla que se puede recorrer escuchándola**, gracias al orden de los encabezados y a los textos alternativos.
- **Honestidad sobre el alcance:** queda claro que DSHealth no cumple todavía WCAG 2.2 AA completa, y qué le falta.

### Lo que cuesta

- **Los componentes no cumplen todavía la regla 2.** `Button` e `Input` tienen un anillo de foco de un solo color. Para el anillo doble hace falta:
  - un **primitivo blanco** (`primitive.color.white`), que no existe;
  - un **token para el anillo exterior**;
  - y cambiar los dos componentes.
- **El título de `Card` es siempre un `h3`**, así que en algunas pantallas rompe el orden de los encabezados (regla 4). Habrá que poder elegir su nivel.
- **La zona táctil mínima y el color como única señal ya no se comprueban.** Los componentes actuales cumplen las dos cosas: los botones miden al menos 32 px de alto, y los errores llevan texto e icono. Pero un cambio futuro podría romperlas sin que nadie lo note.
- **La revisión sigue siendo manual**, ahora con cuatro checklists.

### Lo que queda pendiente

- **Añadir `primitive.color.white` y el anillo de foco doble** en `Button` e `Input`.
- **Permitir elegir el nivel del encabezado de `Card`.**
- **Dar un `h1` a cada pantalla**, empezando por `src/screens/antes.tsx`, que no tiene ninguno. La rama `antes` no se toca.
- **Decidir, en futuros ADR, qué criterios de la tabla de lo no cubierto se incorporan.**
