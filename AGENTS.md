# AGENTS.md

## Inicio rápido

- **No hay `package.json` raíz** — cada semana tiene proyectos independientes en `bootcamp/week-XX-*/3-proyecto/starter/` y ejercicios en `bootcamp/week-XX-*/2-practicas/ejercicio-XX/starter/`.
- Siempre `cd` al `starter/` correspondiente antes de cualquier comando.
- Solo **`pnpm`** como gestor de paquetes — nunca npm ni yarn.
- `pnpm install && pnpm start`

## Convenciones clave

- Tipo de retorno de componentes: **`React.JSX.Element`** (no `JSX.Element` ni `React.ReactNode`).
- TypeScript **estricto**, tipos explícitos en todas las props y retornos.
- Versiones **exactas** (pineadas) — nunca `^`, `~` o `*`.
- **Código en inglés**, documentación y comentarios educativos en español.
- Solo **`StyleSheet.create`** — nada de estilos inline (`style={{}}`).
- Tema oscuro (#0d1117), sin degradados, fuentes sans-serif, SVG para diagramas (nunca ASCII art).

## Ejercicios vs Proyectos

- **Ejercicios** (`2-practicas/ejercicio-XX/`): código pre-escrito y **comentado** — el estudiante **descomenta** para aprender. **NO** llevan TODOs.
- **Proyectos** (`3-proyecto/`): código base con **TODOs** — el estudiante implementa desde cero.

## Dominios únicos (anti-copia)

Cada aprendiz recibe un dominio único (Biblioteca, Farmacia, Gimnasio, Restaurante, etc.). Las instrucciones y el código starter de los proyectos deben ser **genéricos** y adaptables a cualquier dominio.

## Directorios `solution/`

Gitignored (`**/solution/`). Son visibles solo para instructores.

## Especificación completa

La guía canónica para asistentes de IA está en [`.github/copilot-instructions.md`](.github/copilot-instructions.md) (761 líneas). Este archivo es solo una referencia rápida.
