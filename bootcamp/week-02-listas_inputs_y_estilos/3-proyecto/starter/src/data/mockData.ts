import { Project } from '../types';

// ============================================
// MOCK DATA — Semana 02
// Reemplaza estos items genéricos con datos
// reales de tu dominio asignado.
//
// REQUISITO: mínimo 10 items
// ============================================

// TODO: Renombra ITEMS a algo descriptivo de tu dominio
//       Ejemplo: BOOKS, MEDICINES, MEMBERS, DISHES...
// TODO: Actualiza el tipo Item con los campos de tu dominio
// TODO: Rellena con datos reales y variados de tu dominio

export const PROJECTS: Project[] = [
  {
    id: '1',
    name: 'Edificio Torres del Parque',
    location: 'Bogotá',
    status: 'en_progreso',
    budget: 850,
    progress: 65,
    responsible: 'Ing. María López',
  },
  {
    id: '2',
    name: 'Centro Comercial Plaza Norte',
    location: 'Medellín',
    status: 'pendiente',
    budget: 1200,
    progress: 0,
    responsible: 'Ing. Carlos Ruiz',
  },
  {
    id: '3',
    name: 'Conjunto Residencial Villa Verde',
    location: 'Cali',
    status: 'en_progreso',
    budget: 450,
    progress: 30,
    responsible: 'Ing. Ana Martínez',
  },
  {
    id: '4',
    name: 'Puente Vehicular Mirador',
    location: 'Barranquilla',
    status: 'completado',
    budget: 320,
    progress: 100,
    responsible: 'Ing. Pedro Gómez',
  },
  {
    id: '5',
    name: 'Hospital Universitario San Lucas',
    location: 'Cartagena',
    status: 'en_progreso',
    budget: 980,
    progress: 82,
    responsible: 'Ing. Laura Díaz',
  },
  {
    id: '6',
    name: 'Colegio La Esperanza',
    location: 'Bucaramanga',
    status: 'completado',
    budget: 180,
    progress: 100,
    responsible: 'Ing. José Herrera',
  },
  {
    id: '7',
    name: 'Oficinas Corporativas Nexus',
    location: 'Bogotá',
    status: 'pendiente',
    budget: 2500,
    progress: 0,
    responsible: 'Ing. Diana Castro',
  },
  {
    id: '8',
    name: 'Planta de Tratamiento Norte',
    location: 'Cúcuta',
    status: 'cancelado',
    budget: 600,
    progress: 15,
    responsible: 'Ing. Fernando Ríos',
  },
  {
    id: '9',
    name: 'Ampliación Aeropuerto Sur',
    location: 'Pereira',
    status: 'en_progreso',
    budget: 1800,
    progress: 45,
    responsible: 'Ing. Claudia Ortiz',
  },
  {
    id: '10',
    name: 'Urbanización Los Cerezos',
    location: 'Manizales',
    status: 'completado',
    budget: 380,
    progress: 100,
    responsible: 'Ing. Raúl Méndez',
  },
  {
    id: '11',
    name: 'Bodega Industrial Zona Franca',
    location: 'Barranquilla',
    status: 'en_progreso',
    budget: 700,
    progress: 55,
    responsible: 'Ing. Patricia Vega',
  },
  {
    id: '12',
    name: 'Centro Deportivo Municipal',
    location: 'Santa Marta',
    status: 'pendiente',
    budget: 420,
    progress: 0,
    responsible: 'Ing. Andrés Torres',
  },
  // TODO: puedes agregar más items para hacer la demo más rica
];
