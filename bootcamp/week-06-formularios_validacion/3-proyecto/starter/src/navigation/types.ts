// src/navigation/types.ts
// Tipado del stack de navegación — dominio de construcción

export type RootStackParamList = {
  Home:   undefined;
  Create: undefined;
  Edit:   { id: number | string; projectName: string };
};
