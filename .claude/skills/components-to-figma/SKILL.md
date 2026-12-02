---
name: components-to-figma
description: Pasa un componente de DSHealth del código a Figma, en su propia página, con sus propiedades tal como dice docs/figma-map.md y su aspecto tal como se ve en su historia principal de Storybook, con todas sus variantes en una cuadrícula etiquetada. Úsala cuando haya que llevar a Figma un componente de src/components (por primera vez o después de cambiarlo), con tokens-to-figma e icons-to-figma ya ejecutadas.
---

# Componentes a Figma

## Alcance

- **Pinta en Figma un componente de `src/components/`**, en su propia página.
- **Dos fuentes deciden cómo queda, y la skill no cambia ninguna:**
  - **las propiedades** (nombres, tipos, valores y orden): las decide `docs/figma-map.md`;
  - **cómo se ve** (contenido, iconos y qué está visible por defecto): su **historia principal** de Storybook, la primera del archivo (`Default`).
- **Requisitos:**
  - `tokens-to-figma` e `icons-to-figma` ya ejecutadas;
  - en Figma, los componentes que lleva dentro (`composedOf` de su contrato).
- **No cubre crear el contrato:** eso es de `ds-component-creator`.
- **Manda el código** ([ADR-003](../../../docs/adr/003-fuente-de-verdad.md)): si Figma y el código no coinciden, se cambia Figma.

## Archivos que lee

- **`docs/figma-map.md`**, después de ejecutar `npm run figma-map`: las propiedades de Figma de cada prop y las capas.
- **El contrato del componente**, en `contracts/<componente>.json`: `composedOf`, `anatomy`, `states` y `tokens`.
- **Sus historias de Storybook**, en `src/components/<Componente>.stories.tsx`: la principal (`Default`) y la de cada variante.
- **`figma/variables.json`:**
  - el archivo de Figma (`fileKey`);
  - las variables;
  - el estilo de texto de cada clase `text-…` (`textStyles`).
- **`figma/components.json`:** los componentes que ya están en Figma, con su clave. Si no existe, se crea al terminar.

## Antes de dibujar

1. **Componentes de dentro.** Si el contrato tiene `composedOf`, comprueba en `figma/components.json` que esos componentes ya están en Figma. Si falta alguno, **para y di cuál hay que pasar antes.** Nunca se dibuja a mano un componente que ya existe.
2. **El modelo.** Abre la historia principal en Storybook (`npm run storybook`) y haz una captura. Es el modelo: el componente en Figma tiene que verse igual.

## Pasos

### El componente

- **Todo lo que se crea en Figma se nombra en inglés:** páginas, marcos, capas, propiedades, valores y etiquetas. Solo el contenido de ejemplo (los textos que salen de las historias) va en el idioma de la historia.
- **Las propiedades, exactamente como dice el mapa:** con sus nombres, tipos, valores y orden.
- **El valor por defecto de cada propiedad y el contenido de ejemplo salen de las args de la historia principal**: textos, iconos y lo que va en `children` o `footer`. **Nunca se inventan.** Si una variante necesita otro texto, sale de su propia historia.
- **Lo que lleva dentro otro componente es una instancia de ese componente**, con sus propiedades puestas como en el código. Por ejemplo, el botón de cerrar o los botones de un pie.
- **Las capas se llaman como las partes de `anatomy` del contrato**, en inglés y en camelCase, como las props: `container`, `icon`, `label`, `iconStart`. Son los nombres de «Capas» de `docs/figma-map.md`.
- **Los iconos son instancias de la página Icons.** Si alguno no existe aún, di cuál falta y añádelo con `icons-to-figma`.
- **Los textos usan el estilo de texto al que apunta su token.** Por ejemplo, el texto de Button usa la clase `text-button`, que en `figma/variables.json` (`textStyles`) es el estilo `Component/button`.
  - **Si no hay estilo**, se enlazan las variables sueltas (familia, tamaño, interlineado y peso).
  - **En ese caso, dilo al terminar:** falta un estilo de tipografía. Tú eliges si se crea uno o se deja sin estilo.
- **Ningún valor suelto:** colores, espacios, radios, sombras y grosores de borde, siempre enlazados a sus variables de `Component` (las de su contrato). Solo las medidas del componente que no tienen token, como el alto, van con su número.
- **Auto layout** en todo el componente.
- **Cada componente en su propia página**, que se llama como el componente (`Button`).

### La cuadrícula de variantes

Sirve para cualquier componente.

**El marco**
- **Todo va dentro de un único marco blanco**, con esquinas redondeadas y margen por dentro, que se llama como el componente.
- **Dentro, de arriba abajo:**
  - el nombre del componente como título grande en negrita (capa `Title`), sin descripción;
  - una línea fina gris de lado a lado (capa `Divider`);
  - debajo, la cuadrícula.
- **Nada queda fuera del marco.**
- **Si el componente no tiene variantes**, es un solo componente dentro del marco, sin cuadrícula.

**El component set es la propia cuadrícula:** las variantes van dentro, ordenadas en filas y columnas. Las etiquetas van fuera del component set, pero dentro del marco.

**Filas y columnas.** Se agrupan de la misma forma: en niveles, un nivel por propiedad.
- **Filas:** las dos primeras variantes del mapa, en su orden. La primera es el grupo de fuera, y la segunda, el de dentro. Por ejemplo, `variant` agrupa a `primary`, `secondary`, `ghost` y `error`, y dentro de cada una van `sm`, `md` y `lg`.
- **Columnas:** las demás variantes del mapa, en su orden, cada una en un nivel de grupo, como `fullWidth`.
  - **En el último nivel** van primero las columnas de cada valor de `state`.
  - **Después, una columna por cada booleana que sea un estado del contrato** (`states.authored`, como `disabled`, `isLoading` o `invalid`), con `state` en su valor por defecto.
  - **Las booleanas que no son estados**, como `fullWidth`, son un nivel de grupo.
  - **Todos los grupos de un mismo nivel tienen las mismas columnas.**
- **Las propiedades de texto y de intercambio de instancia no crean filas ni columnas.**

**Etiquetas** (capas `Label`)
- **El nombre de la propiedad no aparece nunca solo**: ni como título de un nivel, ni de una fila, ni de una columna.
- **Cada etiqueta lleva solo el valor:** «primary», «sm», «md», «hover».
- **Si los valores son `false` y `true`**, la etiqueta lleva el nombre de la propiedad, dos puntos y el valor, porque solos no se entienden: «fullWidth: false», «disabled: true», «isLoading: true».
- **Son pequeñas, lilas y van centradas** con su fila, su columna o su grupo.

**Corchetes** (capas `Bracket`)
- **Cada grupo tiene una línea lila en forma de corchete** que abarca todo lo que contiene: horizontal y encima en las columnas, vertical y a la izquierda en las filas.
- **Su etiqueta va centrada junto al corchete.**

**Casillas**
- **Cada variante va centrada en su casilla.**
- **Las casillas de una misma columna tienen el mismo ancho**, y las de una misma fila, el mismo alto. Las de `fullWidth=true` son más anchas.
- **Una línea discontinua lila** (capa `Separator`) separa cada casilla, en horizontal y en vertical.

### Al acabar

1. **Compara con Storybook:** haz una captura de cada variante principal y ponla al lado de su historia de Storybook. Si no se parecen (contenido, tamaño, color, texto, qué se ve y qué no), **arréglalo antes de seguir.**
2. **Revisa la cuadrícula:** haz una captura y comprueba:
   - que el título y la línea están dentro del marco;
   - que no hay casillas vacías ni variantes fuera de su sitio;
   - que cada grupo tiene su corchete.

### Qué se pregunta y qué se decide

- **Si algo no está resuelto en el mapa y cambia cómo se ve el componente, para y pregunta.**
- **Lo que no cambia cómo se ve** (el orden de una etiqueta, un margen de la cuadrícula…) lo decides tú. Apúntalo en la PR, en una lista «Decisiones que he tomado».

## Resultado

- **En Figma:** el componente en su propia página, con su cuadrícula de variantes.
- **En el repo, en una rama con su PR:**
  - **`figma/components.json`**, con la entrada del componente:
    - la clave del componente;
    - su archivo de código;
    - sus propiedades tal como han quedado en Figma: nombre, tipo, valores, valor por defecto y orden.

    ```json
    {
      "fileKey": "…",
      "components": {
        "Button": {
          "key": "…",
          "id": "…",
          "file": "src/components/Button.tsx",
          "page": "…",
          "properties": [
            { "order": 1, "name": "variant", "type": "VARIANT", "values": ["primary", "secondary", "ghost", "error"], "default": "primary" }
          ]
        }
      }
    }
    ```
  - **`figma/variables.json`, actualizado** si durante el trabajo hubo que volver a ejecutar `tokens-to-figma`.
  - **La columna Figma de `docs/componentes.md`:** ✅ con un enlace a la página del componente en Figma. Si la columna no existe, se añade, con su explicación debajo de la tabla.
  - **Si `figma/components.json` es nuevo**, se nombra en la línea de `figma/` de «Dónde está cada cosa», en `AGENTS.md`.
  - **La lista «Decisiones que he tomado»**, en la descripción de la PR.

## Checklist

- [ ] **Se ve igual que su historia de Storybook**, con las capturas lado a lado.
- [ ] **Todos los nombres en Figma, en inglés:** página, marcos, capas, propiedades, valores y etiquetas.
- [ ] **Cada propiedad, igual que en el mapa:** nombre, tipo, valores y orden, con el valor por defecto de la historia principal.
- [ ] **Ningún texto ni contenido inventado:** todo sale de las historias.
- [ ] **Los componentes de dentro son instancias**, y los iconos, instancias de la página Icons.
- [ ] **Los textos, con su estilo de texto.** Si falta alguno, está dicho.
- [ ] **Ningún valor suelto:** colores, espacios, radios, sombras y bordes enlazados a variables.
- [ ] **Las capas, con los nombres de `anatomy`**, en inglés y en camelCase.
- [ ] **La cuadrícula, dentro de un marco** con el título y la línea, y sin descripción.
- [ ] **Filas y columnas agrupadas por niveles**, cada grupo con su corchete y su etiqueta lila.
- [ ] **Ningún nombre de propiedad suelto:** solo el valor, salvo en las de `false` y `true`, que llevan «nombre: valor».
- [ ] **Una línea discontinua lila entre cada casilla.**
- [ ] **`figma/components.json` y la columna Figma de `docs/componentes.md`**, al día.
