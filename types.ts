
export type Priority = 'Alta' | 'Media' | 'Baja';

export interface Objective {
  id: string;
  title: string;
  due: string;
  progress: number;
  priority: Priority;
  icon: string;
  color: string;
}

export interface GrabovoiSequence {
  code: string;
  purpose: string;
  isActivated: boolean;
}

export interface AgendaItem {
  id: string;
  time: string;
  title: string;
  subtitle: string;
  type: 'zoom' | 'location' | 'room';
  isActive?: boolean;
  isNow?: boolean;
  participants?: string[];
}

export type ViewMode = 'Día' | 'Semana' | 'Mes';

export interface DashboardState {
  viewMode: ViewMode;
  user: {
    name: string;
    avatar: string;
  };
  grabovoi: GrabovoiSequence;
  objectives: Objective[];
  agenda: AgendaItem[];
  monthlyGoals: {
    achieved: number;
    total: number;
  };
}
