// src/hooks/usePreferences.ts
// Hook de preferencias del usuario almacenadas con MMKV.
// Dominio: Construimos SAS — orden, modo compacto, paginación y filtro por estado.
// TODO: implementar los hooks reactivos de MMKV.

// TODO: importar los hooks de MMKV
// import { useMMKVString, useMMKVBoolean, useMMKVNumber } from 'react-native-mmkv';
// import { storage } from '../storage/mmkv';

// ─── Claves de preferencias (evitar strings sueltos) ─────────────────────────
const PREF_KEYS = {
  SORT_ORDER: 'pref_sortOrder',
  COMPACT_MODE: 'pref_compactMode',
  PROJECTS_PER_PAGE: 'pref_projectsPerPage',
  FILTER_STATUS: 'pref_filterStatus',
} as const;

// ─── Tipos de los valores de preferencias ────────────────────────────────────
export type SortOrder = 'asc' | 'desc';
export type FilterStatus = 'all' | 'planning' | 'in_progress' | 'completed';

// ─── Hook principal ──────────────────────────────────────────────────────────
export function usePreferences() {
  // TODO: reemplazar los useState por hooks de MMKV
  // ─────────────────────────────────────────────
  // const [sortOrder, setSortOrder]       = useMMKVString(PREF_KEYS.SORT_ORDER, storage);
  // const [compactMode, setCompactMode]   = useMMKVBoolean(PREF_KEYS.COMPACT_MODE, storage);
  // const [projectsPerPage, setProjectsPerPage] = useMMKVNumber(PREF_KEYS.PROJECTS_PER_PAGE, storage);
  // const [filterStatus, setFilterStatus] = useMMKVString(PREF_KEYS.FILTER_STATUS, storage);

  // Placeholder — reemplazar al implementar MMKV
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const sortOrder = 'asc';
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const setSortOrder = (_value: string | undefined) => {};
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const compactMode = false;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const setCompactMode = (_value: boolean | undefined) => {};
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const projectsPerPage = 10;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const setProjectsPerPage = (_value: number | undefined) => {};
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const filterStatus = 'all';
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const setFilterStatus = (_value: string | undefined) => {};

  return {
    // Valores con defaults para evitar undefined
    sortOrder: (sortOrder ?? 'asc') as SortOrder,
    setSortOrder: (value: SortOrder) => setSortOrder(value),

    compactMode: compactMode ?? false,
    setCompactMode,

    projectsPerPage: projectsPerPage ?? 10,
    setProjectsPerPage: (value: number) => setProjectsPerPage(value),

    filterStatus: (filterStatus ?? 'all') as FilterStatus,
    setFilterStatus: (value: FilterStatus) => setFilterStatus(value),
  };
}
