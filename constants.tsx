
import { DashboardState } from './types';

export const INITIAL_STATE: DashboardState = {
  viewMode: 'Día',
  user: {
    name: 'Alejandro Sterling',
    avatar: 'https://picsum.photos/seed/alex/200'
  },
  grabovoi: {
    code: '7 4 1',
    purpose: 'Soluciones Inmediatas',
    isActivated: false
  },
  objectives: [
    {
      id: '1',
      title: 'Terminar Reporte Q3',
      due: 'Hoy, 5:00 PM',
      progress: 75,
      priority: 'Alta',
      icon: 'analytics',
      color: 'green'
    },
    {
      id: '2',
      title: 'Sesión de Gimnasio',
      due: 'Cardio y Core',
      progress: 0,
      priority: 'Media',
      icon: 'fitness_center',
      color: 'emerald'
    },
    {
      id: '3',
      title: 'Leer 20 Páginas',
      due: 'Hábitos Atómicos',
      progress: 30,
      priority: 'Baja',
      icon: 'menu_book',
      color: 'teal'
    }
  ],
  agenda: [
    {
      id: 'a1',
      time: '10:00 AM',
      title: 'Sincronización de Diseño',
      subtitle: 'Llamada por Zoom',
      type: 'zoom',
      isNow: true,
      isActive: true,
      participants: [
        'https://picsum.photos/seed/p1/100',
        'https://picsum.photos/seed/p2/100'
      ]
    },
    {
      id: 'a2',
      time: '01:00 PM',
      title: 'Almuerzo con Cliente',
      subtitle: 'Bistro 55',
      type: 'location'
    },
    {
      id: 'a3',
      time: '03:30 PM',
      title: 'Revisión de Producto',
      subtitle: 'Sala de Conferencias B',
      type: 'room'
    }
  ],
  monthlyGoals: {
    achieved: 12,
    total: 15
  }
};
