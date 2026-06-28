# Proyecto Semana 03 — React Navigation 7

## 🎯 Objetivo

Construir una app móvil con **navegación completa** usando React Navigation 7, aplicada al dominio de **construcción de obra civil**. La app permite visualizar el portafolio de proyectos de Construimos SAS, navegar al detalle de cada obra y consultar los proyectos destacados.

---

## 🏗️ Dominio: Construimos SAS

**Construimos SAS** es una empresa de construcción de obra civil que gestiona proyectos de edificaciones corporativas, centros comerciales, conjuntos residenciales, hospitales, bodegas industriales, parques urbanos, colegios e infraestructura vial.

### Pantallas del Dominio

| Pantalla | Descripción | Datos mostrados |
|---|---|---|
| **Proyectos** (Home) | Portafolio completo de obras activas y finalizadas | Nombre, categoría, ubicación, presupuesto, estado |
| **Detalle** (Detail) | Ficha completa del proyecto seleccionado | Descripción, ubicación, presupuesto, cliente, fechas, categoría |
| **Destacados** (Favorites) | Proyectos emblemáticos de la compañía | Nombre, presupuesto, ubicación, estado, categoría |

---

## 🗂️ Estructura del Proyecto

```
starter/
├── App.tsx                         ← NavigationContainer raíz
├── app.json                        ← configuración Expo
├── package.json                    ← dependencias exactas
├── tsconfig.json
└── src/
    ├── navigation/
    │   ├── RootNavigator.tsx       ← Tab + Stack anidado
    │   └── types.ts                ← RootTabParamList, HomeStackParamList
    ├── screens/
    │   ├── HomeScreen.tsx          ← lista de proyectos (FlatList)
    │   ├── DetailScreen.tsx        ← detalle con params del Stack
    │   └── FavoritesScreen.tsx     ← proyectos destacados
    ├── data/
    │   └── mockData.ts             ← datos de prueba (8 proyectos de construcción)
    ├── types/
    │   └── index.ts                ← interface Project, ProjectStatus
    └── theme/
        └── index.ts                ← COLORS, TYPOGRAPHY, SPACING (acento ámbar)
```

---

## ✅ Requisitos Funcionales

1. **Tab Navigator** con dos pestañas: `Proyectos` y `Destacados`
2. **Stack anidado en Proyectos**: navegar de lista (`HomeList`) a detalle (`HomeDetail`)
3. **Params tipados**: pasar `id`, `name`, `description`, `location`, `budget`, `status`, `startDate`, `endDate`, `client` y `category` al detalle
4. **Iconos en el Tab Bar** usando `@expo/vector-icons` (Ionicons): `business` para Proyectos, `star` para Destacados
5. **Tipado completo** con `RootTabParamList` y `HomeStackParamList` (sin `any`)

### Requisitos de Detalle

- `HomeScreen` muestra una `FlatList` con los 8 proyectos del portafolio
- `DetailScreen` lee todos los params de `useRoute` y los despliega en campos etiquetados
- `FavoritesScreen` muestra 3 proyectos destacados con información resumida
- `tabBarActiveTintColor` con el color `#F59E0B` (ámbar construcción)
- Título de header dinámico: muestra el nombre del proyecto en el detalle

---

## 🚀 Cómo ejecutar

```bash
cd starter
pnpm install
pnpm start
```

Seleccionar simulador iOS (`i`) o Android (`a`) en el menú de Expo CLI.

---

## 🛠️ Entregables

1. App funcional en simulador iOS y/o Android con navegación Tab + Stack
2. Código TypeScript sin errores, sin `any`, tipos de params correctos
3. Datos y pantallas adaptados al dominio de construcción (Construimos SAS)
4. Capturas de pantalla de las 3 pantallas (Proyectos, Detalle, Destacados)
5. Este README actualizado con descripción del dominio e implementación

---

## 📊 Criterios de Evaluación

Ver [rubrica-evaluacion.md](../../rubrica-evaluacion.md) — sección **Producto 📦 (30%)**

### Penalizaciones Importantes

| Incumplimiento | Penalización |
|---|---|
| Params sin tipar (uso de `any` en tipos) | −5 pts |
| Copia de implementación de otro aprendiz | −15 pts |
| App no corre en simulador | −10 pts |
| Stack sin params al navegar al detalle | −5 pts |
