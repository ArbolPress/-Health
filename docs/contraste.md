# Contraste de los colores

> Archivo generado por `scripts/contrast.mjs` a partir de `tokens/contrast-pairs.json` y `tokens/tokens.json`. No lo edites a mano: ejecuta `npm run contrast`.

Las parejas salen de las **reglas por grupos** de `tokens/contrast-pairs.json`: cada regla dice qué colores, por su nombre, van sobre qué grupo de fondos. Un color nuevo entra solo en su regla por su nombre, y un fondo nuevo solo hay que añadirlo a su grupo. Las reglas de accesibilidad están en [`docs/accesibilidad.md`](accesibilidad.md).

## Resumen

**330 parejas: 308 pasan y 22 no pasan.**

| Regla | Qué comprueba | Tipo | Mínimo | Parejas | Pasan | No pasan |
| --- | --- | --- | --- | ---: | ---: | ---: |
| `text-on-light` | Todo color.text que no sea inverted, sobre todos los fondos claros. | texto | 4,5:1 | 70 | 64 | 6 |
| `text-inverted-on-strong` | Todo color.text que termine en inverted, sobre todos los fondos fuertes. | texto | 4,5:1 | 60 | 60 | 0 |
| `border-on-light` | Los bordes de los controles y el anillo de foco, sobre todos los fondos claros. color.border.neutral queda fuera porque es decorativo (tarjetas y separadores). | interfaz | 3:1 | 70 | 62 | 8 |
| `icon-on-light` | Todo color.icon que no sea inverted, sobre todos los fondos claros. | interfaz | 3:1 | 70 | 62 | 8 |
| `icon-inverted-on-strong` | Todo color.icon que termine en inverted, sobre todos los fondos fuertes. | interfaz | 3:1 | 60 | 60 | 0 |

## Parejas que no pasan

| Color | Fondo | Contraste | Mínimo | Regla |
| --- | --- | ---: | ---: | --- |
| `color.border.success` (color.green.600) | `color.background.neutral.strong` (color.gray.200) | 2,60:1 | 3:1 | `border-on-light` |
| `color.border.success` (color.green.600) | `color.background.neutral.pressed` (color.gray.200) | 2,60:1 | 3:1 | `border-on-light` |
| `color.icon.success` (color.green.600) | `color.background.neutral.strong` (color.gray.200) | 2,60:1 | 3:1 | `icon-on-light` |
| `color.icon.success` (color.green.600) | `color.background.neutral.pressed` (color.gray.200) | 2,60:1 | 3:1 | `icon-on-light` |
| `color.border.warning` (color.orange.600) | `color.background.neutral.strong` (color.gray.200) | 2,91:1 | 3:1 | `border-on-light` |
| `color.border.warning` (color.orange.600) | `color.background.neutral.pressed` (color.gray.200) | 2,91:1 | 3:1 | `border-on-light` |
| `color.icon.warning` (color.orange.600) | `color.background.neutral.strong` (color.gray.200) | 2,91:1 | 3:1 | `icon-on-light` |
| `color.icon.warning` (color.orange.600) | `color.background.neutral.pressed` (color.gray.200) | 2,91:1 | 3:1 | `icon-on-light` |
| `color.border.success` (color.green.600) | `color.background.neutral.subtle` (color.gray.100) | 2,92:1 | 3:1 | `border-on-light` |
| `color.border.success` (color.green.600) | `color.background.neutral.hover` (color.gray.100) | 2,92:1 | 3:1 | `border-on-light` |
| `color.icon.success` (color.green.600) | `color.background.neutral.subtle` (color.gray.100) | 2,92:1 | 3:1 | `icon-on-light` |
| `color.icon.success` (color.green.600) | `color.background.neutral.hover` (color.gray.100) | 2,92:1 | 3:1 | `icon-on-light` |
| `color.border.success` (color.green.600) | `color.background.error.subtle` (color.red.50) | 2,94:1 | 3:1 | `border-on-light` |
| `color.icon.success` (color.green.600) | `color.background.error.subtle` (color.red.50) | 2,94:1 | 3:1 | `icon-on-light` |
| `color.border.success` (color.green.600) | `color.background.info.subtle` (color.blue.50) | 2,96:1 | 3:1 | `border-on-light` |
| `color.icon.success` (color.green.600) | `color.background.info.subtle` (color.blue.50) | 2,96:1 | 3:1 | `icon-on-light` |
| `color.text.success` (color.green.700) | `color.background.neutral.strong` (color.gray.200) | 3,99:1 | 4,5:1 | `text-on-light` |
| `color.text.success` (color.green.700) | `color.background.neutral.pressed` (color.gray.200) | 3,99:1 | 4,5:1 | `text-on-light` |
| `color.text.warning` (color.orange.700) | `color.background.neutral.strong` (color.gray.200) | 4,22:1 | 4,5:1 | `text-on-light` |
| `color.text.warning` (color.orange.700) | `color.background.neutral.pressed` (color.gray.200) | 4,22:1 | 4,5:1 | `text-on-light` |
| `color.text.success` (color.green.700) | `color.background.neutral.subtle` (color.gray.100) | 4,49:1 | 4,5:1 | `text-on-light` |
| `color.text.success` (color.green.700) | `color.background.neutral.hover` (color.gray.100) | 4,49:1 | 4,5:1 | `text-on-light` |

## Grupos de fondos

- **`light`:** Fondos claros: llevan encima texto e iconos normales, como color.text.neutral. Un fondo claro nuevo solo hay que añadirlo aquí.
  `color.background.neutral`, `color.background.neutral.subtle`, `color.background.neutral.strong`, `color.background.neutral.hover`, `color.background.neutral.pressed`, `color.background.brand.subtle`, `color.background.info.subtle`, `color.background.success.subtle`, `color.background.warning.subtle`, `color.background.error.subtle`.
- **`strong`:** Fondos fuertes: llevan encima texto e iconos inverted. Un fondo fuerte nuevo solo hay que añadirlo aquí.
  `color.background.neutral.inverted`, `color.background.brand`, `color.background.brand.hover`, `color.background.brand.pressed`, `color.background.info`, `color.background.success`, `color.background.warning`, `color.background.error`, `color.background.error.hover`, `color.background.error.pressed`.

**Fuera de las reglas:** Lo desactivado no necesita contraste mínimo (WCAG 1.4.3 y 1.4.11), así que queda fuera de todas las reglas: los colores que terminan en disabled no se comprueban, y color.background.neutral.disabled no está en ningún grupo.

## Todas las parejas, por regla

### `text-on-light`

Todo color.text que no sea inverted, sobre todos los fondos claros. Tipo texto, mínimo 4,5:1.

| Color | Fondo | Contraste | ¿Pasa? |
| --- | --- | ---: | :---: |
| `color.text.neutral` (color.gray.900) | `color.background.neutral` (color.gray.50) | 16,98:1 | ✅ |
| `color.text.neutral` (color.gray.900) | `color.background.neutral.subtle` (color.gray.100) | 16,13:1 | ✅ |
| `color.text.neutral` (color.gray.900) | `color.background.neutral.strong` (color.gray.200) | 14,33:1 | ✅ |
| `color.text.neutral` (color.gray.900) | `color.background.neutral.hover` (color.gray.100) | 16,13:1 | ✅ |
| `color.text.neutral` (color.gray.900) | `color.background.neutral.pressed` (color.gray.200) | 14,33:1 | ✅ |
| `color.text.neutral` (color.gray.900) | `color.background.brand.subtle` (color.brand.50) | 16,65:1 | ✅ |
| `color.text.neutral` (color.gray.900) | `color.background.info.subtle` (color.blue.50) | 16,31:1 | ✅ |
| `color.text.neutral` (color.gray.900) | `color.background.success.subtle` (color.green.50) | 16,95:1 | ✅ |
| `color.text.neutral` (color.gray.900) | `color.background.warning.subtle` (color.orange.50) | 16,71:1 | ✅ |
| `color.text.neutral` (color.gray.900) | `color.background.error.subtle` (color.red.50) | 16,22:1 | ✅ |
| `color.text.neutral.subtle` (color.gray.600) | `color.background.neutral` (color.gray.50) | 7,23:1 | ✅ |
| `color.text.neutral.subtle` (color.gray.600) | `color.background.neutral.subtle` (color.gray.100) | 6,87:1 | ✅ |
| `color.text.neutral.subtle` (color.gray.600) | `color.background.neutral.strong` (color.gray.200) | 6,10:1 | ✅ |
| `color.text.neutral.subtle` (color.gray.600) | `color.background.neutral.hover` (color.gray.100) | 6,87:1 | ✅ |
| `color.text.neutral.subtle` (color.gray.600) | `color.background.neutral.pressed` (color.gray.200) | 6,10:1 | ✅ |
| `color.text.neutral.subtle` (color.gray.600) | `color.background.brand.subtle` (color.brand.50) | 7,09:1 | ✅ |
| `color.text.neutral.subtle` (color.gray.600) | `color.background.info.subtle` (color.blue.50) | 6,94:1 | ✅ |
| `color.text.neutral.subtle` (color.gray.600) | `color.background.success.subtle` (color.green.50) | 7,22:1 | ✅ |
| `color.text.neutral.subtle` (color.gray.600) | `color.background.warning.subtle` (color.orange.50) | 7,12:1 | ✅ |
| `color.text.neutral.subtle` (color.gray.600) | `color.background.error.subtle` (color.red.50) | 6,91:1 | ✅ |
| `color.text.brand` (color.brand.700) | `color.background.neutral` (color.gray.50) | 5,60:1 | ✅ |
| `color.text.brand` (color.brand.700) | `color.background.neutral.subtle` (color.gray.100) | 5,32:1 | ✅ |
| `color.text.brand` (color.brand.700) | `color.background.neutral.strong` (color.gray.200) | 4,73:1 | ✅ |
| `color.text.brand` (color.brand.700) | `color.background.neutral.hover` (color.gray.100) | 5,32:1 | ✅ |
| `color.text.brand` (color.brand.700) | `color.background.neutral.pressed` (color.gray.200) | 4,73:1 | ✅ |
| `color.text.brand` (color.brand.700) | `color.background.brand.subtle` (color.brand.50) | 5,49:1 | ✅ |
| `color.text.brand` (color.brand.700) | `color.background.info.subtle` (color.blue.50) | 5,38:1 | ✅ |
| `color.text.brand` (color.brand.700) | `color.background.success.subtle` (color.green.50) | 5,59:1 | ✅ |
| `color.text.brand` (color.brand.700) | `color.background.warning.subtle` (color.orange.50) | 5,52:1 | ✅ |
| `color.text.brand` (color.brand.700) | `color.background.error.subtle` (color.red.50) | 5,35:1 | ✅ |
| `color.text.info` (color.blue.700) | `color.background.neutral` (color.gray.50) | 6,54:1 | ✅ |
| `color.text.info` (color.blue.700) | `color.background.neutral.subtle` (color.gray.100) | 6,21:1 | ✅ |
| `color.text.info` (color.blue.700) | `color.background.neutral.strong` (color.gray.200) | 5,52:1 | ✅ |
| `color.text.info` (color.blue.700) | `color.background.neutral.hover` (color.gray.100) | 6,21:1 | ✅ |
| `color.text.info` (color.blue.700) | `color.background.neutral.pressed` (color.gray.200) | 5,52:1 | ✅ |
| `color.text.info` (color.blue.700) | `color.background.brand.subtle` (color.brand.50) | 6,41:1 | ✅ |
| `color.text.info` (color.blue.700) | `color.background.info.subtle` (color.blue.50) | 6,28:1 | ✅ |
| `color.text.info` (color.blue.700) | `color.background.success.subtle` (color.green.50) | 6,53:1 | ✅ |
| `color.text.info` (color.blue.700) | `color.background.warning.subtle` (color.orange.50) | 6,44:1 | ✅ |
| `color.text.info` (color.blue.700) | `color.background.error.subtle` (color.red.50) | 6,25:1 | ✅ |
| `color.text.success` (color.green.700) | `color.background.neutral` (color.gray.50) | 4,73:1 | ✅ |
| `color.text.success` (color.green.700) | `color.background.neutral.subtle` (color.gray.100) | 4,49:1 | ❌ |
| `color.text.success` (color.green.700) | `color.background.neutral.strong` (color.gray.200) | 3,99:1 | ❌ |
| `color.text.success` (color.green.700) | `color.background.neutral.hover` (color.gray.100) | 4,49:1 | ❌ |
| `color.text.success` (color.green.700) | `color.background.neutral.pressed` (color.gray.200) | 3,99:1 | ❌ |
| `color.text.success` (color.green.700) | `color.background.brand.subtle` (color.brand.50) | 4,64:1 | ✅ |
| `color.text.success` (color.green.700) | `color.background.info.subtle` (color.blue.50) | 4,54:1 | ✅ |
| `color.text.success` (color.green.700) | `color.background.success.subtle` (color.green.50) | 4,72:1 | ✅ |
| `color.text.success` (color.green.700) | `color.background.warning.subtle` (color.orange.50) | 4,66:1 | ✅ |
| `color.text.success` (color.green.700) | `color.background.error.subtle` (color.red.50) | 4,52:1 | ✅ |
| `color.text.warning` (color.orange.700) | `color.background.neutral` (color.gray.50) | 5,00:1 | ✅ |
| `color.text.warning` (color.orange.700) | `color.background.neutral.subtle` (color.gray.100) | 4,75:1 | ✅ |
| `color.text.warning` (color.orange.700) | `color.background.neutral.strong` (color.gray.200) | 4,22:1 | ❌ |
| `color.text.warning` (color.orange.700) | `color.background.neutral.hover` (color.gray.100) | 4,75:1 | ✅ |
| `color.text.warning` (color.orange.700) | `color.background.neutral.pressed` (color.gray.200) | 4,22:1 | ❌ |
| `color.text.warning` (color.orange.700) | `color.background.brand.subtle` (color.brand.50) | 4,90:1 | ✅ |
| `color.text.warning` (color.orange.700) | `color.background.info.subtle` (color.blue.50) | 4,80:1 | ✅ |
| `color.text.warning` (color.orange.700) | `color.background.success.subtle` (color.green.50) | 4,99:1 | ✅ |
| `color.text.warning` (color.orange.700) | `color.background.warning.subtle` (color.orange.50) | 4,92:1 | ✅ |
| `color.text.warning` (color.orange.700) | `color.background.error.subtle` (color.red.50) | 4,77:1 | ✅ |
| `color.text.error` (color.red.700) | `color.background.neutral` (color.gray.50) | 6,14:1 | ✅ |
| `color.text.error` (color.red.700) | `color.background.neutral.subtle` (color.gray.100) | 5,83:1 | ✅ |
| `color.text.error` (color.red.700) | `color.background.neutral.strong` (color.gray.200) | 5,19:1 | ✅ |
| `color.text.error` (color.red.700) | `color.background.neutral.hover` (color.gray.100) | 5,83:1 | ✅ |
| `color.text.error` (color.red.700) | `color.background.neutral.pressed` (color.gray.200) | 5,19:1 | ✅ |
| `color.text.error` (color.red.700) | `color.background.brand.subtle` (color.brand.50) | 6,02:1 | ✅ |
| `color.text.error` (color.red.700) | `color.background.info.subtle` (color.blue.50) | 5,90:1 | ✅ |
| `color.text.error` (color.red.700) | `color.background.success.subtle` (color.green.50) | 6,13:1 | ✅ |
| `color.text.error` (color.red.700) | `color.background.warning.subtle` (color.orange.50) | 6,05:1 | ✅ |
| `color.text.error` (color.red.700) | `color.background.error.subtle` (color.red.50) | 5,87:1 | ✅ |

### `text-inverted-on-strong`

Todo color.text que termine en inverted, sobre todos los fondos fuertes. Tipo texto, mínimo 4,5:1.

| Color | Fondo | Contraste | ¿Pasa? |
| --- | --- | ---: | :---: |
| `color.text.neutral.inverted` (color.gray.50) | `color.background.neutral.inverted` (color.gray.900) | 16,98:1 | ✅ |
| `color.text.neutral.inverted` (color.gray.50) | `color.background.brand` (color.brand.700) | 5,60:1 | ✅ |
| `color.text.neutral.inverted` (color.gray.50) | `color.background.brand.hover` (color.brand.800) | 7,19:1 | ✅ |
| `color.text.neutral.inverted` (color.gray.50) | `color.background.brand.pressed` (color.brand.900) | 9,07:1 | ✅ |
| `color.text.neutral.inverted` (color.gray.50) | `color.background.info` (color.blue.600) | 5,02:1 | ✅ |
| `color.text.neutral.inverted` (color.gray.50) | `color.background.success` (color.green.700) | 4,73:1 | ✅ |
| `color.text.neutral.inverted` (color.gray.50) | `color.background.warning` (color.orange.700) | 5,00:1 | ✅ |
| `color.text.neutral.inverted` (color.gray.50) | `color.background.error` (color.red.700) | 6,14:1 | ✅ |
| `color.text.neutral.inverted` (color.gray.50) | `color.background.error.hover` (color.red.800) | 8,00:1 | ✅ |
| `color.text.neutral.inverted` (color.gray.50) | `color.background.error.pressed` (color.red.900) | 9,59:1 | ✅ |
| `color.text.brand.inverted` (color.brand.50) | `color.background.neutral.inverted` (color.gray.900) | 16,65:1 | ✅ |
| `color.text.brand.inverted` (color.brand.50) | `color.background.brand` (color.brand.700) | 5,49:1 | ✅ |
| `color.text.brand.inverted` (color.brand.50) | `color.background.brand.hover` (color.brand.800) | 7,05:1 | ✅ |
| `color.text.brand.inverted` (color.brand.50) | `color.background.brand.pressed` (color.brand.900) | 8,89:1 | ✅ |
| `color.text.brand.inverted` (color.brand.50) | `color.background.info` (color.blue.600) | 4,92:1 | ✅ |
| `color.text.brand.inverted` (color.brand.50) | `color.background.success` (color.green.700) | 4,64:1 | ✅ |
| `color.text.brand.inverted` (color.brand.50) | `color.background.warning` (color.orange.700) | 4,90:1 | ✅ |
| `color.text.brand.inverted` (color.brand.50) | `color.background.error` (color.red.700) | 6,02:1 | ✅ |
| `color.text.brand.inverted` (color.brand.50) | `color.background.error.hover` (color.red.800) | 7,84:1 | ✅ |
| `color.text.brand.inverted` (color.brand.50) | `color.background.error.pressed` (color.red.900) | 9,40:1 | ✅ |
| `color.text.info.inverted` (color.blue.50) | `color.background.neutral.inverted` (color.gray.900) | 16,31:1 | ✅ |
| `color.text.info.inverted` (color.blue.50) | `color.background.brand` (color.brand.700) | 5,38:1 | ✅ |
| `color.text.info.inverted` (color.blue.50) | `color.background.brand.hover` (color.brand.800) | 6,90:1 | ✅ |
| `color.text.info.inverted` (color.blue.50) | `color.background.brand.pressed` (color.brand.900) | 8,71:1 | ✅ |
| `color.text.info.inverted` (color.blue.50) | `color.background.info` (color.blue.600) | 4,82:1 | ✅ |
| `color.text.info.inverted` (color.blue.50) | `color.background.success` (color.green.700) | 4,54:1 | ✅ |
| `color.text.info.inverted` (color.blue.50) | `color.background.warning` (color.orange.700) | 4,80:1 | ✅ |
| `color.text.info.inverted` (color.blue.50) | `color.background.error` (color.red.700) | 5,90:1 | ✅ |
| `color.text.info.inverted` (color.blue.50) | `color.background.error.hover` (color.red.800) | 7,68:1 | ✅ |
| `color.text.info.inverted` (color.blue.50) | `color.background.error.pressed` (color.red.900) | 9,21:1 | ✅ |
| `color.text.success.inverted` (color.green.50) | `color.background.neutral.inverted` (color.gray.900) | 16,95:1 | ✅ |
| `color.text.success.inverted` (color.green.50) | `color.background.brand` (color.brand.700) | 5,59:1 | ✅ |
| `color.text.success.inverted` (color.green.50) | `color.background.brand.hover` (color.brand.800) | 7,18:1 | ✅ |
| `color.text.success.inverted` (color.green.50) | `color.background.brand.pressed` (color.brand.900) | 9,05:1 | ✅ |
| `color.text.success.inverted` (color.green.50) | `color.background.info` (color.blue.600) | 5,01:1 | ✅ |
| `color.text.success.inverted` (color.green.50) | `color.background.success` (color.green.700) | 4,72:1 | ✅ |
| `color.text.success.inverted` (color.green.50) | `color.background.warning` (color.orange.700) | 4,99:1 | ✅ |
| `color.text.success.inverted` (color.green.50) | `color.background.error` (color.red.700) | 6,13:1 | ✅ |
| `color.text.success.inverted` (color.green.50) | `color.background.error.hover` (color.red.800) | 7,98:1 | ✅ |
| `color.text.success.inverted` (color.green.50) | `color.background.error.pressed` (color.red.900) | 9,58:1 | ✅ |
| `color.text.warning.inverted` (color.orange.50) | `color.background.neutral.inverted` (color.gray.900) | 16,71:1 | ✅ |
| `color.text.warning.inverted` (color.orange.50) | `color.background.brand` (color.brand.700) | 5,52:1 | ✅ |
| `color.text.warning.inverted` (color.orange.50) | `color.background.brand.hover` (color.brand.800) | 7,07:1 | ✅ |
| `color.text.warning.inverted` (color.orange.50) | `color.background.brand.pressed` (color.brand.900) | 8,93:1 | ✅ |
| `color.text.warning.inverted` (color.orange.50) | `color.background.info` (color.blue.600) | 4,94:1 | ✅ |
| `color.text.warning.inverted` (color.orange.50) | `color.background.success` (color.green.700) | 4,66:1 | ✅ |
| `color.text.warning.inverted` (color.orange.50) | `color.background.warning` (color.orange.700) | 4,92:1 | ✅ |
| `color.text.warning.inverted` (color.orange.50) | `color.background.error` (color.red.700) | 6,05:1 | ✅ |
| `color.text.warning.inverted` (color.orange.50) | `color.background.error.hover` (color.red.800) | 7,87:1 | ✅ |
| `color.text.warning.inverted` (color.orange.50) | `color.background.error.pressed` (color.red.900) | 9,44:1 | ✅ |
| `color.text.error.inverted` (color.red.50) | `color.background.neutral.inverted` (color.gray.900) | 16,22:1 | ✅ |
| `color.text.error.inverted` (color.red.50) | `color.background.brand` (color.brand.700) | 5,35:1 | ✅ |
| `color.text.error.inverted` (color.red.50) | `color.background.brand.hover` (color.brand.800) | 6,87:1 | ✅ |
| `color.text.error.inverted` (color.red.50) | `color.background.brand.pressed` (color.brand.900) | 8,66:1 | ✅ |
| `color.text.error.inverted` (color.red.50) | `color.background.info` (color.blue.600) | 4,80:1 | ✅ |
| `color.text.error.inverted` (color.red.50) | `color.background.success` (color.green.700) | 4,52:1 | ✅ |
| `color.text.error.inverted` (color.red.50) | `color.background.warning` (color.orange.700) | 4,77:1 | ✅ |
| `color.text.error.inverted` (color.red.50) | `color.background.error` (color.red.700) | 5,87:1 | ✅ |
| `color.text.error.inverted` (color.red.50) | `color.background.error.hover` (color.red.800) | 7,64:1 | ✅ |
| `color.text.error.inverted` (color.red.50) | `color.background.error.pressed` (color.red.900) | 9,16:1 | ✅ |

### `border-on-light`

Los bordes de los controles y el anillo de foco, sobre todos los fondos claros. color.border.neutral queda fuera porque es decorativo (tarjetas y separadores). Tipo interfaz, mínimo 3:1.

| Color | Fondo | Contraste | ¿Pasa? |
| --- | --- | ---: | :---: |
| `color.border.neutral.strong` (color.gray.500) | `color.background.neutral` (color.gray.50) | 4,63:1 | ✅ |
| `color.border.neutral.strong` (color.gray.500) | `color.background.neutral.subtle` (color.gray.100) | 4,39:1 | ✅ |
| `color.border.neutral.strong` (color.gray.500) | `color.background.neutral.strong` (color.gray.200) | 3,91:1 | ✅ |
| `color.border.neutral.strong` (color.gray.500) | `color.background.neutral.hover` (color.gray.100) | 4,39:1 | ✅ |
| `color.border.neutral.strong` (color.gray.500) | `color.background.neutral.pressed` (color.gray.200) | 3,91:1 | ✅ |
| `color.border.neutral.strong` (color.gray.500) | `color.background.brand.subtle` (color.brand.50) | 4,54:1 | ✅ |
| `color.border.neutral.strong` (color.gray.500) | `color.background.info.subtle` (color.blue.50) | 4,44:1 | ✅ |
| `color.border.neutral.strong` (color.gray.500) | `color.background.success.subtle` (color.green.50) | 4,62:1 | ✅ |
| `color.border.neutral.strong` (color.gray.500) | `color.background.warning.subtle` (color.orange.50) | 4,56:1 | ✅ |
| `color.border.neutral.strong` (color.gray.500) | `color.background.error.subtle` (color.red.50) | 4,42:1 | ✅ |
| `color.border.brand` (color.brand.600) | `color.background.neutral` (color.gray.50) | 3,85:1 | ✅ |
| `color.border.brand` (color.brand.600) | `color.background.neutral.subtle` (color.gray.100) | 3,65:1 | ✅ |
| `color.border.brand` (color.brand.600) | `color.background.neutral.strong` (color.gray.200) | 3,25:1 | ✅ |
| `color.border.brand` (color.brand.600) | `color.background.neutral.hover` (color.gray.100) | 3,65:1 | ✅ |
| `color.border.brand` (color.brand.600) | `color.background.neutral.pressed` (color.gray.200) | 3,25:1 | ✅ |
| `color.border.brand` (color.brand.600) | `color.background.brand.subtle` (color.brand.50) | 3,77:1 | ✅ |
| `color.border.brand` (color.brand.600) | `color.background.info.subtle` (color.blue.50) | 3,70:1 | ✅ |
| `color.border.brand` (color.brand.600) | `color.background.success.subtle` (color.green.50) | 3,84:1 | ✅ |
| `color.border.brand` (color.brand.600) | `color.background.warning.subtle` (color.orange.50) | 3,79:1 | ✅ |
| `color.border.brand` (color.brand.600) | `color.background.error.subtle` (color.red.50) | 3,68:1 | ✅ |
| `color.border.info` (color.blue.600) | `color.background.neutral` (color.gray.50) | 5,02:1 | ✅ |
| `color.border.info` (color.blue.600) | `color.background.neutral.subtle` (color.gray.100) | 4,77:1 | ✅ |
| `color.border.info` (color.blue.600) | `color.background.neutral.strong` (color.gray.200) | 4,24:1 | ✅ |
| `color.border.info` (color.blue.600) | `color.background.neutral.hover` (color.gray.100) | 4,77:1 | ✅ |
| `color.border.info` (color.blue.600) | `color.background.neutral.pressed` (color.gray.200) | 4,24:1 | ✅ |
| `color.border.info` (color.blue.600) | `color.background.brand.subtle` (color.brand.50) | 4,92:1 | ✅ |
| `color.border.info` (color.blue.600) | `color.background.info.subtle` (color.blue.50) | 4,82:1 | ✅ |
| `color.border.info` (color.blue.600) | `color.background.success.subtle` (color.green.50) | 5,01:1 | ✅ |
| `color.border.info` (color.blue.600) | `color.background.warning.subtle` (color.orange.50) | 4,94:1 | ✅ |
| `color.border.info` (color.blue.600) | `color.background.error.subtle` (color.red.50) | 4,80:1 | ✅ |
| `color.border.success` (color.green.600) | `color.background.neutral` (color.gray.50) | 3,08:1 | ✅ |
| `color.border.success` (color.green.600) | `color.background.neutral.subtle` (color.gray.100) | 2,92:1 | ❌ |
| `color.border.success` (color.green.600) | `color.background.neutral.strong` (color.gray.200) | 2,60:1 | ❌ |
| `color.border.success` (color.green.600) | `color.background.neutral.hover` (color.gray.100) | 2,92:1 | ❌ |
| `color.border.success` (color.green.600) | `color.background.neutral.pressed` (color.gray.200) | 2,60:1 | ❌ |
| `color.border.success` (color.green.600) | `color.background.brand.subtle` (color.brand.50) | 3,02:1 | ✅ |
| `color.border.success` (color.green.600) | `color.background.info.subtle` (color.blue.50) | 2,96:1 | ❌ |
| `color.border.success` (color.green.600) | `color.background.success.subtle` (color.green.50) | 3,08:1 | ✅ |
| `color.border.success` (color.green.600) | `color.background.warning.subtle` (color.orange.50) | 3,03:1 | ✅ |
| `color.border.success` (color.green.600) | `color.background.error.subtle` (color.red.50) | 2,94:1 | ❌ |
| `color.border.warning` (color.orange.600) | `color.background.neutral` (color.gray.50) | 3,44:1 | ✅ |
| `color.border.warning` (color.orange.600) | `color.background.neutral.subtle` (color.gray.100) | 3,27:1 | ✅ |
| `color.border.warning` (color.orange.600) | `color.background.neutral.strong` (color.gray.200) | 2,91:1 | ❌ |
| `color.border.warning` (color.orange.600) | `color.background.neutral.hover` (color.gray.100) | 3,27:1 | ✅ |
| `color.border.warning` (color.orange.600) | `color.background.neutral.pressed` (color.gray.200) | 2,91:1 | ❌ |
| `color.border.warning` (color.orange.600) | `color.background.brand.subtle` (color.brand.50) | 3,38:1 | ✅ |
| `color.border.warning` (color.orange.600) | `color.background.info.subtle` (color.blue.50) | 3,31:1 | ✅ |
| `color.border.warning` (color.orange.600) | `color.background.success.subtle` (color.green.50) | 3,44:1 | ✅ |
| `color.border.warning` (color.orange.600) | `color.background.warning.subtle` (color.orange.50) | 3,39:1 | ✅ |
| `color.border.warning` (color.orange.600) | `color.background.error.subtle` (color.red.50) | 3,29:1 | ✅ |
| `color.border.error` (color.red.600) | `color.background.neutral` (color.gray.50) | 4,56:1 | ✅ |
| `color.border.error` (color.red.600) | `color.background.neutral.subtle` (color.gray.100) | 4,33:1 | ✅ |
| `color.border.error` (color.red.600) | `color.background.neutral.strong` (color.gray.200) | 3,85:1 | ✅ |
| `color.border.error` (color.red.600) | `color.background.neutral.hover` (color.gray.100) | 4,33:1 | ✅ |
| `color.border.error` (color.red.600) | `color.background.neutral.pressed` (color.gray.200) | 3,85:1 | ✅ |
| `color.border.error` (color.red.600) | `color.background.brand.subtle` (color.brand.50) | 4,47:1 | ✅ |
| `color.border.error` (color.red.600) | `color.background.info.subtle` (color.blue.50) | 4,38:1 | ✅ |
| `color.border.error` (color.red.600) | `color.background.success.subtle` (color.green.50) | 4,56:1 | ✅ |
| `color.border.error` (color.red.600) | `color.background.warning.subtle` (color.orange.50) | 4,49:1 | ✅ |
| `color.border.error` (color.red.600) | `color.background.error.subtle` (color.red.50) | 4,36:1 | ✅ |
| `color.border.focus` (color.brand.600) | `color.background.neutral` (color.gray.50) | 3,85:1 | ✅ |
| `color.border.focus` (color.brand.600) | `color.background.neutral.subtle` (color.gray.100) | 3,65:1 | ✅ |
| `color.border.focus` (color.brand.600) | `color.background.neutral.strong` (color.gray.200) | 3,25:1 | ✅ |
| `color.border.focus` (color.brand.600) | `color.background.neutral.hover` (color.gray.100) | 3,65:1 | ✅ |
| `color.border.focus` (color.brand.600) | `color.background.neutral.pressed` (color.gray.200) | 3,25:1 | ✅ |
| `color.border.focus` (color.brand.600) | `color.background.brand.subtle` (color.brand.50) | 3,77:1 | ✅ |
| `color.border.focus` (color.brand.600) | `color.background.info.subtle` (color.blue.50) | 3,70:1 | ✅ |
| `color.border.focus` (color.brand.600) | `color.background.success.subtle` (color.green.50) | 3,84:1 | ✅ |
| `color.border.focus` (color.brand.600) | `color.background.warning.subtle` (color.orange.50) | 3,79:1 | ✅ |
| `color.border.focus` (color.brand.600) | `color.background.error.subtle` (color.red.50) | 3,68:1 | ✅ |

### `icon-on-light`

Todo color.icon que no sea inverted, sobre todos los fondos claros. Tipo interfaz, mínimo 3:1.

| Color | Fondo | Contraste | ¿Pasa? |
| --- | --- | ---: | :---: |
| `color.icon.neutral` (color.gray.700) | `color.background.neutral` (color.gray.50) | 9,86:1 | ✅ |
| `color.icon.neutral` (color.gray.700) | `color.background.neutral.subtle` (color.gray.100) | 9,36:1 | ✅ |
| `color.icon.neutral` (color.gray.700) | `color.background.neutral.strong` (color.gray.200) | 8,32:1 | ✅ |
| `color.icon.neutral` (color.gray.700) | `color.background.neutral.hover` (color.gray.100) | 9,36:1 | ✅ |
| `color.icon.neutral` (color.gray.700) | `color.background.neutral.pressed` (color.gray.200) | 8,32:1 | ✅ |
| `color.icon.neutral` (color.gray.700) | `color.background.brand.subtle` (color.brand.50) | 9,67:1 | ✅ |
| `color.icon.neutral` (color.gray.700) | `color.background.info.subtle` (color.blue.50) | 9,47:1 | ✅ |
| `color.icon.neutral` (color.gray.700) | `color.background.success.subtle` (color.green.50) | 9,84:1 | ✅ |
| `color.icon.neutral` (color.gray.700) | `color.background.warning.subtle` (color.orange.50) | 9,71:1 | ✅ |
| `color.icon.neutral` (color.gray.700) | `color.background.error.subtle` (color.red.50) | 9,42:1 | ✅ |
| `color.icon.neutral.subtle` (color.gray.500) | `color.background.neutral` (color.gray.50) | 4,63:1 | ✅ |
| `color.icon.neutral.subtle` (color.gray.500) | `color.background.neutral.subtle` (color.gray.100) | 4,39:1 | ✅ |
| `color.icon.neutral.subtle` (color.gray.500) | `color.background.neutral.strong` (color.gray.200) | 3,91:1 | ✅ |
| `color.icon.neutral.subtle` (color.gray.500) | `color.background.neutral.hover` (color.gray.100) | 4,39:1 | ✅ |
| `color.icon.neutral.subtle` (color.gray.500) | `color.background.neutral.pressed` (color.gray.200) | 3,91:1 | ✅ |
| `color.icon.neutral.subtle` (color.gray.500) | `color.background.brand.subtle` (color.brand.50) | 4,54:1 | ✅ |
| `color.icon.neutral.subtle` (color.gray.500) | `color.background.info.subtle` (color.blue.50) | 4,44:1 | ✅ |
| `color.icon.neutral.subtle` (color.gray.500) | `color.background.success.subtle` (color.green.50) | 4,62:1 | ✅ |
| `color.icon.neutral.subtle` (color.gray.500) | `color.background.warning.subtle` (color.orange.50) | 4,56:1 | ✅ |
| `color.icon.neutral.subtle` (color.gray.500) | `color.background.error.subtle` (color.red.50) | 4,42:1 | ✅ |
| `color.icon.brand` (color.brand.600) | `color.background.neutral` (color.gray.50) | 3,85:1 | ✅ |
| `color.icon.brand` (color.brand.600) | `color.background.neutral.subtle` (color.gray.100) | 3,65:1 | ✅ |
| `color.icon.brand` (color.brand.600) | `color.background.neutral.strong` (color.gray.200) | 3,25:1 | ✅ |
| `color.icon.brand` (color.brand.600) | `color.background.neutral.hover` (color.gray.100) | 3,65:1 | ✅ |
| `color.icon.brand` (color.brand.600) | `color.background.neutral.pressed` (color.gray.200) | 3,25:1 | ✅ |
| `color.icon.brand` (color.brand.600) | `color.background.brand.subtle` (color.brand.50) | 3,77:1 | ✅ |
| `color.icon.brand` (color.brand.600) | `color.background.info.subtle` (color.blue.50) | 3,70:1 | ✅ |
| `color.icon.brand` (color.brand.600) | `color.background.success.subtle` (color.green.50) | 3,84:1 | ✅ |
| `color.icon.brand` (color.brand.600) | `color.background.warning.subtle` (color.orange.50) | 3,79:1 | ✅ |
| `color.icon.brand` (color.brand.600) | `color.background.error.subtle` (color.red.50) | 3,68:1 | ✅ |
| `color.icon.info` (color.blue.600) | `color.background.neutral` (color.gray.50) | 5,02:1 | ✅ |
| `color.icon.info` (color.blue.600) | `color.background.neutral.subtle` (color.gray.100) | 4,77:1 | ✅ |
| `color.icon.info` (color.blue.600) | `color.background.neutral.strong` (color.gray.200) | 4,24:1 | ✅ |
| `color.icon.info` (color.blue.600) | `color.background.neutral.hover` (color.gray.100) | 4,77:1 | ✅ |
| `color.icon.info` (color.blue.600) | `color.background.neutral.pressed` (color.gray.200) | 4,24:1 | ✅ |
| `color.icon.info` (color.blue.600) | `color.background.brand.subtle` (color.brand.50) | 4,92:1 | ✅ |
| `color.icon.info` (color.blue.600) | `color.background.info.subtle` (color.blue.50) | 4,82:1 | ✅ |
| `color.icon.info` (color.blue.600) | `color.background.success.subtle` (color.green.50) | 5,01:1 | ✅ |
| `color.icon.info` (color.blue.600) | `color.background.warning.subtle` (color.orange.50) | 4,94:1 | ✅ |
| `color.icon.info` (color.blue.600) | `color.background.error.subtle` (color.red.50) | 4,80:1 | ✅ |
| `color.icon.success` (color.green.600) | `color.background.neutral` (color.gray.50) | 3,08:1 | ✅ |
| `color.icon.success` (color.green.600) | `color.background.neutral.subtle` (color.gray.100) | 2,92:1 | ❌ |
| `color.icon.success` (color.green.600) | `color.background.neutral.strong` (color.gray.200) | 2,60:1 | ❌ |
| `color.icon.success` (color.green.600) | `color.background.neutral.hover` (color.gray.100) | 2,92:1 | ❌ |
| `color.icon.success` (color.green.600) | `color.background.neutral.pressed` (color.gray.200) | 2,60:1 | ❌ |
| `color.icon.success` (color.green.600) | `color.background.brand.subtle` (color.brand.50) | 3,02:1 | ✅ |
| `color.icon.success` (color.green.600) | `color.background.info.subtle` (color.blue.50) | 2,96:1 | ❌ |
| `color.icon.success` (color.green.600) | `color.background.success.subtle` (color.green.50) | 3,08:1 | ✅ |
| `color.icon.success` (color.green.600) | `color.background.warning.subtle` (color.orange.50) | 3,03:1 | ✅ |
| `color.icon.success` (color.green.600) | `color.background.error.subtle` (color.red.50) | 2,94:1 | ❌ |
| `color.icon.warning` (color.orange.600) | `color.background.neutral` (color.gray.50) | 3,44:1 | ✅ |
| `color.icon.warning` (color.orange.600) | `color.background.neutral.subtle` (color.gray.100) | 3,27:1 | ✅ |
| `color.icon.warning` (color.orange.600) | `color.background.neutral.strong` (color.gray.200) | 2,91:1 | ❌ |
| `color.icon.warning` (color.orange.600) | `color.background.neutral.hover` (color.gray.100) | 3,27:1 | ✅ |
| `color.icon.warning` (color.orange.600) | `color.background.neutral.pressed` (color.gray.200) | 2,91:1 | ❌ |
| `color.icon.warning` (color.orange.600) | `color.background.brand.subtle` (color.brand.50) | 3,38:1 | ✅ |
| `color.icon.warning` (color.orange.600) | `color.background.info.subtle` (color.blue.50) | 3,31:1 | ✅ |
| `color.icon.warning` (color.orange.600) | `color.background.success.subtle` (color.green.50) | 3,44:1 | ✅ |
| `color.icon.warning` (color.orange.600) | `color.background.warning.subtle` (color.orange.50) | 3,39:1 | ✅ |
| `color.icon.warning` (color.orange.600) | `color.background.error.subtle` (color.red.50) | 3,29:1 | ✅ |
| `color.icon.error` (color.red.600) | `color.background.neutral` (color.gray.50) | 4,56:1 | ✅ |
| `color.icon.error` (color.red.600) | `color.background.neutral.subtle` (color.gray.100) | 4,33:1 | ✅ |
| `color.icon.error` (color.red.600) | `color.background.neutral.strong` (color.gray.200) | 3,85:1 | ✅ |
| `color.icon.error` (color.red.600) | `color.background.neutral.hover` (color.gray.100) | 4,33:1 | ✅ |
| `color.icon.error` (color.red.600) | `color.background.neutral.pressed` (color.gray.200) | 3,85:1 | ✅ |
| `color.icon.error` (color.red.600) | `color.background.brand.subtle` (color.brand.50) | 4,47:1 | ✅ |
| `color.icon.error` (color.red.600) | `color.background.info.subtle` (color.blue.50) | 4,38:1 | ✅ |
| `color.icon.error` (color.red.600) | `color.background.success.subtle` (color.green.50) | 4,56:1 | ✅ |
| `color.icon.error` (color.red.600) | `color.background.warning.subtle` (color.orange.50) | 4,49:1 | ✅ |
| `color.icon.error` (color.red.600) | `color.background.error.subtle` (color.red.50) | 4,36:1 | ✅ |

### `icon-inverted-on-strong`

Todo color.icon que termine en inverted, sobre todos los fondos fuertes. Tipo interfaz, mínimo 3:1.

| Color | Fondo | Contraste | ¿Pasa? |
| --- | --- | ---: | :---: |
| `color.icon.neutral.inverted` (color.gray.50) | `color.background.neutral.inverted` (color.gray.900) | 16,98:1 | ✅ |
| `color.icon.neutral.inverted` (color.gray.50) | `color.background.brand` (color.brand.700) | 5,60:1 | ✅ |
| `color.icon.neutral.inverted` (color.gray.50) | `color.background.brand.hover` (color.brand.800) | 7,19:1 | ✅ |
| `color.icon.neutral.inverted` (color.gray.50) | `color.background.brand.pressed` (color.brand.900) | 9,07:1 | ✅ |
| `color.icon.neutral.inverted` (color.gray.50) | `color.background.info` (color.blue.600) | 5,02:1 | ✅ |
| `color.icon.neutral.inverted` (color.gray.50) | `color.background.success` (color.green.700) | 4,73:1 | ✅ |
| `color.icon.neutral.inverted` (color.gray.50) | `color.background.warning` (color.orange.700) | 5,00:1 | ✅ |
| `color.icon.neutral.inverted` (color.gray.50) | `color.background.error` (color.red.700) | 6,14:1 | ✅ |
| `color.icon.neutral.inverted` (color.gray.50) | `color.background.error.hover` (color.red.800) | 8,00:1 | ✅ |
| `color.icon.neutral.inverted` (color.gray.50) | `color.background.error.pressed` (color.red.900) | 9,59:1 | ✅ |
| `color.icon.brand.inverted` (color.brand.50) | `color.background.neutral.inverted` (color.gray.900) | 16,65:1 | ✅ |
| `color.icon.brand.inverted` (color.brand.50) | `color.background.brand` (color.brand.700) | 5,49:1 | ✅ |
| `color.icon.brand.inverted` (color.brand.50) | `color.background.brand.hover` (color.brand.800) | 7,05:1 | ✅ |
| `color.icon.brand.inverted` (color.brand.50) | `color.background.brand.pressed` (color.brand.900) | 8,89:1 | ✅ |
| `color.icon.brand.inverted` (color.brand.50) | `color.background.info` (color.blue.600) | 4,92:1 | ✅ |
| `color.icon.brand.inverted` (color.brand.50) | `color.background.success` (color.green.700) | 4,64:1 | ✅ |
| `color.icon.brand.inverted` (color.brand.50) | `color.background.warning` (color.orange.700) | 4,90:1 | ✅ |
| `color.icon.brand.inverted` (color.brand.50) | `color.background.error` (color.red.700) | 6,02:1 | ✅ |
| `color.icon.brand.inverted` (color.brand.50) | `color.background.error.hover` (color.red.800) | 7,84:1 | ✅ |
| `color.icon.brand.inverted` (color.brand.50) | `color.background.error.pressed` (color.red.900) | 9,40:1 | ✅ |
| `color.icon.info.inverted` (color.blue.50) | `color.background.neutral.inverted` (color.gray.900) | 16,31:1 | ✅ |
| `color.icon.info.inverted` (color.blue.50) | `color.background.brand` (color.brand.700) | 5,38:1 | ✅ |
| `color.icon.info.inverted` (color.blue.50) | `color.background.brand.hover` (color.brand.800) | 6,90:1 | ✅ |
| `color.icon.info.inverted` (color.blue.50) | `color.background.brand.pressed` (color.brand.900) | 8,71:1 | ✅ |
| `color.icon.info.inverted` (color.blue.50) | `color.background.info` (color.blue.600) | 4,82:1 | ✅ |
| `color.icon.info.inverted` (color.blue.50) | `color.background.success` (color.green.700) | 4,54:1 | ✅ |
| `color.icon.info.inverted` (color.blue.50) | `color.background.warning` (color.orange.700) | 4,80:1 | ✅ |
| `color.icon.info.inverted` (color.blue.50) | `color.background.error` (color.red.700) | 5,90:1 | ✅ |
| `color.icon.info.inverted` (color.blue.50) | `color.background.error.hover` (color.red.800) | 7,68:1 | ✅ |
| `color.icon.info.inverted` (color.blue.50) | `color.background.error.pressed` (color.red.900) | 9,21:1 | ✅ |
| `color.icon.success.inverted` (color.green.50) | `color.background.neutral.inverted` (color.gray.900) | 16,95:1 | ✅ |
| `color.icon.success.inverted` (color.green.50) | `color.background.brand` (color.brand.700) | 5,59:1 | ✅ |
| `color.icon.success.inverted` (color.green.50) | `color.background.brand.hover` (color.brand.800) | 7,18:1 | ✅ |
| `color.icon.success.inverted` (color.green.50) | `color.background.brand.pressed` (color.brand.900) | 9,05:1 | ✅ |
| `color.icon.success.inverted` (color.green.50) | `color.background.info` (color.blue.600) | 5,01:1 | ✅ |
| `color.icon.success.inverted` (color.green.50) | `color.background.success` (color.green.700) | 4,72:1 | ✅ |
| `color.icon.success.inverted` (color.green.50) | `color.background.warning` (color.orange.700) | 4,99:1 | ✅ |
| `color.icon.success.inverted` (color.green.50) | `color.background.error` (color.red.700) | 6,13:1 | ✅ |
| `color.icon.success.inverted` (color.green.50) | `color.background.error.hover` (color.red.800) | 7,98:1 | ✅ |
| `color.icon.success.inverted` (color.green.50) | `color.background.error.pressed` (color.red.900) | 9,58:1 | ✅ |
| `color.icon.warning.inverted` (color.orange.50) | `color.background.neutral.inverted` (color.gray.900) | 16,71:1 | ✅ |
| `color.icon.warning.inverted` (color.orange.50) | `color.background.brand` (color.brand.700) | 5,52:1 | ✅ |
| `color.icon.warning.inverted` (color.orange.50) | `color.background.brand.hover` (color.brand.800) | 7,07:1 | ✅ |
| `color.icon.warning.inverted` (color.orange.50) | `color.background.brand.pressed` (color.brand.900) | 8,93:1 | ✅ |
| `color.icon.warning.inverted` (color.orange.50) | `color.background.info` (color.blue.600) | 4,94:1 | ✅ |
| `color.icon.warning.inverted` (color.orange.50) | `color.background.success` (color.green.700) | 4,66:1 | ✅ |
| `color.icon.warning.inverted` (color.orange.50) | `color.background.warning` (color.orange.700) | 4,92:1 | ✅ |
| `color.icon.warning.inverted` (color.orange.50) | `color.background.error` (color.red.700) | 6,05:1 | ✅ |
| `color.icon.warning.inverted` (color.orange.50) | `color.background.error.hover` (color.red.800) | 7,87:1 | ✅ |
| `color.icon.warning.inverted` (color.orange.50) | `color.background.error.pressed` (color.red.900) | 9,44:1 | ✅ |
| `color.icon.error.inverted` (color.red.50) | `color.background.neutral.inverted` (color.gray.900) | 16,22:1 | ✅ |
| `color.icon.error.inverted` (color.red.50) | `color.background.brand` (color.brand.700) | 5,35:1 | ✅ |
| `color.icon.error.inverted` (color.red.50) | `color.background.brand.hover` (color.brand.800) | 6,87:1 | ✅ |
| `color.icon.error.inverted` (color.red.50) | `color.background.brand.pressed` (color.brand.900) | 8,66:1 | ✅ |
| `color.icon.error.inverted` (color.red.50) | `color.background.info` (color.blue.600) | 4,80:1 | ✅ |
| `color.icon.error.inverted` (color.red.50) | `color.background.success` (color.green.700) | 4,52:1 | ✅ |
| `color.icon.error.inverted` (color.red.50) | `color.background.warning` (color.orange.700) | 4,77:1 | ✅ |
| `color.icon.error.inverted` (color.red.50) | `color.background.error` (color.red.700) | 5,87:1 | ✅ |
| `color.icon.error.inverted` (color.red.50) | `color.background.error.hover` (color.red.800) | 7,64:1 | ✅ |
| `color.icon.error.inverted` (color.red.50) | `color.background.error.pressed` (color.red.900) | 9,16:1 | ✅ |
