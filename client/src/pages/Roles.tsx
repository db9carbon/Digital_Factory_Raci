import { useRoles } from "@/hooks/use-raci";
import { motion } from "framer-motion";
import { User, Shield, Code, PenTool, BarChart3, Users } from "lucide-react";

export default function Roles() {
  const { data: roles, isLoading } = useRoles();

  // Mapping role names to icons
  const getIcon = (name: string) => {
    const lower = name.toLowerCase();
    if (lower.includes('product')) return <BarChart3 className="w-4 h-4 text-amber-500" />;
    if (lower.includes('engineer') || lower.includes('tech')) return <Code className="w-4 h-4 text-blue-400" />;
    if (lower.includes('design')) return <PenTool className="w-4 h-4 text-pink-400" />;
    if (lower.includes('stakeholder')) return <Users className="w-4 h-4 text-green-400" />;
    return <Shield className="w-4 h-4 text-purple-400" />;
  };

  return (
    <div className="min-h-screen bg-[hsl(var(--navy))] text-white">
      <div className="p-10 border-b border-white/10">
        <h2 className="text-2xl font-bold mb-2">Role Definitions</h2>
        <p className="text-sm text-white/60">
          Standardized roles and responsibilities across the Digital Factory.
        </p>
      </div>

      <div className="p-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          <div className="text-white/50">Loading roles...</div>
        ) : (
          roles?.map((role, idx) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="group bg-[hsl(var(--navy-mid))] border border-white/10 rounded-lg p-5 hover:border-white/20 hover:-translate-y-1 transition-all cursor-default shadow-lg shadow-black/10 hover:shadow-xl"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded bg-white/5 border border-white/5 group-hover:bg-white/10 transition-colors">
                  {getIcon(role.name)}
                </div>
                <h3 className="font-bold text-lg">{role.name}</h3>
              </div>
              
              <p className="text-xs italic text-white/50 mb-4 leading-relaxed">
                "{role.description}"
              </p>
              
              <div className="pt-4 border-t border-white/5">
                <h4 className="text-[9px] font-bold uppercase tracking-widest text-white/30 mb-2">
                  Key Responsibilities
                </h4>
                <p className="text-xs text-white/70 leading-relaxed">
                  {role.responsibilities || "Defines the 'what' and 'why', prioritizes the backlog, accepts stories, and communicates value."}
                </p>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
