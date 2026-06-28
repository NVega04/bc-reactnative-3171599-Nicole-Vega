// src/navigation/types.ts
// Tipos de parámetros para los navigators de Construimos SAS.

export type RootTabParamList = {
  Home: undefined;
  Saved: undefined;
};

export type HomeStackParamList = {
  HomeList: undefined;
  // Parámetros que recibe la pantalla de detalle de un material
  HomeDetail: {
    id: string;
    name: string;
    price: number;
    category: string;
    unit: string;
  };
};
