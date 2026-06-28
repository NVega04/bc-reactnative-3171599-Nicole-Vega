# Proyecto Semana 06 — Formularios con React Hook Form + Zod

## 🎯 Objetivo

Implementar formularios Create y Edit con validación Zod aplicados a tu **dominio asignado**. Cada aprendiz trabaja sobre un contexto diferente para garantizar implementaciones originales.

## 📋 Tu Dominio Asignado

**Dominio**: **Construimos SAS** — Empresa de construcción de obras civiles.

Entidad principal: **Proyecto** (obra). Cada proyecto tiene nombre, ubicación y presupuesto.

> 📌 Tu implementación debe ser coherente con tu dominio. No copies implementaciones de otros aprendices.

## 💡 Ejemplos de Adaptación por Dominio

| Dominio | Campos del formulario | Validaciones |
|---------|----------------------|-------------|
| Biblioteca | Título, autor, ISBN, páginas | ISBN 13 chars, páginas > 0 |
| Farmacia | Nombre, precio, stock | Precio > 0, stock entero ≥ 0 |
| Gimnasio | Nombre miembro, email, plan | Email válido, plan enum |
| Restaurante | Nombre platillo, precio, categoría | Precio > 0, categoría requerida |
| Hotel | Nombre habitación, precio/noche, capacidad | Precio > 0, capacidad 1-10 |
| **Construimos SAS** | **Nombre proyecto, ubicación, presupuesto** | **Presupuesto > 0, campos requeridos** |

## 🗂️ Estructura del Starter

```
starter/
├── App.tsx                          — QueryClientProvider + NavigationContainer
├── app.json
├── package.json
├── tsconfig.json
└── src/
    ├── navigation/
    │   ├── types.ts                 — RootStackParamList
    │   └── RootNavigator.tsx        — Stack: Home, Create, Edit
    ├── schemas/
    │   └── projectSchema.ts         — z.object + ProjectFormData
    ├── components/
    │   └── FormField.tsx            — Controller + TextInput + error
    ├── screens/
    │   ├── HomeScreen.tsx           — lista de proyectos con TanStack Query
    │   ├── CreateScreen.tsx         — formulario para crear proyecto
    │   └── EditScreen.tsx           — formulario para editar proyecto con defaultValues
    ├── hooks/
    │   └── useProjects.ts           — useProjects, useCreateProject, useUpdateProject
    ├── services/
    │   └── api.ts                   — Axios instance
    ├── types/
    │   └── index.ts                 — Project, CreateProjectPayload, UpdateProjectPayload
    └── theme/
        └── index.ts
```

## ✅ Requisitos Funcionales

1. **`FormField` genérico**: componente que encapsule `Controller` + `TextInput` + mensaje de error. Reutilizado en Create y Edit.  
2. **`CreateScreen`**: formulario con 3 campos (nombre, ubicación, presupuesto), validación Zod, mutations con TanStack Query (`useCreateProject`). Navega atrás en `onSuccess`.  
3. **`EditScreen`**: mismo formulario pero con `defaultValues` cargados desde `useProjectById`. Usa `reset()` en `useEffect` cuando lleguen los datos.  
4. **Validación activa**: errores visibles bajo cada campo incorrecto al intentar enviar.  
5. **Estado de carga**: botón deshabilitado y spinner durante `isSubmitting`.

## 🚀 Cómo ejecutar

```bash
cd starter
pnpm install
pnpm start
```

## 🛠️ Entregables

1. App funcional en simulador iOS y/o Android
2. Código adaptado a tu dominio (nombre de campos, validaciones coherentes con construcción)
3. `FormField` reutilizado en ambas pantallas

## 📊 Criterios de Evaluación

Ver [../../rubrica-evaluacion.md](../../rubrica-evaluacion.md)
