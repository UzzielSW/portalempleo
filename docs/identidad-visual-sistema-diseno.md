# Identidad visual y sistema de diseño

**Producto:** Portal de Empleo UP
**Organización:** Universidad de Panamá
**Versión:** 1.0
**Fuente visual:** landing page pública del Portal de Empleo UP

## 1. Propósito

Este documento es el contrato visual del Portal de Empleo UP. Toda vista nueva, tanto pública como de los paneles de candidato, empleador y administrador, debe reutilizar estas reglas antes de crear estilos propios.

La interfaz debe comunicar tres ideas al mismo tiempo:

- **Institucionalidad:** la Universidad de Panamá es confiable, formal y reconocible.
- **Proyección:** el portal impulsa oportunidades y crecimiento profesional.
- **Eficiencia:** buscar una vacante, publicar una oferta o revisar una postulación debe ser directo.

La personalidad visual es **institucional contemporánea**: azul universitario como base, dorado como señal de valor y progreso, tipografía geométrica para titulares, lectura amable en el contenido y fotografías reales de personas, trabajo y colaboración.

## 2. Principios de diseño

1. **La tarea manda.** Cada pantalla debe tener una acción primaria identificable en menos de cinco segundos.
2. **Jerarquía antes que decoración.** El tamaño, el peso, el espacio y el color deben explicar qué es importante.
3. **Confianza sin rigidez.** La base institucional se equilibra con fotografías, movimiento moderado y lenguaje humano.
4. **Consistencia por composición.** Los mismos tokens, estados, radios, sombras y patrones deben significar lo mismo en todos los roles.
5. **Accesibilidad desde el origen.** El foco visible, el contraste, el teclado y la adaptación móvil son requisitos de diseño, no ajustes posteriores.
6. **Contenido honesto.** Las cifras, empresas, vacantes, eventos y testimonios deben corresponder a datos reales o estar claramente marcados como demostrativos.

## 3. Sistema de color

### 3.1 Tokens de marca

Estos son los tokens actualmente usados por el landing y deben ser la referencia principal:

| Token | Hex | Uso |
|---|---|---|
| `--up-blue-dark` | `#002147` | Fondos institucionales profundos, footer y secciones de alto contraste |
| `--up-blue` | `#003876` | Acción primaria, navegación, iconos y elementos de identidad |
| `--up-blue-mid` | `#004A9F` | Variación de azul, gradientes de iconos y estados activos |
| `--up-gold` | `#C49A1A` | Acentos, botones de conversión, etiquetas y estados hover |
| `--up-gold-light` | `#E8C44D` | Texto dorado sobre fondos oscuros, foco y acentos destacados |

### 3.2 Colores de interfaz

| Token recomendado | Hex | Uso |
|---|---|---|
| `--up-ink` | `#1A2233` | Texto principal |
| `--up-heading` | `#0F172A` | Encabezados sobre fondos claros |
| `--up-muted` | `#64748B` | Texto secundario y descripciones |
| `--up-subtle` | `#94A3B8` | Metadatos, placeholders y texto de baja prioridad |
| `--up-surface` | `#FFFFFF` | Tarjetas, formularios y navegación |
| `--up-canvas` | `#F5F7FA` | Fondo general de aplicación |
| `--up-section` | `#F0F4FA` | Bandas alternas y listados |
| `--up-border` | `#E2E8F0` | Bordes estándar |
| `--up-border-soft` | `#E8EDF5` | Bordes suaves de tarjetas |
| `--up-success` | `#059669` | Éxito, remoto, confirmaciones |
| `--up-danger` | `#B42318` | Error destructivo y validación negativa |
| `--up-warning` | `#9A7A0A` | Advertencias y pasantías |

### 3.3 Reglas de uso

- El azul es el color estructural; el dorado es un acento, no un fondo dominante.
- El dorado sobre blanco debe reservarse para texto grande, iconos o superficies con suficiente contraste. Para texto pequeño usar azul, `--up-warning` o una superficie dorada clara.
- Las acciones primarias usan fondo `--up-blue` y texto blanco. En hover pueden pasar a `--up-gold`.
- No introducir nuevos azules o dorados sin actualizar esta tabla.
- No usar degradados para resolver jerarquía en formularios o paneles. El gradiente azul queda reservado para iconos destacados y recursos hero.
- Los estados de error, éxito y advertencia deben acompañarse con texto o icono; nunca depender solo del color.

## 4. Tipografía

### Familias

- **Sora:** títulos, navegación, botones, cifras, etiquetas de sección y elementos de marca. Pesos disponibles: 300, 400, 500, 600, 700 y 800.
- **DM Sans:** párrafos, formularios, tablas, metadatos y texto operativo. Pesos disponibles: 400, 500 y 600.
- **Material Symbols Outlined:** iconografía funcional. Mantener el estilo Outlined y ajustar `FILL` solo cuando el icono represente un estado seleccionado o destacado.

La carga oficial de fuentes está centralizada en el mixin `publicHead`. Las vistas no deben importar fuentes alternativas.

### Escala tipográfica

| Rol | Tamaño orientativo | Peso | Familia | Uso |
|---|---:|---:|---|---|
| Hero | `clamp(2.8rem, 6vw, 5rem)` | 800 | Sora | Solo landing o portada de una experiencia |
| H1 de página | `2rem–3rem` | 800 | Sora | Título principal de una vista |
| H2 de sección | `1.6rem–2.4rem` | 800 | Sora | Agrupar contenido |
| H3 / tarjeta | `1rem–1.25rem` | 700 | Sora | Títulos de tarjetas y módulos |
| Cuerpo | `0.9rem–1rem` | 400 | DM Sans | Lectura principal, line-height `1.6–1.7` |
| Texto operativo | `0.76rem–0.88rem` | 500–600 | DM Sans | Metadatos, estados y ayudas |
| Etiqueta | `0.62rem–0.72rem` | 700 | Sora | Mayúsculas, letter-spacing `0.1–0.2em` |

Reglas: no usar mayúsculas extensas en párrafos, no usar tamaños menores de `0.72rem` para información necesaria y no comprimir el letter-spacing de los titulares. El texto debe conservar `line-height` suficiente para lectura en móvil.

## 5. Espaciado, contenedores y composición

### Escala base

Usar múltiplos de 4 px: `4, 8, 12, 16, 24, 32, 40, 48, 64, 80`. En CSS puede expresarse como `0.25rem` a `5rem`.

- Separación interna compacta: `8–16 px`.
- Separación entre elementos de un módulo: `16–24 px`.
- Separación entre secciones: `64–80 px`.
- Padding horizontal estándar: `24 px` en desktop y `16–24 px` en móvil.
- Contenedor máximo: `1280 px`.
- Contenedor de lectura: `600–680 px`.

La estructura recomendada es una banda de sección a ancho completo con un contenedor interno limitado. No envolver una sección completa dentro de una tarjeta flotante.

### Grid y responsive

- Desktop amplio: grid de 3 o 4 columnas según densidad del contenido.
- Tablet: 2 columnas cuando la comparación siga siendo útil.
- Móvil: 1 columna, controles a ancho completo y acciones apiladas.
- Breakpoints de referencia: `640 px`, `768 px`, `900 px` y `1024 px`.
- No depender únicamente de estilos inline o de JavaScript para el layout. Las media queries deben ser la fuente principal y el script solo complementar compatibilidad existente.
- Todos los componentes deben tolerar textos largos, zoom del navegador y traducciones sin desbordarse.

## 6. Forma, bordes y elevación

### Radios

- `8 px`: controles compactos y botones operativos.
- `10–12 px`: campos, iconos de acción y superficies de formulario.
- `16 px`: tarjetas de vacantes y módulos de información.
- `20 px`: tarjetas editoriales, pasos y testimonios.
- `24 px`: módulos hero o paneles visuales destacados.
- `50%`: avatares, indicadores circulares y botones iconográficos.
- `50 px`: botones CTA de marketing o navegación prominente.

No anidar tarjetas dentro de tarjetas. Una tarjeta debe representar una unidad de información o una herramienta delimitada.

### Sombras

- Sutil: `0 2px 14px rgba(0, 0, 0, 0.04)`.
- Estándar: `0 4px 24px rgba(0, 56, 118, 0.07)`.
- Elevada: `0 10px 32px rgba(0, 56, 118, 0.12)`.

Las sombras comunican elevación e interacción; no deben reemplazar bordes o jerarquía. En interfaces densas, preferir borde y fondo antes que una sombra fuerte.

## 7. Componentes y patrones

### Navegación

- Navegación sticky de `72 px`, fondo blanco translúcido, blur moderado y borde inferior.
- Logo con icono azul de `44 px`, título Sora 800 y subtítulo dorado en mayúsculas.
- Enlace activo: texto azul y línea inferior dorada de `2 px`.
- Acción de iniciar sesión/registro: botón azul con radio píldora; hover dorado.
- En móvil se usa un botón de menú visible y el menú se convierte en una columna bajo la barra.

### Botones

Todo botón debe comunicar jerarquía:

| Variante | Apariencia | Uso |
|---|---|---|
| Primario | Azul, texto blanco, Sora 700 | Acción principal: buscar, guardar, publicar |
| Primario de conversión | Dorado, texto blanco | Registro, inscripción o CTA hero |
| Secundario | Fondo transparente, borde azul o gris | Acción complementaria |
| Ghost | Sin fondo ni borde | Acciones de baja prioridad |
| Destructivo | Rojo | Eliminar, cancelar una operación irreversible |

Usar icono cuando clarifique la acción, siempre con `aria-hidden="true"` si el texto ya la nombra. Altura mínima recomendada: `44 px` para controles táctiles. El botón no debe cambiar de tamaño al entrar en hover.

### Formularios

- Label visible y asociado al control. El placeholder no sustituye al label.
- Campo estándar de `46 px`, fondo `#F8FAFC`, borde `1.5 px` y radio `10 px`.
- Icono dentro del campo solo como apoyo visual; nunca ocultar el nombre del campo.
- Focus: borde azul y halo de `3 px` con transparencia azul.
- Error: mensaje junto al campo, borde rojo y explicación concreta de cómo corregirlo.
- Select, input y textarea deben compartir tipografía, color y tratamiento de foco.

### Tarjetas

La tarjeta estándar usa superficie blanca, borde suave, radio entre `16` y `20 px`, padding de `24 px` y sombra sutil. El contenido debe seguir este orden: identidad/título, metadatos, descripción breve y acción.

Para vacantes: icono de empresa, empresa, título, badges de modalidad o tipo, metadatos y acción de postular. Para eventos: imagen con dimensiones estables, fecha, título, descripción y acción.

### Badges y estados

Los badges son informativos y compactos, con radio píldora, tipografía de `0.7–0.75rem` y contraste suficiente. Ejemplos semánticos:

- Azul claro: nuevo o activo.
- Dorado claro: pasantía o destacado.
- Verde claro: remoto, disponible o exitoso.
- Rojo claro: error, cerrado o rechazado.
- Gris: borrador, archivado o información neutra.

### Iconos

Usar Material Symbols Outlined. Tamaños de referencia: `16 px` en metadatos, `18–20 px` en botones y `24–48 px` en bloques de identidad. Mantener una sola familia de iconos por vista y no mezclar emojis con iconos de interfaz.

## 8. Imágenes y dirección de arte

- Preferir imágenes reales de colaboración, educación, entrevistas, industria y trabajo panameño.
- Las imágenes hero deben ser relevantes para la propuesta, cubrir el contenedor y conservar `object-fit: cover`.
- Cada imagen necesita `alt` descriptivo; si es decorativa, usar `alt=''`.
- Definir siempre `width`, `height` o `aspect-ratio` para evitar saltos de layout.
- Aplicar overlays oscuros solo cuando sean necesarios para legibilidad del texto.
- Las imágenes externas deben tener una alternativa local o una estrategia de carga controlada para evitar que una dependencia externa deje una vista incompleta.

## 9. Movimiento e interacción

- Transiciones breves: `150–250 ms`, con cambios de color, sombra o desplazamiento de máximo `4–6 px`.
- El landing puede usar crossfade y zoom muy sutil en hero; las vistas operativas deben ser más calmadas.
- Toda animación repetitiva debe poder pausarse o respetar `prefers-reduced-motion: reduce`.
- Hover no puede ser la única forma de descubrir información.
- Estados mínimos de cada componente interactivo: reposo, hover, focus-visible, activo, deshabilitado, carga, éxito y error cuando aplique.

## 10. Accesibilidad y contenido

- Contraste mínimo objetivo: WCAG AA, especialmente en texto dorado y texto sobre imágenes.
- Mantener un enlace “Ir al contenido principal” en páginas públicas.
- Usar un solo H1 por vista y una jerarquía semántica sin saltos arbitrarios.
- Los controles deben funcionar con teclado y mostrar `outline` visible de `3 px` en dorado claro.
- Los mensajes de estado deben ser comprensibles sin color y anunciarse cuando el flujo lo requiera.
- Las etiquetas, botones y enlaces deben describir su destino o acción: evitar “aquí”, “ver más” sin contexto o enlaces `#` en funcionalidades reales.
- Usar español claro, inclusivo y orientado a la acción. Evitar promesas no verificadas y métricas ficticias en producción.

## 11. Arquitectura visual por tipo de página

### Páginas públicas

Usar navegación pública, hero o encabezado de página, una acción primaria clara, secciones de ancho completo y footer institucional. El tono puede ser inspiracional, pero cada bloque debe conducir a buscar, registrarse, contactar o conocer el proceso.

### Páginas de candidato

Priorizar búsqueda, filtros, estado de postulaciones y progreso del perfil. Usar fondo `--up-canvas`, tarjetas blancas y azul para navegación/acciones. Reducir decoración y mantener densidad cómoda para revisar varias vacantes.

### Páginas de empleador

Priorizar métricas, vacantes, candidatos y acciones de gestión. Usar grids comparables, estados explícitos, tablas responsivas y confirmaciones antes de acciones destructivas.

### Páginas de administrador

Priorizar control, trazabilidad y lectura rápida. Usar tablas, filtros, badges de estado y jerarquía de permisos. El dorado debe funcionar como señal de atención o estado institucional, no como decoración repetida.

## 12. Contrato de implementación

Antes de crear una vista nueva:

1. Identificar el objetivo principal y la acción primaria.
2. Elegir el tipo de página: pública, candidato, empleador o administrador.
3. Reutilizar `public-common.css`, `style.css`, los mixins Pug y los tokens `--up-*`.
4. Componer la vista con navegación, contenedor, títulos, superficies, campos y estados existentes antes de agregar CSS local.
5. Definir los estados responsive, de foco, carga, vacío, éxito y error.
6. Verificar contraste, teclado, overflow, textos largos y viewport móvil.
7. Validar que la vista no introduzca colores, tipografías, radios o sombras que contradigan este documento.

### Referencias del código actual

- Tokens, navegación y primitivas compartidas: `backend/public/css/public-common.css`.
- Estilos específicos de la portada pública: `backend/public/css/public-landing.css`.
- Reset y estilos base: `backend/public/css/style.css`.
- Carga de fuentes e iconos: `backend/views/public/components/head.pug`.
- Composición visual de referencia: `backend/views/public/index.pug`.

Cuando una regla de una vista contradiga este documento, la excepción debe ser intencional, local y explicable por la tarea de esa pantalla.