# Contexto Global del Proyecto y Reglas para Agentes

Este documento es la fuente de verdad y contexto inicial obligatorio para cualquier agente de IA que opere en el repositorio.

---

## 1. Reglas Fundamentales de Interaccion con el Usuario

Estas directivas son inmutables y tienen maxima prioridad en todas las sesiones:

   - Si se requiere informacion adicional para cumplir una tarea: **SOLICITARLA DIRECTAMENTE AL USUARIO**.
   - Jamas usar emojis en ningun mensaje, reporte, comentario de codigo o archivo generado.

---

## 2. Directivas de Herramientas Obligatorias de Terminal

Queda estrictamente prohibido el uso de comandos o scripts de PowerShell (pwsh) para tareas que puedan resolverse con las siguientes utilidades de linea de comandos. Debes priorizar su uso en todo momento:

1. **ripgrep (`rg`)**
   - Uso: Busqueda de contenido en archivos.
   - Cuando usar: Busquedas grandes en codebases y busquedas recursivas complejas.
   - Ejemplo: `rg "pattern" --type-add 'web:*.{html,css,js}' -t web`
2. **`fd`**
   - Uso: Busqueda de archivos por nombre o patron.
   - Cuando usar: Busqueda de archivos con patrones complejos y busqueda recursiva.
   - Ejemplo: `fd -e py -e js pattern src/`
3. **`trash-cli` (`trash`, `trash-r`)**
   - Uso: Eliminacion segura de archivos.
   - Cuando usar: SIEMPRE que se requiera eliminar archivos o directorios para cumplir restricciones de seguridad.
   - Ejemplo: `trash file.txt` o `trash-r directory/`
4. **`sd`**
   - Uso: Reemplazo de texto en archivos.
   - Cuando usar: Reemplazos de texto simples en multiples archivos.
   - Ejemplo: `sd 'old_pattern' 'new_pattern' file.txt`
5. **`gdu`**
   - Uso: Analisis de uso de disco.
   - Cuando usar: Analizar tamano de directorios e identificar archivos pesados.
   - Ejemplo: `gdu path/to/directory`

cualquier otro comando o herramienta de terminal que no este en esta lista y se pueda intalar mediante
scoop, hazme la observacion y te autorizo la instalacion y uso de la misma.(luego de instalarse debes agregarla a esta lista para futuras referencias).
---

## 3. Pautas de Inicio para Nuevos Chats

Al comenzar una nueva sesion, el agente debe:
1. Tomar como contexto activo este archivo (`AGENTS.md`), respetando las reglas de interaccion y herramientas obligatorias.