import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { FolderOpen, CheckCircle2, FileText, TrendingUp, Activity, Cpu, Database, Zap } from "lucide-react";
import { motion } from "framer-motion";

const statCards = [
  {
    title: "Active Projects",
    key: "totalProjects",
    icon: Database,
    gradient: "from-emerald-400 to-teal-500",
    delay: 0,
    pulse: "bg-emerald-400/20"
  },
  {
    title: "Completed Missions", 
    key: "completedProjects",
    icon: CheckCircle2,
    gradient: "from-green-400 to-emerald-500",
    delay: 0.1,
    pulse: "bg-green-400/20"
  },
  {
    title: "Neural Scans",
    key: "totalAnalyses",
    icon: Activity,
    gradient: "from-blue-400 to-cyan-500",
    delay: 0.2,
    pulse: "bg-blue-400/20"
  },
  {
    title: "System Activity",
    key: "recentActivity",
    icon: Cpu,
    gradient: "from-purple-400 to-pink-500",
    delay: 0.3,
    pulse: "bg-purple-400/20"
  }
];

export default function StatsOverview({ stats, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((_, i) => (
          <Card key={i} className="border-slate-700/50 bg-slate-900/50 backdrop-blur-xl animate-pulse">
            <CardContent className="p-6">
              <Skeleton className="h-4 w-20 mb-4 bg-slate-700" />
              <Skeleton className="h-8 w-16 bg-slate-700" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {statCards.map((card) => (
        <motion.div
          key={card.key}
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: card.delay, duration: 0.5, ease: "easeOut" }}
        >
          <Card className="relative overflow-hidden border-slate-700/50 bg-gradient-to-br from-slate-900/90 to-slate-800/50 backdrop-blur-xl hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-500 group hover:scale-105">
            {/* Animated background glow */}
            <div className={`absolute top-0 right-0 w-32 h-32 ${card.pulse} rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 animate-pulse`} />
            
            {/* Tech circuit pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-4 right-4 w-16 h-16 border border-cyan-400 rounded-lg rotate-12" />
              <div className="absolute bottom-4 left-4 w-12 h-12 border border-purple-400 rounded-lg -rotate-12" />
            </div>
            
            <CardContent className="p-6 relative z-10">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-1">
                    {card.title}
                  </p>
                  <div className="text-3xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                    {stats[card.key] || 0}
                  </div>
                </div>
                <div className={`p-3 rounded-xl bg-gradient-to-br ${card.gradient} shadow-2xl group-hover:scale-110 transition-transform duration-300`}>
                  <card.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              
              {/* Progress indicator */}
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1 bg-slate-700 rounded-full overflow-hidden">
                  <motion.div 
                    className={`h-full bg-gradient-to-r ${card.gradient} rounded-full`}
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min((stats[card.key] || 0) * 10, 100)}%` }}
                    transition={{ delay: card.delay + 0.5, duration: 1 }}
                  />
                </div>
                <TrendingUp className="w-4 h-4 text-green-400" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}