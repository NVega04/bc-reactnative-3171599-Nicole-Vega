// src/navigation/types.ts
// Tipos de los parámetros de navegación de Construimos SAS.

export type RootStackParamList = {
  // Lista principal de proyectos de construcción
  Home: undefined;
  // Detalle del proyecto — recibe el id y nombre para el header
  Detail: { id: string | number; name: string };
  // Formulario para crear un nuevo proyecto de obra
  Create: undefined;
};
