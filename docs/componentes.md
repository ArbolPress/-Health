# Estado de los componentes

Tabla de estado de los componentes de DSHealth. Una fila por componente de `src/components/`.

Este archivo es la fuente: Storybook lo muestra en la página **Status**, pero no guarda una copia. Para cambiar la tabla, edita solo este archivo.

| Componente | Storybook | Solo tokens | Teclado | Nombre | Accesibilidad | Contrato | Lógica | Figma |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Badge | ✅ | ✅ | ✅ | ✅ | ✅ | [✅](https://github.com/ArbolPress/-Health/blob/main/contracts/badge.json) | [✅](https://github.com/ArbolPress/-Health/blob/main/src/components/Badge.test.tsx) | — |
| Button | ✅ | ✅ | ✅ | ✅ | ✅ | [✅](https://github.com/ArbolPress/-Health/blob/main/contracts/button.json) | [✅](https://github.com/ArbolPress/-Health/blob/main/src/components/Button.test.tsx) | [✅](https://www.figma.com/design/m8iv1zWCRzypu3imVnRE8r/DSHealth?node-id=30-27) |
| Card | ✅ | ✅ | ✅ | ✅ | ✅ | [✅](https://github.com/ArbolPress/-Health/blob/main/contracts/card.json) | [✅](https://github.com/ArbolPress/-Health/blob/main/src/components/Card.test.tsx) | — |
| Dialog | ✅ | ✅ | ✅ | ✅ | ✅ | [✅](https://github.com/ArbolPress/-Health/blob/main/contracts/dialog.json) | [✅](https://github.com/ArbolPress/-Health/blob/main/src/components/Dialog.test.tsx) | — |
| Input | ✅ | ✅ | ✅ | ✅ | ✅ | [✅](https://github.com/ArbolPress/-Health/blob/main/contracts/input.json) | [✅](https://github.com/ArbolPress/-Health/blob/main/src/components/Input.test.tsx) | — |
| Textarea | ✅ | ✅ | ✅ | ✅ | ✅ | [✅](https://github.com/ArbolPress/-Health/blob/main/contracts/textarea.json) | [✅](https://github.com/ArbolPress/-Health/blob/main/src/components/Textarea.test.tsx) | — |
| Toast | ✅ | ✅ | ✅ | ✅ | ✅ | [✅](https://github.com/ArbolPress/-Health/blob/main/contracts/toast.json) | [✅](https://github.com/ArbolPress/-Health/blob/main/src/components/Toast.test.tsx) | — |

**Qué significa cada columna:**
- **Storybook:** el componente tiene historias con todas sus variantes y estados.
- **Solo tokens:** todas sus clases de color, espaciado, borde, radio, sombra y texto son clases de sus tokens de componente (por ejemplo, `bg-button-background-brand`). No usa la paleta ni las escalas de Tailwind (`bg-blue-600`, `text-sm`, `p-4`…). La lista de clases está en [`docs/tokens.md`](tokens.md).
- **Nombre:** el componente cumple la regla 3 de [`docs/accesibilidad.md`](accesibilidad.md): cada parte interactiva tiene un nombre que lee el lector de pantalla, y el panel **Accessibility** de Storybook no marca ningún fallo en sus historias. Button e Input, además, avisan en la consola si se quedan sin nombre. Card y Badge no son interactivos: sus botones, si los llevan, son Button.
- **Accesibilidad:** el componente pasa las cuatro reglas de [`docs/accesibilidad.md`](accesibilidad.md):
  1. **Contraste:** sus colores salen de tokens que pasan `npm run contrast`.
  2. **Teclado:** pasa su prueba «Teclado» de Storybook.
  3. **Nombre accesible:** el panel **Accessibility** no marca fallos y, si es interactivo, avisa en la consola si se queda sin nombre.
  4. **Lectura con lector de pantalla:** sus encabezados se pueden poner en orden, sus iconos con significado tienen texto, los decorativos están ocultos, y el panel **Accessibility** (que revisa también el orden de los encabezados) no marca fallos en sus historias.
- **Contrato:** el componente tiene su contrato en `contracts/`, que cumple [`contracts/contract.schema.json`](../contracts/contract.schema.json) y cuyos tokens existen todos en `tokens/tokens.json`. Se comprueba con `npm run contracts`. El contrato dice qué es, cuándo usarlo y cuándo no, sus props, estados, partes, tokens, accesibilidad, qué se puede cambiar y sus reglas de uso (`guidelines` y `content`).
- **Lógica:** el componente tiene su test de lógica junto a él, con su mismo nombre (`Button.test.tsx`…), y pasa con `npm test`. El test comprueba lo que hace cada prop y cada estado de su contrato (por ejemplo, que `isLoading` ignora los clics o que `invalid` une el mensaje de error al campo). No repite las pruebas de teclado y de accesibilidad de Storybook.
- **Figma:** el componente está en el archivo de Figma de DSHealth, en su propia página, con sus propiedades tal como dice [`docs/figma-map.md`](figma-map.md) y el aspecto de su historia principal de Storybook. Lo pasa la skill `components-to-figma`, que apunta su clave en `figma/components.json`. «—» es que todavía no está.
- **Teclado:** el componente cumple la regla 2 de [`docs/accesibilidad.md`](accesibilidad.md) y tiene una historia «Teclado» con una prueba automática. La prueba lo recorre con Tab y comprueba que el foco llega a cada parte, en orden, y que se ve con el anillo doble: de color por dentro y blanco por fuera.

**Sin token, pero permitido:** el alto de los componentes y el tamaño de sus cuadros (`h-10`, `size-10`). Según el principio 2 del ADR-001, son clases de maquetación.

**Tamaño de los iconos:** sale de los tokens `icon-size` (por ejemplo, `size-button-icon-size`). Ya no va escrito como número.
