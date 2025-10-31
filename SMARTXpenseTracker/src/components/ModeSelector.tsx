import { motion } from "framer-motion";
import { Briefcase, Home, Package, TrendingUp } from "lucide-react";

const modes = [
  { id: "personal", label: "Personal", icon: Home },
  { id: "business", label: "Business", icon: Briefcase },
  { id: "dropshipping", label: "Dropshipping", icon: Package },
  { id: "investment", label: "Investment", icon: TrendingUp },
];

interface ModeSelectorProps {
  selectedMode: string;
  onModeChange: (mode: string) => void;
}

export const ModeSelector = ({ selectedMode, onModeChange }: ModeSelectorProps) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {modes.map((mode) => {
        const Icon = mode.icon;
        const isSelected = selectedMode === mode.id;
        
        return (
          <motion.button
            key={mode.id}
            onClick={() => onModeChange(mode.id)}
            className={`glass-card p-4 flex flex-col items-center gap-2 transition-all ${
              isSelected
                ? "ring-2 ring-primary shadow-xl scale-105"
                : "hover:scale-105"
            }`}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: modes.indexOf(mode) * 0.1 }}
          >
            <Icon
              className={`w-6 h-6 ${
                isSelected ? "text-primary" : "text-muted-foreground"
              }`}
            />
            <span
              className={`text-sm font-medium ${
                isSelected ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {mode.label}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
};
