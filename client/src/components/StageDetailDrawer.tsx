import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetClose } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { X } from "lucide-react";
import type { Stage } from "@shared/schema";
import { cn } from "@/lib/utils";

interface StageDetailDrawerProps {
  stage: Stage | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function StageDetailDrawer({ stage, open, onOpenChange }: StageDetailDrawerProps) {
  if (!stage) return null;

  // Mock RACI data since the JSON type in DB might vary
  // In a real app this comes from stage.raciData
  const raciData = (stage.raciData as Record<string, string>) || {
    "Product Owner": "A",
    "Tech Lead": "R",
    "Designer": "C",
    "Stakeholders": "I"
  };

  const roles = [
    { role: "Product Owner", type: raciData["Product Owner"] || "I" },
    { role: "Tech Lead", type: raciData["Tech Lead"] || "R" },
    { role: "Designer", type: raciData["Designer"] || "C" },
    { role: "Delivery Lead", type: raciData["Delivery Lead"] || "A" },
    { role: "Engineer", type: raciData["Engineer"] || "R" },
  ];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent 
        side="right" 
        className="w-[90vw] sm:w-[580px] p-0 border-l border-white/10 bg-[#0f2440] text-white shadow-2xl"
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10 bg-[#0f2440] sticky top-0 z-10">
            <div>
              <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold mb-1">
                Stage {String(stage.order).padStart(2, '0')} Detail
              </div>
              <SheetTitle className="text-2xl font-bold text-white">
                {stage.name}
              </SheetTitle>
            </div>
            <SheetClose className="rounded-md p-2 hover:bg-white/10 transition-colors text-white/60 hover:text-white">
              <X size={20} />
            </SheetClose>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-6 space-y-8">
              {/* Description Section */}
              <section>
                <h4 className="text-[9px] font-bold uppercase tracking-widest text-white/40 mb-3 pb-2 border-b border-white/5">
                  Overview
                </h4>
                <p className="text-sm text-white/70 leading-relaxed">
                  {stage.description}
                </p>
              </section>

              {/* RACI Matrix Section */}
              <section>
                <h4 className="text-[9px] font-bold uppercase tracking-widest text-white/40 mb-4 pb-2 border-b border-white/5">
                  RACI Matrix
                </h4>
                
                <div className="space-y-1">
                  {roles.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0 hover:bg-white/[0.02] px-2 rounded transition-colors">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-white/90">{item.role}</span>
                        <span className="text-[10px] text-white/40 mt-1">Responsible for core delivery</span>
                      </div>
                      <RaciPill type={item.type} />
                    </div>
                  ))}
                </div>
              </section>

              {/* Deliverables/Outputs */}
              <section>
                <h4 className="text-[9px] font-bold uppercase tracking-widest text-white/40 mb-4 pb-2 border-b border-white/5">
                  Key Outputs
                </h4>
                <ul className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <li key={i} className="flex items-start gap-3 text-xs text-white/70 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 flex-shrink-0" />
                      <span>
                        Example output {i} for {stage.name}. This represents a tangible artifact produced during this stage.
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </ScrollArea>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function RaciPill({ type }: { type: string }) {
  const styles: Record<string, string> = {
    R: "bg-[#E85D3A]/20 text-[#FF7A5C] border-[#E85D3A]/50",
    A: "bg-[#F2A922]/20 text-[#F2C96A] border-[#F2A922]/50",
    C: "bg-[#2B7DD6]/20 text-[#6DB3FF] border-[#2B7DD6]/50",
    I: "bg-[#5B6FD6]/20 text-[#9BAAFF] border-[#5B6FD6]/50",
  };

  return (
    <div className={cn(
      "w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold font-mono border",
      styles[type] || styles.I
    )}>
      {type}
    </div>
  );
}
