import { Mail, FileText, Sheet, Database, BarChart3 } from "lucide-react";
import { motion } from "motion/react";

interface PipelineFlowProps {
  variant?: 1 | 2 | 3 | 4;
}

export const PipelineFlow: React.FC<PipelineFlowProps> = ({ variant = 1 }) => {
  const getIconAndColor = () => {
    switch (variant) {
      case 1:
        return {
          icon: <Mail className="w-16 h-16" />,
          label: "Email",
          bg: "from-purple-500/5 to-pink-500/5",
          iconBg: "bg-white",
          iconColor: "text-purple-600",
          labelColor: "text-purple-900",
          glowColor: "shadow-purple-500/20",
          particleColor: "bg-purple-500",
        };
      case 2:
        return {
          icon: <FileText className="w-16 h-16" />,
          label: "Parsing",
          bg: "from-blue-500/5 to-cyan-500/5",
          iconBg: "bg-white",
          iconColor: "text-blue-600",
          labelColor: "text-blue-900",
          glowColor: "shadow-blue-500/20",
          particleColor: "bg-blue-500",
        };
      case 3:
        return {
          icon: <Sheet className="w-16 h-16" />,
          label: "Spreadsheet",
          bg: "from-emerald-500/5 to-teal-500/5",
          iconBg: "bg-white",
          iconColor: "text-emerald-600",
          labelColor: "text-emerald-900",
          glowColor: "shadow-emerald-500/20",
          particleColor: "bg-emerald-500",
        };
      case 4:
        return {
          icon: <Database className="w-16 h-16" />,
          label: "CRM",
          bg: "from-orange-500/5 to-pink-500/5",
          iconBg: "bg-white",
          iconColor: "text-orange-600",
          labelColor: "text-orange-900",
          glowColor: "shadow-orange-500/20",
          particleColor: "bg-orange-500",
        };
      default:
        return {
          icon: <Mail className="w-16 h-16" />,
          label: "Email",
          bg: "from-gray-500/5 to-gray-500/5",
          iconBg: "bg-white",
          iconColor: "text-gray-600",
          labelColor: "text-gray-900",
          glowColor: "shadow-gray-500/20",
          particleColor: "bg-gray-500",
        };
    }
  };

  const config = getIconAndColor();

  // Floating particles animation
  const particles = Array.from({ length: 8 });

  return (
    <div className={`w-full h-full bg-gradient-to-br ${config.bg} flex items-center justify-center overflow-hidden relative`}>
      {/* Animated particles flowing around */}
      {particles.map((_, index) => (
        <motion.div
          key={index}
          className={`absolute w-1.5 h-1.5 rounded-full ${config.particleColor} opacity-30`}
          initial={{
            x: Math.random() * 300 - 150,
            y: Math.random() * 450 - 225,
            scale: 0,
          }}
          animate={{
            x: [
              Math.random() * 300 - 150,
              Math.random() * 300 - 150,
              Math.random() * 300 - 150,
            ],
            y: [
              Math.random() * 450 - 225,
              Math.random() * 450 - 225,
              Math.random() * 450 - 225,
            ],
            scale: [0, 1, 0],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: index * 0.3,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Orbital rings */}
      <motion.div
        className={`absolute w-48 h-48 rounded-full border border-${config.particleColor.replace('bg-', '')}/10`}
        animate={{
          rotate: 360,
          scale: [1, 1.1, 1],
        }}
        transition={{
          rotate: { duration: 20, repeat: Infinity, ease: "linear" },
          scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
        }}
        style={{ borderColor: `${config.iconColor.replace('text-', '')}15` }}
      />

      <motion.div
        className={`absolute w-64 h-64 rounded-full border border-${config.particleColor.replace('bg-', '')}/5`}
        animate={{
          rotate: -360,
          scale: [1, 1.15, 1],
        }}
        transition={{
          rotate: { duration: 30, repeat: Infinity, ease: "linear" },
          scale: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
        }}
        style={{ borderColor: `${config.iconColor.replace('text-', '')}10` }}
      />

      {/* Main content */}
      <div className="flex flex-col items-center gap-6 z-10">
        {/* Animated icon container */}
        <motion.div
          className={`${config.iconBg} ${config.iconColor} rounded-3xl p-8 shadow-lg ${config.glowColor} relative`}
          animate={{
            y: [0, -10, 0],
            boxShadow: [
              "0 10px 30px rgba(0, 0, 0, 0.1)",
              "0 20px 40px rgba(0, 0, 0, 0.15)",
              "0 10px 30px rgba(0, 0, 0, 0.1)",
            ],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* Pulse effect behind icon */}
          <motion.div
            className={`absolute inset-0 rounded-3xl ${config.particleColor} opacity-0`}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0, 0.2, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
          
          {/* Icon with subtle rotation */}
          <motion.div
            animate={{
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {config.icon}
          </motion.div>
        </motion.div>

        {/* Animated label */}
        <motion.span
          className={`text-[13px] ${config.labelColor} font-medium opacity-60`}
          animate={{
            opacity: [0.6, 0.8, 0.6],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {config.label}
        </motion.span>
      </div>

      {/* Data flow lines */}
      <motion.div
        className="absolute top-1/2 left-0 w-full h-px opacity-20"
        style={{ 
          background: `linear-gradient(90deg, transparent, ${config.iconColor.replace('text-', '')}80, transparent)` 
        }}
        animate={{
          x: ['-100%', '100%'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
};