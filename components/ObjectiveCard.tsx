
import React from 'react';
import { Objective } from '../types';

interface Props {
  objective: Objective;
}

export const ObjectiveCard: React.FC<Props> = ({ objective }) => {
  const colorClasses = {
    green: 'text-green-500 bg-green-500/10',
    emerald: 'text-emerald-500 bg-emerald-500/10',
    teal: 'text-teal-500 bg-teal-500/10',
  }[objective.color] || 'text-primary bg-primary/10';

  const progressColor = {
    green: 'bg-green-500',
    emerald: 'bg-emerald-500',
    teal: 'bg-teal-500',
  }[objective.color] || 'bg-primary';

  return (
    <div className="flex-shrink-0 w-64 p-4 rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col gap-3 transition-transform hover:scale-[1.02] cursor-pointer">
      <div className="flex justify-between items-start">
        <div className={`p-2 rounded-lg ${colorClasses}`}>
          <span className="material-symbols-outlined text-[20px]">{objective.icon}</span>
        </div>
        <span className="text-xs font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">
          {objective.priority}
        </span>
      </div>
      <div>
        <p className="text-slate-900 dark:text-white font-bold leading-tight mb-1 truncate">
          {objective.title}
        </p>
        <p className="text-slate-500 text-xs">{objective.due}</p>
      </div>
      <div className="mt-1">
        <div className="flex justify-between text-xs mb-1">
          <span className={`font-bold ${objective.progress > 0 ? 'text-primary' : 'text-slate-400'}`}>
            {objective.progress}%
          </span>
        </div>
        <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <div 
            className={`h-full ${progressColor} rounded-full transition-all duration-500`} 
            style={{ width: `${objective.progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};
