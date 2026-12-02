# Accesibilidad en DSHealth

La accesibilidad engloba muchos criterios: la norma WCAG 2.2, la referencia internacional, tiene decenas. **Este design system cubre cuatro reglas**, que se comprueban en cada PR, y deja por escrito qué otros criterios no cubre todavía.

**Este documento es la fuente:** las reglas no se copian en otros sitios, se enlazan. Sustituye al principio 5 del [ADR-001](adr/001-alcance.md). Cambiar una regla, o empezar a cubrir un criterio de «Lo que DSHealth no cubre todavía», lo decide una persona en una PR que cambia este documento.

| Regla | En una frase |
| --- | --- |
| [1. Contraste](#1-contraste) | Lo que hay que ver se distingue bien de su fondo. |
| [2. Navegación por teclado](#2-navegación-por-teclado) | Todo se puede usar sin ratón, y siempre se ve dónde estás. |
| [3. Nombre accesible](#3-nombre-accesible) | Cada botón, campo o enlace tiene un nombre que el lector de pantalla puede leer. |
| [4. Lectura con lector de pantalla](#4-lectura-con-lector-de-pantalla) | La página se entiende escuchándola: títulos en orden y textos alternativos donde hacen falta. |

---

## 1. Contraste

**Qué es:** el contraste es la diferencia de luminosidad entre un elemento y lo que tiene detrás. Se mide con una proporción: 1:1 es «sin diferencia» (blanco sobre blanco) y 21:1 es la máxima (negro sobre blanco). Con poco contraste, a las personas con baja visión, a las mayores o a cualquiera que mire el móvil al sol les cuesta leer.

**La regla:**

| Qué | Contraste mínimo con su fondo |
| --- | --- |
| **Texto**, de cualquier tamaño | **4,5:1** |
| **Iconos** que transmiten información | **3:1** |
| **Bordes de los campos** (por ejemplo, el de un Input) | **3:1** |
| **Anillo de foco** (ver la regla 2) | **3:1** |

- **Lo desactivado no tiene mínimo**, porque no se puede usar. Aun así, tiene que verse que está ahí.
- **Lo decorativo tampoco**, por ejemplo el borde de una tarjeta o un separador. Por eso existen dos bordes neutros: `color.border.neutral` (decorativo) y `color.border.neutral.strong` (para campos).

**Cómo se mide:**
- **En el navegador:** en Chrome, inspecciona el elemento, pulsa el cuadrado de color en la pestaña de estilos y mira **Contrast ratio**.
- **En Storybook:** la página **Fundamentos → Semánticos** ya muestra el contraste de cada color de texto, icono y borde sobre su fondo.
- **En el código:** `npm run contrast` comprueba todas las parejas de colores que salen de las reglas de `tokens/contrast-pairs.json` y escribe el resultado en [`docs/contraste.md`](contraste.md).

**✅ Correcto**

```tsx
// Texto principal sobre el fondo base: 16,98:1
<p className="text-text-neutral">Tu próxima cita es el martes.</p>

// Borde de un campo con color.border.neutral.strong: 4,63:1
<Input label="Correo electrónico" />
```

**❌ Incorrecto**

```tsx
// El azul de la marca (brand.500) como texto sobre fondo claro: 2,6:1. No llega a 4,5:1.
<p style={{ color: 'var(--primitive-color-brand-500)' }}>Ver receta</p>

// El borde decorativo en un campo: 1,18:1. No se ve dónde se escribe.
<div className="border-border-neutral">…</div>
```

**Checklist**

- [ ] Todo el texto nuevo o cambiado llega a 4,5:1 sobre su fondo, también con el ratón encima, al pulsar y con el foco.
- [ ] Los iconos que dicen algo llegan a 3:1.
- [ ] Los bordes de los campos llegan a 3:1. Se usa `border.neutral.strong`, no `border.neutral`.
- [ ] El anillo de foco llega a 3:1 sobre el fondo en el que aparece.
- [ ] Solo se usan colores de los tokens semánticos o de componente, que ya están pensados para estas parejas.

---

## 2. Navegación por teclado

**Qué es:** muchas personas no usan ratón. Pueden tener poca movilidad en las manos, usar un lector de pantalla o, sencillamente, preferir el teclado. Si algo solo se puede usar con el ratón, para ellas no existe.

**La regla:**

1. **Todo lo que se usa con el ratón se usa con el teclado:**

   | Tecla | Para qué |
   | --- | --- |
   | **Tab** | Ir al siguiente elemento que se puede usar. Con **Mayúsculas + Tab**, al anterior. |
   | **Enter** | Pulsar un botón o seguir un enlace. |
   | **Espacio** | Pulsar un botón o marcar una casilla. |
   | **Esc** | Cerrar lo que se ha abierto: un menú, un diálogo o un aviso. |

2. **En un orden lógico:** el foco recorre la pantalla en el orden en que se lee, de arriba abajo y de izquierda a derecha. Nunca salta de un sitio a otro sin sentido.
3. **Con el foco siempre visible**, mediante un **anillo doble**:
   - **por dentro, un anillo de color** (`color.border.focus`);
   - **por fuera, un anillo blanco.**

   Así el anillo pasa de 3:1 sobre cualquier fondo: sobre fondos claros destaca el anillo de color, y sobre fondos oscuros o de color (un botón de la marca, una zona invertida), el blanco.

**Cómo se comprueba:**
- **A mano:** abre la historia en Storybook, deja el ratón quieto y recórrela solo con el teclado.
- **Con la prueba automática:** cada componente tiene en Storybook una historia «Teclado». Al abrirla, una prueba la recorre con Tab y comprueba que el foco llega a cada parte, en orden, y que se ve con el anillo doble. El resultado aparece en el panel **Interactions**. Las ayudas de estas pruebas están en `src/stories/teclado.ts`.

**✅ Correcto**

```tsx
// Un Button: se alcanza con Tab y se pulsa con Enter o Espacio
<Button onClick={guardar}>Guardar</Button>
```

```tsx
// Así lo hacen Button e Input: anillo doble con sus tokens de componente.
// Por dentro, un anillo de color (ring); por fuera, un contorno blanco (outline)
// que empieza donde acaba el anillo de color (outline-offset) y tiene su mismo grosor.
'focus-visible:ring-button-border-width-focus focus-visible:ring-button-border-focus',
'focus-visible:outline-solid focus-visible:outline-button-border-width-focus',
'focus-visible:outline-offset-button-border-width-focus focus-visible:outline-button-border-inverted-focus',
```

**❌ Incorrecto**

```tsx
// Un div con onClick no se alcanza con Tab ni se pulsa con Enter
<div onClick={guardar}>Guardar</div>

// Quitar el foco sin poner otro en su lugar: no se sabe dónde estás
<button className="outline-none">Guardar</button>

// Cambiar el orden con tabIndex positivo: el foco salta de forma imprevisible
<Button tabIndex={3}>Cancelar</Button>
```

**Checklist**

- [ ] Todo lo que se puede usar con el ratón se puede usar con Tab, Enter, Espacio o Esc.
- [ ] Se usan elementos que ya funcionan con el teclado: `Button`, `<a href>`, `Input`… No `<div onClick>`.
- [ ] El foco recorre la pantalla en el orden de lectura. No hay `tabIndex` mayor que 0.
- [ ] El foco se ve siempre, con el anillo doble: de color por dentro y blanco por fuera.
- [ ] Lo que se abre (un menú, un diálogo) se cierra con Esc, y el foco vuelve a donde estaba.

---

## 3. Nombre accesible

**Qué es:** un lector de pantalla lee en voz alta lo que hay en la pantalla. Al llegar a un botón o a un campo, dice su **nombre** y para qué es: «Guardar, botón» o «Correo electrónico, campo de texto». Si no tiene nombre, solo dice «botón», y la persona no sabe qué hace.

**La regla:** cada componente interactivo tiene un nombre que lee el lector de pantalla. Sale de una de estas tres fuentes:

| Fuente | Cuándo | Ejemplo |
| --- | --- | --- |
| **Su texto** | Botones y enlaces con texto visible | `<Button>Guardar</Button>` → «Guardar, botón» |
| **Su `label`** | Campos de formulario | `<Input label="Correo electrónico" />` → «Correo electrónico, campo de texto» |
| **Un `aria-label`** | Cuando no hay texto visible, por ejemplo un botón con solo icono | `<Button iconStart={IconTrash} aria-label="Borrar cita" />` → «Borrar cita, botón» |

- **En DSHealth, el código ayuda a cumplirla:**
  - **TypeScript** no deja compilar un `Input` sin `label`, ni un `Button` con solo icono sin `aria-label`. Tampoco deja dar a un `Input` un `aria-label`: su nombre es siempre su título visible, para que lo que se oye coincida con lo que se ve.
  - **Mientras se desarrolla**, `Button` e `Input` comprueban su nombre al dibujarse. Si se quedan sin él, avisan con un error en la consola del navegador que explica cómo arreglarlo. Pasa, por ejemplo, con un `aria-label` vacío o con espacios, con un `label` vacío o con un botón cuyo único contenido es un icono (`<Button><IconTrash /></Button>`). TypeScript no puede detectar esos casos.
  - **En Storybook**, el panel **Accessibility** revisa cada historia y marca como «Critical» cualquier botón o campo sin nombre.
- **El nombre dice qué hace, no cómo es.** Mejor «Borrar cita» que «Papelera».

**Cómo se comprueba:**
- **En Storybook:** abre la historia y mira el panel **Accessibility**. Un fallo de nombre aparece como «Button name» o «Form elements must have labels».
- **En el navegador:** en Chrome, inspecciona el elemento y mira la pestaña **Accessibility**, en el apartado **Name**.
- **Escuchándolo:** con un lector de pantalla. En Mac, VoiceOver se activa con **Cmd + F5**.

**✅ Correcto**

```tsx
<Button iconStart={IconMicrophone} aria-label="Grabar consulta" />
<Input label="Buscar medicamento" iconStart={IconSearch} placeholder="Ibuprofeno" />
```

**❌ Incorrecto**

```tsx
// Un botón de icono sin nombre: el lector solo dice «botón»
<button><IconMicrophone /></button>
<Button><IconMicrophone /></Button>           // DSHealth avisa en la consola
<Button iconStart={IconMicrophone} aria-label="" /> // DSHealth avisa en la consola

// El texto de ejemplo no es un nombre: desaparece al escribir y muchos lectores no lo leen
<input placeholder="Correo electrónico" />

// Un nombre que no dice qué hace
<Button iconStart={IconTrash} aria-label="Icono de papelera" />
```

**Checklist**

- [ ] Cada botón, enlace y campo nuevo tiene nombre: su texto, su `label` o un `aria-label`.
- [ ] Los botones con solo icono llevan `aria-label`.
- [ ] Los campos llevan `label`. El texto de ejemplo (`placeholder`) no sustituye al título.
- [ ] El nombre dice qué hace el control, y no repite el tipo de elemento («botón», «icono»).
- [ ] Si hay varios controles con el mismo texto (por ejemplo, varios «Ver»), cada nombre dice a qué se refiere: «Ver receta de ibuprofeno».

---

## 4. Lectura con lector de pantalla

**Qué es:** quien usa un lector de pantalla no ve la página: la escucha. Para moverse, suele saltar de título en título, como quien mira el índice de un libro. Y de cada imagen o icono solo sabe lo que dice su texto alternativo.

**La regla:**

1. **Los encabezados van en orden:**
   - un `h1` con el título de la pantalla;
   - debajo, `h2` para las secciones;
   - dentro de una sección, `h3`.

   No se salta ningún nivel (de `h1` a `h3`), y no se elige un encabezado por su tamaño: para el tamaño están los estilos de texto (`text-heading`, `text-title`…).
2. **Cada icono o imagen con significado tiene texto alternativo:**
   - **una imagen:** su `alt` describe lo que muestra o lo que significa;
   - **un icono solo, sin texto al lado, que dice algo:** lleva `role="img"` y `aria-label`.
3. **Los decorativos se ocultan:**
   - **un icono que acompaña a un texto que ya lo dice** lleva `aria-hidden`, como hacen todos los iconos de los componentes de DSHealth;
   - **una imagen decorativa** lleva `alt=""`.

**En DSHealth:**
- **`Card`** deja elegir el nivel de su título con `headingLevel` (de 2 a 6; por defecto, 3), según dónde esté en la página. Su aspecto no cambia.
- **Todos los iconos de los componentes son decorativos** (`aria-hidden`), porque siempre acompañan a un texto que ya dice lo mismo. Por eso:
  - **`Badge` exige texto.** TypeScript no deja usarlo sin él, y, si el texto está vacío, avisa en la consola mientras se desarrolla.
  - **`Button`, mientras carga, lo dice:** el círculo que gira está oculto, así que el lector oye «Guardar, cargando».

**Cómo se comprueba:**
- **En Storybook:** el panel **Accessibility** marca los encabezados que se saltan un nivel (`heading-order`).
- **Escuchándolo:** con VoiceOver (Cmd + F5 en Mac), abre el rotor con **Ctrl + Opción + U** y elige **Encabezados**: tienen que salir en orden y tener sentido como índice. Después recorre la pantalla y comprueba que no se lee ningún icono decorativo y que no falta ninguno importante.

**✅ Correcto**

```tsx
<h1>Asistente de salud</h1>
<h2>Tus citas</h2>
<h3>Dentista</h3>

// El icono acompaña a un texto que ya lo dice: se oculta
<Badge variant="error" iconStart={IconAlertTriangle}>Urgente</Badge>

// El icono está solo y dice algo: lleva nombre
<IconAlertTriangle role="img" aria-label="Aviso" />

// Imagen decorativa
<img src="fondo.svg" alt="" />
```

**❌ Incorrecto**

```tsx
// Salta de h1 a h3, y elige el h3 porque «se ve más pequeño»
<h1>Asistente de salud</h1>
<h3>Tus citas</h3>

// El icono es la única señal de aviso, pero está oculto: quien escucha no se entera
<IconAlertTriangle aria-hidden />

// Texto alternativo que no aporta nada
<img src="radiografia.png" alt="imagen" />
```

**Checklist**

- [ ] Cada pantalla tiene un `h1`, y los encabezados siguen el orden `h1` → `h2` → `h3`, sin saltos.
- [ ] Los encabezados se eligen por su lugar en la página, no por su tamaño.
- [ ] Cada imagen con significado tiene un `alt` que dice lo que muestra o significa.
- [ ] Cada icono solo, sin texto, que transmite algo tiene `role="img"` y `aria-label`.
- [ ] Los iconos y las imágenes decorativos están ocultos (`aria-hidden` o `alt=""`).

---

## Lo que DSHealth no cubre todavía

Estos criterios también forman parte de la accesibilidad, y la mayoría los pide WCAG 2.2 AA. **No cubrirlos significa que no se comprueban en cada PR**, no que no importen. Cuando DSHealth se ocupe de alguno, se añadirá como regla a este documento, en su propia PR.

| Criterio | Qué es | Referencia en WCAG 2.2 |
| --- | --- | --- |
| **Zona táctil mínima** | Todo lo que se pulsa tiene un tamaño suficiente (al menos 24 × 24 px), para acertar con el dedo o con poca precisión. | 2.5.8 (AA) |
| **No depender solo del color** | La información no se transmite únicamente con un color. Un error en rojo lleva también un texto o un icono, para quien no distingue colores. | 1.4.1 (A) |
| **Texto ampliable al 200 %** | Al ampliar el texto hasta el doble de tamaño, no se corta, no se solapa y todo sigue funcionando. | 1.4.4 (AA) |
| **Pantallas estrechas sin scroll horizontal** | En una pantalla de 320 px de ancho, o con mucho zoom, el contenido se reorganiza y no obliga a moverse de lado a lado para leer. | 1.4.10 (AA) |
| **Movimiento reducido** | Si la persona ha pedido en su sistema menos animaciones (porque le marean, por ejemplo), la interfaz las quita o las reduce. | 2.3.3 (AAA) y la preferencia `prefers-reduced-motion` |
| **Tiempo suficiente** | Si algo tiene tiempo límite (una sesión que caduca, un aviso que desaparece), se puede alargar, pausar o desactivar. | 2.2.1 (A) y 2.2.2 (A) |
| **Subtítulos y transcripciones** | Los vídeos llevan subtítulos, y el audio, una transcripción escrita, por ejemplo las consultas grabadas. | 1.2.1 y 1.2.2 (A), 1.2.5 (AA) |
| **Idioma de la página** | La página dice en qué idioma está (`lang="es"`), para que el lector de pantalla pronuncie bien. Hoy `index.html` ya lo hace, pero no se comprueba. | 3.1.1 (A) y 3.1.2 (AA) |
| **Lenguaje sencillo** | Los textos se entienden sin conocimientos técnicos ni médicos, con frases cortas y palabras de uso común. | 3.1.5 (AAA) |
| **Sin destellos** | Nada parpadea más de tres veces por segundo, porque puede provocar crisis en personas con epilepsia fotosensible. | 2.3.1 (A) |
| **Ayuda con los errores** | Cuando algo falla, se explica qué ha pasado y cómo arreglarlo, junto al lugar del error. Hoy `Input` ya muestra el mensaje de error, pero no se comprueba en cada PR. | 3.3.1 (A) y 3.3.3 (AA) |

## Estado actual

Cómo están hoy los componentes con estas cuatro reglas:

- **Los siete componentes cumplen las cuatro reglas** (ver la columna «Accesibilidad» de [`docs/componentes.md`](componentes.md)).
- **Fuera de los componentes:** la pantalla `src/screens/antes.tsx` no tiene `h1`. Se deja como está a propósito, porque es la foto de «antes de las reglas».
