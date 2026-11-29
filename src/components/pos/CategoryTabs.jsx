import React from 'react'
import { cn } from '@/lib/utils'

export default function CategoryTabs({ categories = [], active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 pb-1">
      <button
        onClick={() => onChange(null)}
        className={cn(
          'px-3.5 py-2 rounded-[10px] text-[10px] sm:text-xs font-black uppercase tracking-wider text-center transition-all border shadow-sm flex items-center justify-center shrink-0',
          active === null
            ? 'bg-primary border-primary text-primary-foreground shadow-primary/20'
            : 'bg-card text-muted-foreground border-border hover:border-primary/20'
        )}
      >
        Tout
      </button>
      {categories.map(cat => (
        <button
          key={cat.id}
          onClick={() => onChange(active === cat.id ? null : cat.id)}
          className={cn(
            'px-3.5 py-2 rounded-[10px] text-[10px] sm:text-xs font-black uppercase tracking-wider text-center transition-all border shadow-sm flex items-center justify-center shrink-0 max-w-[180px]',
            active === cat.id
              ? 'bg-primary border-primary text-primary-foreground shadow-primary/20'
              : 'bg-card text-muted-foreground border-border hover:border-primary/20'
          )}
          title={cat.name}
        >
          <span className="truncate">{cat.name}</span>
        </button>
      ))}
    </div>
  )
}
