# Mapa de props

Los nombres de las props y de sus valores en DSHealth: cuál se usa y cuáles no. Se elige siempre **el nombre que un agente usaría por defecto**, el más habitual en React y en las librerías de componentes. Así, quien escriba código (una persona o un agente) acierta a la primera.

> **Estado: vigente.** Lo decide el [ADR-002 · Nombres de props y variantes](adr/002-api.md), que sustituye a la tabla de nombres del principio 4 del [ADR-001](adr/001-alcance.md). Allí se explica por qué se elige siempre el nombre que un agente usaría por defecto y quién decide un nombre nuevo.

## 1. Vocabulario

| Correcto | Prohibido | Notas |
| --- | --- | --- |
| `variant` | `color`, `type`, `kind`, `appearance`, `intent`, `tone`, `theme` | El estilo del componente. Sus valores están en la sección 2. `type` queda para el atributo de HTML (ver la sección 3). |
| `size` | `padding`, `scale`, `dimension`, `sizing` | El tamaño, con los valores `sm`, `md` y `lg`. Cambia a la vez el alto, el espacio interior y el texto. |
| `isLoading` | `loading`, `busy`, `isBusy`, `pending`, `isPending` | `true` mientras algo termina. El componente muestra que está esperando y, si es interactivo, ignora las acciones sin perder el foco. |
| `disabled` | `isDisabled`, `inactive`, `enabled` | El atributo de HTML, con su significado de siempre: no se puede usar ni alcanzar con el teclado. |
| `invalid` | `isInvalid`, `hasError`, `error` (como `true`/`false`) | `true` si el valor de un campo no es válido. Marca el campo en rojo y añade `aria-invalid`. |
| `errorMessage` | `error` (como texto), `errorText`, `helperText`, `validationMessage` | El texto que explica el error. Se muestra solo si `invalid` es `true`. |
| `onClick` | `onPress`, `onTap`, `handleClick`, `action` | Lo que pasa al pulsar. El evento de React de siempre. |
| `onSubmit` | `onSend`, `onConfirm`, `handleSubmit` | Lo que pasa al enviar un formulario. El evento de React de siempre. |
| `onChange` | `onValueChange`, `onUpdate`, `handleChange` | Lo que pasa al cambiar un valor. El evento de React de siempre. |
| `open` | `isOpen`, `opened`, `visible`, `isVisible`, `show` | `true` si algo que se abre y se cierra, como un diálogo, está abierto. Es el atributo `open` de HTML con su significado de siempre. |
| `onClose` | `onDismiss`, `onHide`, `onRequestClose`, `handleClose` | Lo que pasa cuando la persona pide cerrar algo: con Esc, con el botón de cerrar o pulsando fuera. Quien lo usa decide si se cierra, por ejemplo poniendo `open` a `false`. |
| `description` | `hint`, `helperText` (como ayuda), `helpText`, `supportingText`, `subtitle` | Texto de ayuda o de apoyo: debajo de un campo (Input) o debajo del título de una tarjeta (Card). En un campo, si `invalid` es `true` y hay `errorMessage`, se muestra el error en su lugar. |
| `heading` | `title`, `cardTitle`, `header`, `label` (en una tarjeta) | El título visible de una tarjeta, un diálogo, un aviso o una sección. Es un encabezado; su nivel lo dice `headingLevel`. No se llama `title` porque `title` es un atributo de HTML (ver la sección 3). |
| `headingLevel` | `level`, `as`, `headingTag`, `titleLevel` | El nivel del encabezado del título (`heading`), con los valores 2 a 6, para que los títulos de la página sigan en orden. |
| `label` | `title`, `text`, `caption`, `name` | El título visible de un campo, que también es su nombre accesible. `name` queda para el atributo de HTML. |
| `children` | `content`, `text`, `body`, `label` (en un botón) | El contenido principal: el texto de un botón o de una etiqueta, o lo que va dentro de una tarjeta. |
| `iconStart` | `iconPosition`, `leftIcon`, `startIcon`, `iconLeft`, `icon` (con un lado aparte) | El icono **delante** del texto. Se pasa el icono, no `<Icono />`. En un botón con solo icono, el icono va en `iconStart` y su nombre, en `aria-label`. |
| `iconEnd` | `iconPosition`, `rightIcon`, `endIcon`, `iconRight` | El icono **detrás** del texto. |
| `actions` | `action`, `extra`, `headerAction`, `headerActions`, `toolbar` | El hueco para uno o varios controles en la cabecera de un componente, como un botón o una etiqueta a la derecha del título de una tarjeta. Es contenido, no un evento: lo que pasa al pulsar es `onClick`. |
| `footer` | `footerContent`, `bottom`, `actionsFooter` | El contenido de la parte de abajo de un componente, separado del resto, por ejemplo los botones de una tarjeta. |
| `fullWidth` | `block`, `fluid`, `isFullWidth`, `wide`, `stretch` | `true` si el componente ocupa todo el ancho disponible. |
| `dot` | `showDot`, `hasDot`, `withDot`, `indicator` | `true` para mostrar un punto de color delante del texto, por ejemplo en una etiqueta de estado. |

**Por qué «start» y «end», y no «left» y «right»:** en los idiomas que se escriben de derecha a izquierda, como el árabe, lo que va «delante» del texto queda a la derecha. `iconStart` e `iconEnd` siguen siendo correctos en los dos sentidos; `left` y `right`, no.

## 2. Valores de `variant`

| Correcto | Prohibido | Notas |
| --- | --- | --- |
| `primary` | `brand`, `main`, `solid`, `filled`, `default` | La acción principal. Usa los tokens del rol **brand**: fondo `color.background.brand` (y `.hover` y `.pressed`), texto `color.text.brand.inverted` e icono `color.icon.brand.inverted`. `brand` es el nombre del rol de los tokens, no el del valor. |
| `secondary` | `outline`, `outlined`, `bordered`, `neutral` | Una acción secundaria, con borde. Usa los tokens del rol **neutral**: fondo `color.background.neutral` (y `.hover` y `.pressed`), borde `color.border.neutral.strong`, texto `color.text.neutral` e icono `color.icon.neutral`. |
| `ghost` | `text`, `link`, `tertiary`, `plain`, `subtle` | Una acción discreta, sin fondo ni borde. Su texto y su icono usan el rol **brand** (`color.text.brand` y `color.icon.brand`), y su fondo con el ratón encima o al pulsar, el rol **neutral** (`color.background.neutral.hover` y `.pressed`). |
| `error` | `danger`, `destructive`, `critical`, `negative` | Una acción que borra algo o no se puede deshacer, o un estado de error. Usa los tokens del rol **error**: fondo `color.background.error` (y `.hover` y `.pressed`), texto `color.text.error.inverted` e icono `color.icon.error.inverted`. Así el valor se llama igual que el rol de sus tokens. `danger` es el valor que usan hoy Button y Badge. |

Los prohibidos de esta tabla lo están **como sinónimos de estos cuatro valores** en un componente de acción, como Button. Algunos componentes tienen además valores propios, en la sección siguiente.

### Valores propios de un componente

Algunos componentes no son acciones, y sus estilos no son `primary`, `secondary`, `ghost` ni `error`. Esos valores son **propios del componente** y solo valen en él:

| Componente | Valores | Notas |
| --- | --- | --- |
| **Card** | `outlined`, `elevated`, `filled` | El estilo de la superficie: con borde (`component.card.border.neutral`), con sombra (`component.card.elevation`) o con fondo gris (`component.card.background.neutral.subtle`). Aquí `outlined` y `filled` no son sinónimos de `secondary` ni de `primary`: describen la superficie, no la importancia de una acción. Valor por defecto: `outlined`. |
| **Toast** | `neutral`, `info`, `success`, `warning`, `error` | El significado del aviso, igual que en Badge: cada valor se llama como el **rol** de sus tokens (`component.toast.icon.<rol>`) y tiene su propio icono. Valor por defecto: `neutral`. |
| **Badge** | `neutral`, `info`, `success`, `warning`, `error` | El significado de la etiqueta. Cada valor se llama igual que el **rol** de sus tokens (`component.badge.background.<rol>`, `.text.<rol>` e `.icon.<rol>`). `error` es el mismo valor que en la tabla de arriba. Valor por defecto: `neutral`. |

Un valor propio nuevo, o uno de estos en otro componente, se añade a esta tabla en la misma PR.

## 3. Excepciones

### Los atributos de HTML no se renombran

Si una prop es un atributo de HTML, se llama como en HTML y significa lo mismo. El componente solo la pasa al elemento:

- **De cualquier elemento:** `id`, `className`, `title`, `hidden`, `tabIndex`, `role`, `style`, `ref`, y todos los `aria-*` y `data-*`.
- **De formularios y campos:** `type`, `name`, `value`, `defaultValue`, `placeholder`, `required`, `disabled`, `readOnly`, `autoComplete`, `autoFocus`, `min`, `max`, `step`, `minLength`, `maxLength`, `pattern`, `form`, `checked` y `defaultChecked`.
- **De enlaces:** `href`, `target`, `rel` y `download`.
- **Eventos:** `onClick`, `onChange`, `onSubmit`, `onFocus`, `onBlur`, `onKeyDown` y el resto de eventos de React.

**Un nombre de HTML no se usa con otro significado.** Por ejemplo, `title` es el texto que aparece al pasar el ratón. Si un componente necesita un título visible, no puede llamarlo `title`.

### En Figma: icono que se puede quitar

En Figma, un icono que se puede quitar lleva **dos propiedades**:

| Propiedad | Tipo en Figma | Para qué |
| --- | --- | --- |
| `iconStart` | Intercambio de instancia (*instance swap*) | Qué icono es. |
| `iconStart.` | Booleana | Si el icono se ve o no. |

- **La booleana se llama igual con un punto al final.** Figma no deja que dos propiedades del mismo componente tengan el mismo nombre, y el punto las distingue sin inventar otra palabra.
- **En el código, la booleana no existe:** el icono se quita sin pasar `iconStart`.
- **Lo mismo vale para `iconEnd`**, con `iconEnd.`.
