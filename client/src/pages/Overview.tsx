import { useState } from "react";
import { usePhases, useStages } from "@/hooks/use-raci";
import { WorkTypeFilter, type WorkType } from "@/components/WorkTypeFilter";
import { PhaseCard } from "@/components/PhaseCard";
import { StageDetailDrawer } from "@/components/StageDetailDrawer";
import type { Stage } from "@shared/schema";
import { motion } from "framer-motion";

export default function Overview() {
  const [filter, setFilter] = useState<WorkType>('all');
  const [expandedPhaseId, setExpandedPhaseId] = useState<number | null>(null);
  const [selectedStage, setSelectedStage] = useState<Stage | null>(null);

  const { data: phases } = usePhases();
  const { data: stages } = useStages();

  const handlePhaseToggle = (id: number) => {
    setExpandedPhaseId(current => current === id ? null : id);
  };

  // Static definition of phase styling to match the design
  const phaseStyles = [
    { 
      id: 1, 
      color: "#5B6FD6", 
      gradient: "linear-gradient(160deg, #1a3a6e 0%, #2d1f5e 100%)" 
    },
    { 
      id: 2, 
      color: "#E85D3A", 
      gradient: "linear-gradient(160deg, #3a1e1e 0%, #5e2d2d 100%)" 
    },
    { 
      id: 3, 
      color: "#0E9E8E", 
      gradient: "linear-gradient(160deg, #1a3a3a 0%, #1e4e4e 100%)" 
    }
  ];

  return (
    <div className="min-h-screen bg-[hsl(var(--navy))] text-white pb-20">
      {/* Hero Section */}
      <div className="p-10 pb-6 border-b border-white/10 bg-gradient-to-b from-[#0B1E3D] to-[#132947]">
        <div className="inline-block px-2 py-1 mb-4 rounded border border-amber-500/30 bg-amber-500/15 text-[9px] font-mono text-amber-500 uppercase tracking-wide">
          Abstracted from Draft v3.0
        </div>
        <h1 className="text-3xl font-bold tracking-tight mb-3">
          Uinsure <span className="text-amber-500">Digital Factory</span> – Manufacturing Line
        </h1>
        <p className="max-w-3xl text-sm text-white/70 leading-relaxed">
          Every initiative flows through <strong className="text-white">three macro phases</strong>: first we <strong className="text-white">Shape</strong> the idea into a viable,
          prioritised proposition (30 mins → days); then we <strong className="text-white">Build</strong> it in disciplined sprints with full design up-front
          (weeks); finally we <strong className="text-white">Ship & Prove</strong> value back to the business.
        </p>
      </div>

      {/* Filter Strip */}
      <WorkTypeFilter currentFilter={filter} onFilterChange={setFilter} />

      {/* Phases Grid */}
      <div className="p-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {phases?.sort((a,b) => a.order - b.order).map((phase, idx) => {
            const style = phaseStyles[idx % phaseStyles.length];
            const phaseStages = stages?.filter(s => s.phaseId === phase.id) || [];

            // Filter logic: In a real app, certain work types skip phases
            // For example: 'tech-debt' might hide Phase 1.
            // Simplified here for visual demo.
            const isHidden = filter === 'tech-debt' && phase.order === 1;

            if (isHidden) return null;

            return (
              <motion.div
                key={phase.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <PhaseCard
                  phase={phase}
                  stages={phaseStages}
                  color={style.color}
                  gradient={style.gradient}
                  isExpanded={expandedPhaseId === phase.id}
                  onToggle={() => handlePhaseToggle(phase.id)}
                  onStageClick={setSelectedStage}
                />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Detail Drawer */}
      <StageDetailDrawer 
        stage={selectedStage} 
        open={!!selectedStage} 
        onOpenChange={(open) => !open && setSelectedStage(null)} 
      />
    </div>
  );
}
