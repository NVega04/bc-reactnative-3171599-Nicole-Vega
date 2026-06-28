# Construimos SAS — Semana 04: Estado Global con Zustand

## 🎯 Objetivo

App de **catálogo de materiales de construcción** con **navegación Tab + Stack** y **estado global Zustand**. La segunda pestaña muestra el pedido de materiales cuyo estado proviene de un store Zustand compartido con la pantalla principal.

---

## 🏗️ Dominio: Construimos SAS

**Construimos SAS** es una empresa constructora que ofrece un catálogo de materiales para obras civiles. La app permite:

1. Explorar el catálogo de materiales (cemento, acero, ladrillos, arena, pintura, tubería, herramientas, impermeabilizantes)
2. Ver el detalle de cada material con ficha técnica (precio, unidad, stock, categoría)
3. Agregar materiales a un pedido
4. Visualizar el pedido con total acumulado y gestionar sus ítems

| Elemento | Implementación |
|---|---|
| Pestaña Materiales | Catálogo de materiales de construcción |
| Store Zustand | `useOrderStore` (pedido) |
| Pestaña Pedido | Materiales agregados al pedido con total |

---

## 🗂️ Estructura del Proyecto

```
starter/
├── App.tsx
├── app.json
├── package.json
├── tsconfig.json
└── src/
    ├── navigation/
    │   ├── RootNavigator.tsx    ← Tab (Materiales + Pedido) con Stack anidado
    │   └── types.ts             ← RootTabParamList, HomeStackParamList
    ├── screens/
    │   ├── HomeScreen.tsx       ← Catálogo de materiales con precio y categoría
    │   ├── DetailScreen.tsx     ← Detalle + ficha técnica + botón "Agregar al pedido"
    │   └── SavedScreen.tsx      ← Pedido con lista, total y opción de limpiar
    ├── stores/
    │   └── savedStore.ts        ← useOrderStore (addToOrder, removeFromOrder, clearOrder)
    ├── data/
    │   └── mockData.ts          ← MATERIALS: 8 materiales de construcción
    ├── types/
    │   └── index.ts             ← Interface Material (price, category, unit, stock)
    └── theme/
        └── index.ts
```

---

## ✅ Requisitos Funcionales

1. **Tab Navigator** con dos pestañas: `Materiales` y `Pedido`
2. **Stack anidado en Materiales**: catálogo → detalle con params tipados
3. **Store Zustand del pedido**: `addToOrder`, `removeFromOrder`, `clearOrder`, `isMaterialInOrder`
4. **Badge en tab** con conteo en tiempo real desde el store (sin prop drilling)
5. **Detalle** muestra botón "Agregar al pedido" / "En pedido" que lee y escribe el store
6. **Total del pedido** calculado en la pestaña Pedido

### Requisitos de Código

- Creado con `create<OrderStore>()` sin `any`
- Selectores específicos (no `useOrderStore()` sin selector)
- 4 acciones en el store: agregar, eliminar, limpiar, verificar existencia
- TypeScript sin errores de compilación
- Variables y código en inglés, comentarios en español

---

## 🚀 Cómo ejecutar

```bash
cd starter
pnpm install
pnpm start
```

---

## 🛠️ Entregables

1. App con Tab + Stack funcional y estado Zustand compartido entre pestañas
2. Badge en el tab bar actualizado en tiempo real
3. TypeScript sin errores, sin `any`
4. Código y datos adaptados al dominio de construcción (Construimos SAS)
5. Capturas de pantalla de Catálogo, Detalle y Pedido

---

## 📊 Criterios de Evaluación

Ver [rubrica-evaluacion.md](../../rubrica-evaluacion.md) — sección **Producto 📦 (30%)**
