import { Trophy, TrendingUp, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

interface StatusMessageProps {
  average: number;
  message: string;
}

export function StatusMessage({ average, message }: StatusMessageProps) {
  let ColorIcon = Trophy;
  let colorScheme = "from-emerald-500/20 to-emerald-500/5 text-emerald-700 border-emerald-200";
  let iconColor = "text-emerald-600";
  
  if (average < 80) {
    ColorIcon = AlertTriangle;
    colorScheme = "from-rose-500/20 to-rose-500/5 text-rose-700 border-rose-200";
    iconColor = "text-rose-600";
  } else if (average < 90) {
    ColorIcon = TrendingUp;
    colorScheme = "from-blue-500/20 to-blue-500/5 text-blue-700 border-blue-200";
    iconColor = "text-blue-600";
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      key={message}
      className={`
        w-full p-6 rounded-2xl border bg-gradient-to-br ${colorScheme}
        flex items-center gap-4 shadow-sm
      `}
    >
      <div className={`p-3 bg-white rounded-xl shadow-sm ${iconColor}`}>
        <ColorIcon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-sm font-semibold opacity-80 uppercase tracking-wider mb-0.5">Assessment</p>
        <p className="text-xl font-bold tracking-tight">{message}</p>
      </div>
    </motion.div>
  );
}
