// src/data/mockData.ts
// Datos de prueba para la app de gestión de proyectos de Construimos SAS.
// Contiene proyectos de obra civil en diferentes categorías y estados.

import type { Project } from '../types';

// ============================================
// LISTA PRINCIPAL DE PROYECTOS
// ============================================
// Proyectos de construcción representativos del portafolio de Construimos SAS.
// Incluye edificios corporativos, centros comerciales, vivienda,
// hospitales, bodegas industriales, parques urbanos, colegios e infraestructura vial.

export const PROJECTS: Project[] = [
  {
    id: '1',
    name: 'Edificio Corporativo Torres del Norte',
    description:
      'Torre de oficinas de 22 pisos con certificación LEED, lobby de triple altura y sistema de parqueaderos subterráneos para 300 vehículos.',
    location: 'Carrera 45 # 26-33, Medellín, Antioquia',
    budget: 18_500_000_000,
    status: 'in_progress',
    startDate: '2025-01-15',
    endDate: '2026-08-30',
    client: 'Inversiones Norte S.A.',
    category: 'Corporativo',
  },
  {
    id: '2',
    name: 'Centro Comercial Plaza Viva',
    description:
      'Complejo comercial de 45.000 m² con 180 locales, plazoleta de comidas, cine multipantalla y terraza de eventos al aire libre.',
    location: 'Avenida Las Américas # 82-15, Cali, Valle del Cauca',
    budget: 32_000_000_000,
    status: 'in_progress',
    startDate: '2024-09-01',
    endDate: '2026-03-15',
    client: 'Grupo Plaza Viva S.A.S.',
    category: 'Comercial',
  },
  {
    id: '3',
    name: 'Conjunto Residencial Los Pinos',
    description:
      'Urbanización de 240 apartamentos distribuidos en 6 torres de 10 pisos, con zonas verdes, piscina, gimnasio y salón social.',
    location: 'Km 5 Vía a La Ceja, Rionegro, Antioquia',
    budget: 28_750_000_000,
    status: 'completed',
    startDate: '2023-06-01',
    endDate: '2025-12-20',
    client: 'Constructora Hogar Feliz Ltda.',
    category: 'Vivienda',
  },
  {
    id: '4',
    name: 'Hospital Regional del Sur',
    description:
      'Hospital de tercer nivel con 180 camas, unidad de cuidados intensivos, centro de diagnóstico por imágenes y helipuerto para emergencias.',
    location: 'Calle 50 Sur # 10-05, Neiva, Huila',
    budget: 45_200_000_000,
    status: 'planning',
    startDate: '2026-04-01',
    endDate: '2028-12-15',
    client: 'Gobernación del Huila',
    category: 'Salud',
  },
  {
    id: '5',
    name: 'Bodega Industrial Zona Franca',
    description:
      'Nave industrial de 12.000 m² con muelles de carga, oficinas administrativas, sistema contra incendios y certificación BASC.',
    location: 'Zona Franca de Occidente, Mosquera, Cundinamarca',
    budget: 8_900_000_000,
    status: 'completed',
    startDate: '2024-02-01',
    endDate: '2025-07-15',
    client: 'Logística Express S.A.',
    category: 'Industrial',
  },
  {
    id: '6',
    name: 'Parque Urbano La Esperanza',
    description:
      'Parque recreativo de 8 hectáreas con canchas deportivas, ciclorruta, lago artificial, zona de picnic y anfiteatro para eventos culturales.',
    location: 'Calle 80 con Carrera 110, Bogotá D.C.',
    budget: 6_200_000_000,
    status: 'in_progress',
    startDate: '2025-06-10',
    endDate: '2026-05-30',
    client: 'Alcaldía Mayor de Bogotá',
    category: 'Urbanismo',
  },
  {
    id: '7',
    name: 'Colegio Técnico San José',
    description:
      'Institución educativa para 1.200 estudiantes con 36 aulas, laboratorios de ciencia y tecnología, biblioteca, auditorio y cancha múltiple.',
    location: 'Vereda El Carmen, Girón, Santander',
    budget: 7_850_000_000,
    status: 'on_hold',
    startDate: '2025-03-01',
    endDate: '2026-06-30',
    client: 'Secretaría de Educación de Santander',
    category: 'Educación',
  },
  {
    id: '8',
    name: 'Viaducto Vía Express Oriente',
    description:
      'Viaducto vehicular de 1.2 km con dos calzadas, iluminación LED, barreras de protección y sistema de drenaje pluvial de alto caudal.',
    location: 'Autopista Medellín-Bogotá, Tramo Santuario-Rionegro',
    budget: 52_000_000_000,
    status: 'planning',
    startDate: '2026-09-01',
    endDate: '2028-06-30',
    client: 'INVÍAS — Instituto Nacional de Vías',
    category: 'Infraestructura',
  },
];

// ============================================
// LISTA DE PROYECTOS DESTACADOS
// ============================================
// Subconjunto de proyectos para la pestaña Destacados.
// Representa las obras emblemáticas del portafolio de Construimos SAS.

export const FAVORITES: Project[] = [
  PROJECTS[0], // Edificio Corporativo Torres del Norte
  PROJECTS[3], // Hospital Regional del Sur
  PROJECTS[7], // Viaducto Vía Express Oriente
];
