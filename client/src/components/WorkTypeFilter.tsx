import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export type WorkType = 'all' | 'small-change' | 'live-systems' | 'tech-debt';

interface WorkTypeFilterProps {
  currentFilter: WorkType;
  onFilterChange: (type: WorkType) => void;
}

export function WorkTypeFilter({ currentFilter, onFilterChange }: WorkTypeFilterProps) {
  const filters = [
    {
      id: 'all',
      name: '📋 All Work Types',
      desc: 'Show complete 9-stage flow',
      color: 'text-white',
      bgActive: 'bg-white/10',
      borderActive: 'border-white/30',
      bg: 'bg-white/5',
      border: 'border-white/10'
    },
    {
      id: 'small-change',
      name: '⚡ Small Change & Feature Requests',
      desc: 'Starts at Discovery · Single squad · No Phase 1',
      color: 'text-[#4ECFC2]', // Teal-ish
      bgActive: 'bg-[#0E9E8E]/20',
      borderActive: 'border-[#0E9E8E]/50',
      bg: 'bg-[#0E9E8E]/10',
      border: 'border-[#0E9E8E]/20'
    },
    {
      id: 'live-systems',
      name: '🔧 Supporting Live Systems',
      desc: 'Build & Release only · No pipeline stages',
      color: 'text-[#6DB3FF]', // Blue-ish
      bgActive: 'bg-[#2B7DD6]/20',
      borderActive: 'border-[#2B7DD6]/50',
      bg: 'bg-[#2B7DD6]/10',
      border: 'border-[#2B7DD6]/20'
    },
    {
      id: 'tech-debt',
      name: '🔩 Technical Debt Reduction',
      desc: 'No Phase 1 · No Gates · No UAT',
      color: 'text-[#9BAAFF]', // Indigo-ish
      bgActive: 'bg-[#5B6FD6]/20',
      borderActive: 'border-[#5B6FD6]/50',
      bg: 'bg-[#5B6FD6]/10',
      border: 'border-[#5B6FD6]/20'
    }
  ] as const;

  return (
    <div className="border-b border-white/10 bg-white/[0.015] px-10 py-4">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-[9px] font-bold uppercase tracking-widest text-amber-500 pt-1 mr-2">
          Filter by work type →
        </span>
        
        {filters.map((f) => {
          const isActive = currentFilter === f.id;
          return (
            <motion.div
              key={f.id}
              onClick={() => onFilterChange(f.id as WorkType)}
              className={cn(
                "relative flex-1 min-w-[160px] cursor-pointer rounded-md border p-2 px-3 transition-all",
                isActive 
                  ? cn(f.bgActive, f.borderActive, "shadow-lg shadow-black/10") 
                  : cn(f.bg, f.border, "hover:bg-opacity-20 hover:-translate-y-0.5")
              )}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              {isActive && (
                <div className="absolute top-1 right-2 text-[8px] font-bold text-amber-500 tracking-wider">
                  ✓ ACTIVE
                </div>
              )}
              <div className={cn("text-[10px] font-bold mb-0.5", f.color)}>
                {f.name}
              </div>
              <div className="text-[9.5px] text-white/50 leading-snug">
                {f.desc}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
