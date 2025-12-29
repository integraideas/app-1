
import React, { useState, useEffect, useCallback } from 'react';
import { INITIAL_STATE } from './constants';
import { ViewMode } from './types';
import { ObjectiveCard } from './components/ObjectiveCard';
import { AgendaItem } from './components/AgendaItem';
import { getSmartProductivityTip, getGrabovoiRecommendation } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState(INITIAL_STATE);
  const [aiTip, setAiTip] = useState<string>('Sincronizando energía...');
  const [isActivating, setIsActivating] = useState(false);

  useEffect(() => {
    const fetchContextualData = async () => {
      const tipPromise = getSmartProductivityTip(state.objectives.map(o => o.title));
      const grabovoiPromise = getGrabovoiRecommendation(state.objectives[0]?.title || "Bienestar general");
      
      const [tip, grabovoi] = await Promise.all([tipPromise, grabovoiPromise]);
      
      setAiTip(tip);
      setState(prev => ({ ...prev, grabovoi: { ...grabovoi, isActivated: false } }));
    };
    fetchContextualData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleViewChange = (mode: ViewMode) => {
    setState(prev => ({ ...prev, viewMode: mode }));
  };

  const toggleActivation = () => {
    if (isActivating) return;
    setIsActivating(true);
    setTimeout(() => {
      setState(prev => ({ 
        ...prev, 
        grabovoi: { ...prev.grabovoi, isActivated: !prev.grabovoi.isActivated } 
      }));
      setIsActivating(false);
    }, 1500);
  };

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col max-w-md mx-auto overflow-hidden bg-background-light dark:bg-background-dark shadow-2xl selection:bg-primary selection:text-white">
      
      {/* Barra Superior */}
      <header className="flex items-center px-6 pt-8 pb-4 justify-between bg-background-light dark:bg-background-dark sticky top-0 z-20 backdrop-blur-sm bg-opacity-80">
        <div className="flex items-center gap-4 flex-1">
          <div className="relative">
            <div 
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-12 border-2 border-primary/20 shadow-inner" 
              style={{ backgroundImage: `url(${state.user.avatar})` }}
            />
            <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-primary rounded-full border-2 border-background-dark animate-pulse"></div>
          </div>
          <div>
            <p className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em]">Frecuencia Alta</p>
            <h2 className="text-slate-900 dark:text-white text-xl font-extrabold leading-tight">{state.user.name}</h2>
          </div>
        </div>
        <button className="flex items-center justify-center rounded-full size-10 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all text-slate-900 dark:text-white active:scale-90">
          <span className="material-symbols-outlined text-[24px]">magic_button</span>
        </button>
      </header>

      {/* Contenido Desplazable */}
      <main className="flex-1 overflow-y-auto no-scrollbar pb-24">
        
        {/* Barra de IA */}
        <div className="px-6 mb-4">
          <div className="bg-primary/10 border border-primary/20 rounded-xl px-4 py-2 flex items-center gap-3">
             <span className="material-symbols-outlined text-primary text-[20px] animate-pulse">auto_awesome</span>
             <p className="text-primary text-xs font-bold leading-tight">{aiTip}</p>
          </div>
        </div>

        {/* Botones de Navegación */}
        <nav className="px-6 pb-6">
          <div className="flex h-12 w-full items-center justify-center rounded-xl bg-slate-200 dark:bg-surface-dark p-1">
            {(['Día', 'Semana', 'Mes'] as ViewMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => handleViewChange(mode)}
                className={`flex h-full grow items-center justify-center rounded-lg px-2 text-sm font-bold transition-all duration-300 
                  ${state.viewMode === mode ? 'bg-primary text-white shadow-lg' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
              >
                {mode}
              </button>
            ))}
          </div>
        </nav>

        {/* Tarjeta de Secuencia de Grabovoi / Numerología */}
        <section className="px-6 mb-8">
          <div 
            onClick={toggleActivation}
            className={`relative overflow-hidden rounded-2xl bg-surface-dark shadow-2xl group border cursor-pointer transition-all duration-500
              ${state.grabovoi.isActivated ? 'border-primary shadow-[0_0_30px_rgba(34,197,94,0.2)]' : 'border-white/5'}`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent pointer-events-none transition-opacity duration-1000 ${state.grabovoi.isActivated ? 'opacity-100' : 'opacity-0'}`}></div>
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
            
            <div className="relative p-6 flex flex-col gap-4 text-center">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`material-symbols-outlined text-primary text-[20px] ${isActivating ? 'animate-spin' : ''}`}>
                    {state.grabovoi.isActivated ? 'verified' : 'psychology'}
                  </span>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em]">Secuencia Cuántica</p>
                </div>
                <div className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${state.grabovoi.isActivated ? 'bg-primary text-white' : 'bg-slate-800 text-slate-500'}`}>
                  {state.grabovoi.isActivated ? 'Activado' : 'Pendiente'}
                </div>
              </div>
              
              <div className="py-2">
                <h3 className={`text-4xl font-black tracking-[0.3em] tabular-nums transition-all duration-700
                  ${state.grabovoi.isActivated ? 'text-primary drop-shadow-[0_0_12px_rgba(34,197,94,0.6)]' : 'text-white'}`}>
                  {state.grabovoi.code}
                </h3>
                <p className="mt-2 text-slate-400 text-sm font-medium italic">
                  "{state.grabovoi.purpose}"
                </p>
              </div>

              <div className="relative h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className={`absolute inset-0 bg-primary transition-all duration-1000
                    ${isActivating ? 'w-full opacity-100' : (state.grabovoi.isActivated ? 'w-full' : 'w-0')}`}
                ></div>
              </div>
              
              <p className="text-[10px] text-slate-500 font-medium">
                {isActivating ? 'Sintonizando frecuencia...' : 'Toca para activar este código en tu campo cuántico'}
              </p>
            </div>
          </div>
        </section>

        {/* Objetivos Diarios */}
        <section className="mb-8">
          <div className="flex items-center justify-between px-6 mb-4">
            <h3 className="text-slate-900 dark:text-white text-lg font-extrabold">Enfoque del Día</h3>
            <button className="text-primary text-sm font-bold hover:underline">Ver Todo</button>
          </div>
          <div className="flex overflow-x-auto px-6 gap-4 no-scrollbar pb-4 scroll-smooth">
            {state.objectives.map(obj => (
              <ObjectiveCard key={obj.id} objective={obj} />
            ))}
          </div>
        </section>

        {/* Agenda de Hoy */}
        <section className="px-6 mb-8">
          <h3 className="text-slate-900 dark:text-white text-lg font-extrabold mb-5">Línea de Tiempo</h3>
          <div className="relative flex flex-col gap-8 pl-4 border-l-2 border-slate-200 dark:border-slate-800 ml-2">
            {state.agenda.map(item => (
              <AgendaItem key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* Metas Mensuales */}
        <section className="px-6 mb-10">
          <div className="rounded-2xl bg-gradient-to-br from-emerald-900/80 to-slate-950 p-6 flex items-center justify-between shadow-xl border border-white/5">
            <div className="flex flex-col gap-1">
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Manifestación Mensual</p>
              <div className="flex items-baseline gap-2">
                <p className="text-white text-3xl font-black">{state.monthlyGoals.achieved}/{state.monthlyGoals.total}</p>
                <p className="text-slate-400 text-sm font-medium">Hitos</p>
              </div>
            </div>
            
            <div className="relative size-20 flex items-center justify-center group">
              <svg className="size-full -rotate-90 transform group-hover:scale-110 transition-transform duration-500" viewBox="0 0 36 36">
                <circle 
                  cx="18" cy="18" r="16" fill="none" 
                  className="text-slate-800" stroke="currentColor" strokeWidth="3.5" 
                />
                <circle 
                  cx="18" cy="18" r="16" fill="none" 
                  className="text-primary drop-shadow-[0_0_8px_rgba(34,197,94,0.3)]" 
                  stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"
                  strokeDasharray={`${(state.monthlyGoals.achieved / state.monthlyGoals.total) * 100}, 100`} 
                />
              </svg>
              <span className="absolute text-sm font-black text-white">
                {Math.round((state.monthlyGoals.achieved / state.monthlyGoals.total) * 100)}%
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* Botón de Acción Flotante */}
      <div className="fixed bottom-6 right-6 z-30 transform-gpu">
        <button className="flex items-center justify-center size-14 rounded-full bg-primary text-white shadow-[0_8px_24px_rgba(34,197,94,0.4)] hover:bg-green-600 transition-all hover:scale-110 hover:-rotate-12 active:scale-90">
          <span className="material-symbols-outlined text-[32px]">bolt</span>
        </button>
      </div>
    </div>
  );
};

export default App;
