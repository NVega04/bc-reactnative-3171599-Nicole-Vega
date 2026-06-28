// src/data/mockData.ts
// Datos de ejemplo para Construimos SAS — catálogo de materiales de construcción.
// Representa los productos disponibles en el inventario de la constructora.

import type { Material } from '../types';

// ============================================================
// CATÁLOGO DE MATERIALES DE CONSTRUCCIÓN
// ============================================================
export const MATERIALS: Material[] = [
  {
    id: '1',
    name: 'Cemento Portland Tipo I',
    description: 'Cemento de uso general para estructuras de concreto, cimentaciones y obras civiles. Alta resistencia a la compresión.',
    price: 32000,
    category: 'Aglomerantes',
    unit: 'kg',
    stock: 150,
  },
  {
    id: '2',
    name: 'Varilla Corrugada 1/2"',
    description: 'Acero de refuerzo grado 60. Ideal para columnas, vigas y losas de concreto armado. Cumple norma NTC 2289.',
    price: 45000,
    category: 'Aceros',
    unit: 'unidad',
    stock: 80,
  },
  {
    id: '3',
    name: 'Ladrillo Estructural N°4',
    description: 'Ladrillo de arcilla cocida para mampostería estructural. Resistencia a la compresión de 15 MPa.',
    price: 2800,
    category: 'Mampostería',
    unit: 'unidad',
    stock: 2000,
  },
  {
    id: '4',
    name: 'Arena de Río Lavada',
    description: 'Arena fina lavada, libre de impurezas orgánicas. Utilizada en mezclas de concreto, mortero de pega y pañetes.',
    price: 180000,
    category: 'Agregados',
    unit: 'm³',
    stock: 45,
  },
  {
    id: '5',
    name: 'Pintura Acrílica Tipo 1',
    description: 'Pintura acrílica base agua para exteriores e interiores. Excelente cubrimiento, resistente a la intemperie. Color blanco.',
    price: 95000,
    category: 'Acabados',
    unit: 'litro',
    stock: 100,
  },
  {
    id: '6',
    name: 'Tubería PVC Sanitaria 4"',
    description: 'Tubo de PVC para sistemas de drenaje sanitario. Unión por cementado solvente. Cumple norma NTC 1087.',
    price: 65000,
    category: 'Hidrosanitarios',
    unit: 'unidad',
    stock: 60,
  },
  {
    id: '7',
    name: 'Martillo de Demolición 5 kg',
    description: 'Herramienta manual para demolición ligera y apertura de ranuras. Mango de fibra de vidrio antideslizante.',
    price: 78000,
    category: 'Herramientas',
    unit: 'unidad',
    stock: 25,
  },
  {
    id: '8',
    name: 'Impermeabilizante Asfáltico',
    description: 'Emulsión asfáltica para impermeabilización de cubiertas, muros de contención y cimentaciones. Aplicación en frío.',
    price: 135000,
    category: 'Impermeabilizantes',
    unit: 'litro',
    stock: 40,
  },
];
