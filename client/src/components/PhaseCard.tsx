import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { ChevronDown, ArrowRight, Lock } from "lucide-react";
import type { Phase, Stage } from "@shared/schema";

interface PhaseCardProps {
  phase: Phase;
  stages: Stage[];
  color: string;
  gradient: string;
  isExpanded: boolean;
  onToggle: () => void;
  onStageClick: (stage: Stage) => void;
}

export function PhaseCard({ 
  phase, 
  stages, 
  color, 
  gradient, 
  isExpanded, 
  onToggle,
  onStageClick 
}: PhaseCardProps) {
  // Parse descriptions if they are JSON or structured text in reality,
  // but for now assuming simple text.
  
  return (
    <motion.div 
      layout
      className={cn(
        "relative rounded-xl border border-white/10 overflow-hidden transition-all duration-300",
        "hover:shadow-xl hover:shadow-black/20 hover:-translate-y-1"
      )}
      style={{ background: gradient, borderColor: `${color}40` }}
    >
      <div 
        onClick={onToggle}
        className="p-6 pb-5 cursor-pointer group relative"
      >
        <div className={cn(
          "absolute top-5 right-5 w-8 h-8 rounded-md flex items-center justify-center transition-all duration-300 z-10",
          "bg-white/5 text-white/40 hover:bg-white/20 hover:text-white",
          isExpanded && "rotate-180 bg-white/20 text-white"
        )}>
          <ChevronDown size={16} />
        </div>

        <div className="text-[9px] font-bold uppercase tracking-[0.15em] text-white/60 mb-1.5">
          Phase {phase.order}
        </div>
        <h3 className="text-2xl font-bold tracking-tight text-white mb-1">
          {phase.name}
        </h3>
        <p className="text-xs italic text-white/75 mb-3 font-medium">
          "{phase.description}"
        </p>
        
        <div className="flex items-center gap-2 text-[10px] font-mono text-white/60 mb-4">
          <span>⏱</span>
          <span>{phase.timing}</span>
        </div>

        {/* Stages Strip */}
        <div className="flex flex-wrap items-center gap-1.5 p-3 rounded-lg bg-black/20 backdrop-blur-sm border border-white/5">
          {stages.sort((a,b) => a.order - b.order).map((stage, idx) => (
            <div key={stage.id} className="flex items-center">
              <span className="font-mono text-[9px] px-2 py-1 rounded bg-white/10 text-white/90">
                {String(stage.order).padStart(2, '0')} {stage.name}
              </span>
              {idx < stages.length - 1 && (
                <span className="mx-1 text-white/30 text-[9px]">›</span>
              )}
            </div>
          ))}
          <span className="ml-1 flex items-center gap-1 font-mono text-[9px] px-2 py-1 rounded bg-white/15 text-white border border-white/10">
            <Lock size={8} /> Gate {phase.order}
          </span>
        </div>

        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity text-[9px] text-white/50 pointer-events-none pr-10">
           Click to expand details
        </div>
      </div>

      {/* Expanded Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "circOut" }}
            className="overflow-hidden bg-black/20 border-t border-white/5"
          >
            <div className="p-5">
              <div className="grid grid-cols-1 gap-4">
                {stages.map((stage) => (
                  <div 
                    key={stage.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      onStageClick(stage);
                    }}
                    className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer group/stage"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded flex items-center justify-center bg-white/10 font-mono text-[10px] font-bold text-white/80">
                        {String(stage.order).padStart(2, '0')}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white group-hover/stage:text-amber-400 transition-colors">
                          {stage.name}
                        </div>
                        <div className="text-[10px] text-white/50">
                          Click for RACI matrix & deliverables
                        </div>
                      </div>
                    </div>
                    <ArrowRight size={14} className="text-white/30 group-hover/stage:text-white group-hover/stage:translate-x-1 transition-all" />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
