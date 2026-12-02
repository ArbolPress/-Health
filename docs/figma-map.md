# Del código a Figma

> Archivo generado por `scripts/figma-map.mjs` a partir de `contracts/` y `figma/reglas.json`. No lo edites a mano: ejecuta `npm run figma-map`.

Qué propiedad de Figma le toca a cada prop de cada componente. Lo que acaba en Figma (nombres de las propiedades, tipos, valores y nombres de las capas) va en inglés, igual que en el código. Las propiedades van en el mismo orden que las props del contrato.

## Las reglas

Para cada prop se prueban en este orden y gana la primera que encaja. Lo que no encaja en ninguna, o encaja mal, va como excepción en el contrato del componente, y la aprueba una persona.

| Regla | A qué props se aplica | Propiedades en Figma |
| --- | --- | --- |
| `visual-boolean` | true/false que cambia cómo se ve el componente: su color, su tamaño o su ancho. | `{name}` VARIANT (false, true) |
| `part-boolean` | true/false que solo enseña u oculta una parte del componente. | `{name}` BOOLEAN |
| `code-only` | Eventos (on…), atributos de HTML, id, ref, className y datos (aria-*, data-*). | Ninguna |
| `icon` | Icono obligatorio, con los nombres de docs/prop-map.md (iconStart, iconEnd). | `{name}` INSTANCE_SWAP |
| `icon-optional` | Icono opcional, con los nombres de docs/prop-map.md (iconStart, iconEnd). | `{name}` INSTANCE_SWAP + `{name}.` BOOLEAN |
| `fixed-values` | Prop con valores fijos, como variant o size. | `{name}` VARIANT (sus valores) |
| `list` | Lista de elementos, como options. | `{name}` VARIANT (2, 3, 4, 5, 6, 7) |
| `slot` | Hueco para otro contenido, como actions, footer o el children de una tarjeta (cuando el componente no tiene una parte label). | `{name}` BOOLEAN |
| `text` | Texto obligatorio. | `{name}` TEXT |
| `text-optional` | Texto opcional. | `{name}.` BOOLEAN + `{name}` TEXT |
| `state` | Estados que pone el navegador (hover, focus, pressed). Solo en los componentes con estados intrínsecos en su contrato (states.intrinsic). | `state` VARIANT (default, hover, focus, pressed) |

## Badge

| Prop | Propiedad en Figma | Tipo | Valores | Regla | Por qué |
| --- | --- | --- | --- | --- | --- |
| `children` | `children` | TEXT | — | `text` | Es un texto que siempre se ve: en Figma, una propiedad de texto con el nombre de la prop. |
| `variant` | `variant` | VARIANT | `neutral`, `info`, `success`, `warning`, `error` | `fixed-values` | Tiene una lista cerrada de valores: en Figma es una variante con el mismo nombre y los mismos valores. |
| `size` | `size` | VARIANT | `sm`, `md` | `fixed-values` | Tiene una lista cerrada de valores: en Figma es una variante con el mismo nombre y los mismos valores. |
| `iconStart` | `iconStart` | INSTANCE_SWAP | — | `icon-optional` | Es un icono que se puede quitar: en Figma, un intercambio de instancia para elegirlo y una booleana con el mismo nombre y un punto al final para enseñarlo u ocultarlo (docs/prop-map.md). |
|  | `iconStart.` | BOOLEAN | — |  |  |
| `dot` | `dot` | BOOLEAN | — | `part-boolean` | Solo enseña u oculta una parte (el punto, el asterisco…), así que en Figma es una propiedad booleana con el mismo nombre. |
| `className` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `ref` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |

**Capas** (las partes de su contrato, en camelCase): `container`, `iconStart`, `dot`, `label`.

## Button

| Prop | Propiedad en Figma | Tipo | Valores | Regla | Por qué |
| --- | --- | --- | --- | --- | --- |
| `variant` | `variant` | VARIANT | `primary`, `secondary`, `ghost`, `error` | `fixed-values` | Tiene una lista cerrada de valores: en Figma es una variante con el mismo nombre y los mismos valores. |
| `size` | `size` | VARIANT | `sm`, `md`, `lg` | `fixed-values` | Tiene una lista cerrada de valores: en Figma es una variante con el mismo nombre y los mismos valores. |
| `children` | `children.` | BOOLEAN | — | `text-optional` | Es un texto que puede no estar: en Figma, una booleana con el nombre y un punto al final para enseñarlo u ocultarlo, y una propiedad de texto con el nombre. |
|  | `children` | TEXT | — |  |  |
| `iconStart` | `iconStart` | INSTANCE_SWAP | — | `icon-optional` | Es un icono que se puede quitar: en Figma, un intercambio de instancia para elegirlo y una booleana con el mismo nombre y un punto al final para enseñarlo u ocultarlo (docs/prop-map.md). |
|  | `iconStart.` | BOOLEAN | — |  |  |
| `iconEnd` | `iconEnd` | INSTANCE_SWAP | — | `icon-optional` | Es un icono que se puede quitar: en Figma, un intercambio de instancia para elegirlo y una booleana con el mismo nombre y un punto al final para enseñarlo u ocultarlo (docs/prop-map.md). |
|  | `iconEnd.` | BOOLEAN | — |  |  |
| `aria-label` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `isLoading` | `isLoading` | VARIANT | `false`, `true` | `visual-boolean` | Cambia cómo se ve todo el componente, no solo enseña u oculta una parte, así que en Figma es una variante con los valores false y true. |
| `fullWidth` | `fullWidth` | VARIANT | `false`, `true` | `visual-boolean` | Cambia cómo se ve todo el componente, no solo enseña u oculta una parte, así que en Figma es una variante con los valores false y true. |
| `disabled` | `disabled` | VARIANT | `false`, `true` | `visual-boolean` | Cambia cómo se ve todo el componente, no solo enseña u oculta una parte, así que en Figma es una variante con los valores false y true. |
| `type` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `onClick` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `title` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `className` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `ref` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `state` (solo en Figma) | `state` | VARIANT | `default`, `hover`, `focus`, `pressed` | `state` | En el código, estos estados los pone el navegador y no son props. En Figma hay que dibujarlos, así que es la única propiedad que existe solo en Figma. |

**Capas** (las partes de su contrato, en camelCase): `container`, `iconStart`, `label`, `iconEnd`, `spinner`, `loadingText`.

## Card

| Prop | Propiedad en Figma | Tipo | Valores | Regla | Por qué |
| --- | --- | --- | --- | --- | --- |
| `heading` | `heading.` | BOOLEAN | — | `text-optional` | Es un texto que puede no estar: en Figma, una booleana con el nombre y un punto al final para enseñarlo u ocultarlo, y una propiedad de texto con el nombre. |
|  | `heading` | TEXT | — |  |  |
| `headingLevel` | — | — | — | **excepción** | Solo cambia el nivel del encabezado para el lector de pantalla, no cómo se ve. Como variante, multiplicaría por cinco las variantes de Card sin cambiar nada del dibujo. |
| `description` | `description.` | BOOLEAN | — | `text-optional` | Es un texto que puede no estar: en Figma, una booleana con el nombre y un punto al final para enseñarlo u ocultarlo, y una propiedad de texto con el nombre. |
|  | `description` | TEXT | — |  |  |
| `iconStart` | `iconStart` | INSTANCE_SWAP | — | `icon-optional` | Es un icono que se puede quitar: en Figma, un intercambio de instancia para elegirlo y una booleana con el mismo nombre y un punto al final para enseñarlo u ocultarlo (docs/prop-map.md). |
|  | `iconStart.` | BOOLEAN | — |  |  |
| `actions` | `actions` | BOOLEAN | — | `slot` | Es un hueco donde va otro contenido: en Figma, una booleana con el mismo nombre que enseña u oculta el hueco. |
| `footer` | `footer` | BOOLEAN | — | `slot` | Es un hueco donde va otro contenido: en Figma, una booleana con el mismo nombre que enseña u oculta el hueco. |
| `variant` | `variant` | VARIANT | `outlined`, `elevated`, `filled` | `fixed-values` | Tiene una lista cerrada de valores: en Figma es una variante con el mismo nombre y los mismos valores. |
| `size` | `size` | VARIANT | `sm`, `md`, `lg` | `fixed-values` | Tiene una lista cerrada de valores: en Figma es una variante con el mismo nombre y los mismos valores. |
| `children` | `children` | BOOLEAN | — | `slot` | Es un hueco donde va otro contenido: en Figma, una booleana con el mismo nombre que enseña u oculta el hueco. |
| `className` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `title` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `id` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |

**Capas** (las partes de su contrato, en camelCase): `container`, `header`, `iconBox`, `heading`, `description`, `actions`, `content`, `footer`.

## Dialog

| Prop | Propiedad en Figma | Tipo | Valores | Regla | Por qué |
| --- | --- | --- | --- | --- | --- |
| `open` | — | — | — | **excepción** | En Figma el diálogo se dibuja siempre abierto. open solo dice si la pantalla lo muestra o no, y eso no es parte del diseño del diálogo. |
| `onClose` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `heading` | `heading` | TEXT | — | `text` | Es un texto que siempre se ve: en Figma, una propiedad de texto con el nombre de la prop. |
| `description` | `description.` | BOOLEAN | — | `text-optional` | Es un texto que puede no estar: en Figma, una booleana con el nombre y un punto al final para enseñarlo u ocultarlo, y una propiedad de texto con el nombre. |
|  | `description` | TEXT | — |  |  |
| `children` | `children` | BOOLEAN | — | `slot` | Es un hueco donde va otro contenido: en Figma, una booleana con el mismo nombre que enseña u oculta el hueco. |
| `footer` | `footer` | BOOLEAN | — | `slot` | Es un hueco donde va otro contenido: en Figma, una booleana con el mismo nombre que enseña u oculta el hueco. |
| `size` | `size` | VARIANT | `sm`, `md`, `lg` | `fixed-values` | Tiene una lista cerrada de valores: en Figma es una variante con el mismo nombre y los mismos valores. |
| `className` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `id` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `state` (solo en Figma) | — | — | — | **excepción** | Los estados del navegador (hover, focus y pressed) son de los botones de dentro, que ya son Button y tienen su propio state. El diálogo en sí no cambia de aspecto. |

**Capas** (las partes de su contrato, en camelCase): `dialog`, `backdrop`, `panel`, `heading`, `description`, `closeButton`, `body`, `footer`.

## Input

| Prop | Propiedad en Figma | Tipo | Valores | Regla | Por qué |
| --- | --- | --- | --- | --- | --- |
| `label` | `label` | TEXT | — | `text` | Es un texto que siempre se ve: en Figma, una propiedad de texto con el nombre de la prop. |
| `description` | `description.` | BOOLEAN | — | `text-optional` | Es un texto que puede no estar: en Figma, una booleana con el nombre y un punto al final para enseñarlo u ocultarlo, y una propiedad de texto con el nombre. |
|  | `description` | TEXT | — |  |  |
| `invalid` | `invalid` | VARIANT | `false`, `true` | `visual-boolean` | Cambia cómo se ve todo el componente, no solo enseña u oculta una parte, así que en Figma es una variante con los valores false y true. |
| `errorMessage` | `errorMessage.` | BOOLEAN | — | `text-optional` | Es un texto que puede no estar: en Figma, una booleana con el nombre y un punto al final para enseñarlo u ocultarlo, y una propiedad de texto con el nombre. |
|  | `errorMessage` | TEXT | — |  |  |
| `iconStart` | `iconStart` | INSTANCE_SWAP | — | `icon-optional` | Es un icono que se puede quitar: en Figma, un intercambio de instancia para elegirlo y una booleana con el mismo nombre y un punto al final para enseñarlo u ocultarlo (docs/prop-map.md). |
|  | `iconStart.` | BOOLEAN | — |  |  |
| `size` | `size` | VARIANT | `sm`, `md`, `lg` | `fixed-values` | Tiene una lista cerrada de valores: en Figma es una variante con el mismo nombre y los mismos valores. |
| `aria-label` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `aria-labelledby` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `required` | `required` | BOOLEAN | — | `part-boolean` | Solo enseña u oculta una parte (el punto, el asterisco…), así que en Figma es una propiedad booleana con el mismo nombre. |
| `disabled` | `disabled` | VARIANT | `false`, `true` | `visual-boolean` | Cambia cómo se ve todo el componente, no solo enseña u oculta una parte, así que en Figma es una variante con los valores false y true. |
| `type` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `placeholder` | `placeholder.` | BOOLEAN | — | **excepción** | Es el texto que se ve dentro del campo vacío, así que forma parte del diseño. En Figma, como un texto opcional: la booleana placeholder. y el texto placeholder. |
|  | `placeholder` | TEXT | — |  |  |
| `value` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `defaultValue` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `onChange` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `id` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `className` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `ref` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `state` (solo en Figma) | `state` | VARIANT | `default`, `hover`, `focus`, `pressed` | `state` | En el código, estos estados los pone el navegador y no son props. En Figma hay que dibujarlos, así que es la única propiedad que existe solo en Figma. |

**Capas** (las partes de su contrato, en camelCase): `container`, `label`, `requiredMark`, `box`, `iconStart`, `field`, `message`, `errorIcon`.

## Textarea

| Prop | Propiedad en Figma | Tipo | Valores | Regla | Por qué |
| --- | --- | --- | --- | --- | --- |
| `label` | `label` | TEXT | — | `text` | Es un texto que siempre se ve: en Figma, una propiedad de texto con el nombre de la prop. |
| `description` | `description.` | BOOLEAN | — | `text-optional` | Es un texto que puede no estar: en Figma, una booleana con el nombre y un punto al final para enseñarlo u ocultarlo, y una propiedad de texto con el nombre. |
|  | `description` | TEXT | — |  |  |
| `invalid` | `invalid` | VARIANT | `false`, `true` | `visual-boolean` | Cambia cómo se ve todo el componente, no solo enseña u oculta una parte, así que en Figma es una variante con los valores false y true. |
| `errorMessage` | `errorMessage.` | BOOLEAN | — | `text-optional` | Es un texto que puede no estar: en Figma, una booleana con el nombre y un punto al final para enseñarlo u ocultarlo, y una propiedad de texto con el nombre. |
|  | `errorMessage` | TEXT | — |  |  |
| `size` | `size` | VARIANT | `sm`, `md`, `lg` | `fixed-values` | Tiene una lista cerrada de valores: en Figma es una variante con el mismo nombre y los mismos valores. |
| `rows` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `required` | `required` | BOOLEAN | — | `part-boolean` | Solo enseña u oculta una parte (el punto, el asterisco…), así que en Figma es una propiedad booleana con el mismo nombre. |
| `disabled` | `disabled` | VARIANT | `false`, `true` | `visual-boolean` | Cambia cómo se ve todo el componente, no solo enseña u oculta una parte, así que en Figma es una variante con los valores false y true. |
| `placeholder` | `placeholder.` | BOOLEAN | — | **excepción** | Es el texto que se ve dentro del campo vacío, así que forma parte del diseño. En Figma, como un texto opcional: la booleana placeholder. y el texto placeholder. |
|  | `placeholder` | TEXT | — |  |  |
| `value` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `defaultValue` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `maxLength` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `onChange` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `id` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `className` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `ref` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `aria-label` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `aria-labelledby` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `state` (solo en Figma) | `state` | VARIANT | `default`, `hover`, `focus`, `pressed` | `state` | En el código, estos estados los pone el navegador y no son props. En Figma hay que dibujarlos, así que es la única propiedad que existe solo en Figma. |

**Capas** (las partes de su contrato, en camelCase): `container`, `label`, `requiredMark`, `field`, `message`, `errorIcon`.

## Toast

| Prop | Propiedad en Figma | Tipo | Valores | Regla | Por qué |
| --- | --- | --- | --- | --- | --- |
| `variant` | `variant` | VARIANT | `neutral`, `info`, `success`, `warning`, `error` | `fixed-values` | Tiene una lista cerrada de valores: en Figma es una variante con el mismo nombre y los mismos valores. |
| `heading` | `heading` | TEXT | — | `text` | Es un texto que siempre se ve: en Figma, una propiedad de texto con el nombre de la prop. |
| `description` | `description.` | BOOLEAN | — | `text-optional` | Es un texto que puede no estar: en Figma, una booleana con el nombre y un punto al final para enseñarlo u ocultarlo, y una propiedad de texto con el nombre. |
|  | `description` | TEXT | — |  |  |
| `iconStart` | `iconStart` | INSTANCE_SWAP | — | **excepción** | El icono del aviso siempre se ve: si no se pasa iconStart, va el de su variante. No se puede ocultar, así que no lleva booleana. |
| `actions` | `actions` | BOOLEAN | — | `slot` | Es un hueco donde va otro contenido: en Figma, una booleana con el mismo nombre que enseña u oculta el hueco. |
| `onClose` | `onClose` | BOOLEAN | — | **excepción** | Además de ser un evento, decide si se ve el botón de cerrar: sin onClose, el aviso no tiene ese botón. En Figma, una booleana que lo enseña u oculta. |
| `className` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |
| `id` | — | — | — | `code-only` | Solo tiene sentido en el código: no se ve en el diseño, o es un atributo de HTML que el componente pasa tal cual. |

**Capas** (las partes de su contrato, en camelCase): `container`, `icon`, `heading`, `description`, `actions`, `closeButton`.
