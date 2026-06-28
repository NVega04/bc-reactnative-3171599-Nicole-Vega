# Proyecto Semana 07 — Persistencia Local

## 🎯 Objetivo

Agregar una **capa de persistencia completa** a la app de **Construimos SAS**, una empresa de construcción que gestiona proyectos de obra con soporte offline.

1. **MMKV** — preferencias del usuario (orden de proyectos, modo compacto, filtro por estado, proyectos por página)
2. **AsyncStorage** — caché offline de la lista de proyectos (mostrar datos sin red)
3. **Expo SecureStore** — almacenar el código de acceso a obra (dato sensible del dominio)

## 📋 Dominio Asignado

**Dominio**: Construimos SAS — Gestión de proyectos de construcción

Cada proyecto de obra tiene: nombre, descripción, presupuesto (COP), ubicación, estado (`planning` | `in_progress` | `completed`) y encargado asignado.

## 🗂️ Estructura del Starter

```
starter/
├── App.tsx                      # Entry point — QueryClient + Navigation
├── app.json                     # Config Expo
├── package.json                 # Dependencias
├── tsconfig.json
└── src/
    ├── storage/
    │   └── mmkv.ts              # ✅ Instancia MMKV global — YA IMPLEMENTADO
    ├── types/
    │   └── index.ts             # Tipos del dominio: Project, ProjectsWithSource
    ├── theme/
    │   └── index.ts             # Colores, espaciado
    ├── services/
    │   └── api.ts               # Axios client + mapeo JSONPlaceholder → Project
    ├── schemas/
    │   └── itemSchema.ts        # Zod schema para crear/editar proyectos
    ├── components/
    │   └── FormField.tsx        # Componente reutilizable (de semana 06)
    ├── hooks/
    │   ├── useItems.ts          # TanStack Query + caché AsyncStorage — TODO
    │   └── usePreferences.ts   # MMKV hooks (sortOrder, compactMode, projectsPerPage, filterStatus) — TODO
    ├── navigation/
    │   ├── types.ts
    │   └── RootNavigator.tsx   # Home / Create / Settings
    └── screens/
        ├── HomeScreen.tsx       # Lista de proyectos + banner offline
        ├── CreateScreen.tsx     # Formulario de nuevo proyecto (RHF + Zod)
        └── SettingsScreen.tsx   # Preferencias MMKV + SecureStore — TODO
```

## 🚀 Cómo ejecutar

```bash
cd starter
pnpm install

# Requiere build nativo (MMKV)
npx expo run:ios       # o
npx expo run:android
```

## ✅ Requisitos Funcionales

### 1. Hook `usePreferences` (MMKV)

- [ ] Exporta 4 preferencias: `sortOrder`, `compactMode`, `projectsPerPage`, `filterStatus`
- [ ] Usa `useMMKVString` / `useMMKVBoolean` / `useMMKVNumber` (reactivos)
- [ ] Las preferencias persisten sin `async/await` y sin reiniciar la app

### 2. Caché offline en `useProjects` (AsyncStorage)

- [ ] Guarda los proyectos en caché cuando hay red exitosa
- [ ] Carga desde caché cuando la llamada de red falla
- [ ] `HomeScreen` muestra un banner "⚠️ Sin red — mostrando datos guardados localmente" cuando se usa caché

### 3. `SettingsScreen` (MMKV + SecureStore)

- [ ] Muestra switches/pickers para cada preferencia de `usePreferences`
- [ ] Persiste los cambios en tiempo real (sin botón de "Guardar")
- [ ] Incluye sección "Seguridad de obra": botón para guardar/leer el código de acceso con SecureStore
- [ ] El código de acceso NO aparece en texto plano en pantalla (solo confirmación/enmascarado)

### 4. `HomeScreen` actualizado

- [ ] Aplica `sortOrder` de `usePreferences` para ordenar los proyectos
- [ ] Aplica `compactMode` para cambiar la UI (menos info en modo compacto: oculta ubicación y presupuesto)
- [ ] Aplica `filterStatus` para filtrar proyectos por estado de obra
- [ ] Muestra proyectos cacheados con banner visible cuando offline

## 💡 Adaptación al Dominio — Construimos SAS

| Concepto | Valor |
|----------|-------|
| Entidad principal | `Project` (proyecto de obra) |
| Campos | `name`, `description`, `budget`, `location`, `status`, `managerId` |
| Preferencias MMKV | Ordenar por: nombre (A→Z), modo compacto, proyectos/página, filtrar por estado |
| Dato SecureStore | Código de acceso a obra (`site_access_code`) |

## 🛠️ Entregables

1. App funcional en simulador iOS y/o Android (requiere build nativo)
2. `usePreferences.ts` completado con mínimo 4 preferencias MMKV
3. `useItems.ts` con caché AsyncStorage y fallback offline
4. `SettingsScreen.tsx` completado con MMKV + SecureStore
5. README actualizado con descripción del dominio e implementación

## 📊 Criterios de Evaluación

Ver [rubrica-evaluacion.md](../rubrica-evaluacion.md)
