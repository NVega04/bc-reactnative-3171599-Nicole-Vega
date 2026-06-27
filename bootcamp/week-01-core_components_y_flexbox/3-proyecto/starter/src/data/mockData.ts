import { Project } from '../types';

export const MOCK_ITEMS: Project[] = [
  {
    id: '1',
    name: 'Edificio Torre Central',
    imageUri: 'https://picsum.photos/seed/construction1/300/200',
    client: 'Grupo Empresarial Andino',
    location: 'Carrera 45 #32-10, Medellín',
    progress: 65,
  },
  {
    id: '2',
    name: 'Conjunto Residencial Los Pinos',
    imageUri: 'https://picsum.photos/seed/construction2/300/200',
    client: 'Constructora Hogar Propio S.A.',
    location: 'Vereda El Tablazo, Rionegro',
    progress: 40,
  },
  {
    id: '3',
    name: 'Centro Comercial Plaza Norte',
    imageUri: 'https://picsum.photos/seed/construction3/300/200',
    client: 'Inversiones Plaza Mayor',
    location: 'Autopista Norte Km 12, Bello',
    progress: 80,
  },
  {
    id: '4',
    name: 'Puente Vehicular Río Claro',
    imageUri: 'https://picsum.photos/seed/construction4/300/200',
    client: 'Gobernación de Antioquia',
    location: 'Vía Puerto Berrío, Sonsón',
    progress: 25,
  },
];
