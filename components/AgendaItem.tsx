
import React from 'react';
import { AgendaItem as AgendaItemType } from '../types';

interface Props {
  item: AgendaItemType;
}

export const AgendaItem: React.FC<Props> = ({ item }) => {
  const iconMap = {
    zoom: 'videocam',
    location: 'location_on',
    room: 'meeting_room'
  };

  return (
    <div className={`relative pl-6 ${!item.isActive ? 'opacity-70' : ''}`}>
      {/* Timeline Dot */}
      <div className={`absolute -left-[9px] top-0 size-4 rounded-full border-[3px] border-background-light dark:border-background-dark shadow-sm 
        ${item.isNow ? 'bg-primary shadow-[0_0_0_4px_rgba(43,140,238,0.2)]' : 'bg-slate-400 dark:bg-slate-600 size-2.5 -left-[4.5px] top-1'}`}
      ></div>
      
      <div className="flex flex-col gap-2">
        <span className={`text-sm font-bold ${item.isNow ? 'text-primary' : 'text-slate-500'}`}>
          {item.time} {item.isNow && '• Now'}
        </span>
        
        <div className={`rounded-xl p-4 border transition-all duration-200 
          ${item.isActive 
            ? 'bg-surface-dark border-primary/30 shadow-lg' 
            : 'bg-white dark:bg-surface-dark border-slate-200 dark:border-slate-800'}`}>
          
          {item.isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-l-xl"></div>}
          
          <div className="flex justify-between items-start">
            <div>
              <h4 className={`font-bold text-base mb-1 ${item.isActive ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                {item.title}
              </h4>
              <p className="text-slate-400 text-sm flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">{iconMap[item.type]}</span> 
                {item.subtitle}
              </p>
            </div>
            
            {item.participants && (
              <div className="flex -space-x-2">
                {item.participants.map((p, i) => (
                  <div 
                    key={i}
                    className="size-8 rounded-full bg-cover border-2 border-surface-dark shadow-sm"
                    style={{ backgroundImage: `url(${p})` }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
