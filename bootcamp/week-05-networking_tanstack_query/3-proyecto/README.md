# Construimos SAS — Proyecto Semana 05

Networking y TanStack Query v5 aplicado al dominio de construcción.

## 🏗️ Dominio: Construimos SAS

**Construimos SAS** es una empresa de construcción que gestiona proyectos de obra. La app permite visualizar, crear y consultar el detalle de proyectos de construcción registrados en el sistema.

### Modelo de datos: Project

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | `string \| number` | Identificador único del proyecto |
| `name` | `string` | Nombre del proyecto (ej. "Torre Norte") |
| `location` | `string` | Ubicación física de la obra |
| `clientName` | `string` | Nombre del cliente que contrató la obra |
| `budget` | `number` | Presupuesto asignado en COP |
| `status` | `ProjectStatus` | Estado: `planning`, `in_progress`, `completed`, `on_hold` |
| `startDate` | `string` | Fecha de inicio de la obra (ISO 8601) |
| `description` | `string?` | Descripción opcional del proyecto |

### Estados del proyecto

| Estado | Significado |
|--------|-------------|
| `planning` | En planeación — estudios y diseños |
| `in_progress` | En ejecución — obra en marcha |
| `completed` | Finalizado — obra entregada |
| `on_hold` | Suspendido — obra detenida temporalmente |

## 🔌 API utilizada

**JSONPlaceholder** (`https://jsonplaceholder.typicode.com`) como proxy de práctica. El endpoint `/posts` actúa como `/projects`. Los datos se enriquecen con campos simulados del dominio de construcción (ubicación, cliente, presupuesto, estado) para mantener coherencia visual con el dominio.

## 📱 Funcionalidades

1. **Lista de proyectos** (`HomeScreen`) — FlatList con `useQuery`, tarjetas mostrando nombre, ubicación, presupuesto y estado
2. **Detalle de proyecto** (`DetailScreen`) — Muestra todos los campos del proyecto
3. **Crear proyecto** (`CreateScreen`) — Formulario con `useMutation` e `invalidateQueries`
4. Pull-to-refresh, estados de loading, error (con reintentar) y empty

## 🚀 Cómo ejecutar

```bash
cd starter
pnpm install
pnpm start
```

## 🏗️ Arquitectura

```
starter/
├── App.tsx                       # QueryClientProvider + NavigationContainer
├── app.json
├── package.json
├── tsconfig.json
└── src/
    ├── services/
    │   └── api.ts                # Instancia Axios con baseURL
    ├── hooks/
    │   └── useProjects.ts        # useQuery + useMutation para proyectos
    ├── navigation/
    │   ├── types.ts              # Tipos de navegación
    │   └── RootNavigator.tsx     # Stack con Home, Detail, Create
    ├── screens/
    │   ├── HomeScreen.tsx        # Lista de proyectos con useProjects
    │   ├── DetailScreen.tsx      # Detalle del proyecto con useProjectById
    │   └── CreateScreen.tsx      # Formulario con useCreateProject
    ├── types/
    │   └── index.ts              # Interfaces Project, ProjectStatus, CreateProjectPayload
    └── theme/
        └── index.ts              # Paleta naranja construcción
```
