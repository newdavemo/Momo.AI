import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Code, Gamepad2, Upload, GitCompare, Plus, Zap, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const quickActions = [
  {
    title: "Code Synthesis",
    description: "Neural code generation",
    icon: Code,
    url: createPageUrl("CodeGenerator"),
    gradient: "from-emerald-500 via-teal-500 to-cyan-600",
    delay: 0,
    highlight: "AI-Powered"
  },
  {
    title: "Game Forge", 
    description: "Interactive experiences",
    icon: Gamepad2,
    url: createPageUrl("GameStudio"),
    gradient: "from-purple-500 via-pink-500 to-rose-600",
    delay: 0.1,
    highlight: "Real-time"
  },
  {
    title: "Deep Analysis",
    description: "Neural file scanning",
    icon: Upload,
    url: createPageUrl("FileAnalyzer"),
    gradient: "from-blue-500 via-indigo-500 to-purple-600",
    delay: 0.2,
    highlight: "Advanced"
  },
  {
    title: "Platform Intel",
    description: "Multi-dimensional comparison",
    icon: GitCompare,
    url: createPageUrl("Comparison"),
    gradient: "from-orange-500 via-red-500 to-pink-600", 
    delay: 0.3,
    highlight: "Smart"
  }
];

export default function QuickActions() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg">
          <Zap className="w-4 h-4 text-slate-900" />
        </div>
        <h2 className="text-2xl font-bold text-white">Neural Quick Deploy</h2>
        <div className="h-px bg-gradient-to-r from-cyan-500/50 to-transparent flex-1" />
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickActions.map((action, index) => (
          <motion.div
            key={action.title}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: action.delay, duration: 0.5, ease: "easeOut" }}
          >
            <Link to={action.url} className="block group">
              <Card className="relative overflow-hidden border-slate-700/50 bg-gradient-to-br from-slate-900/90 to-slate-800/50 backdrop-blur-xl hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500 hover:scale-105 hover:border-cyan-500/30">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Highlight badge */}
                <div className="absolute top-3 right-3">
                  <div className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${action.gradient} text-white shadow-lg`}>
                    {action.highlight}
                  </div>
                </div>
                
                <CardContent className="p-0 relative z-10">
                  <div className="p-6 space-y-4">
                    <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${action.gradient} shadow-2xl group-hover:scale-110 transition-transform duration-300`}>
                      <action.icon className="w-7 h-7 text-white" />
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="font-bold text-white text-lg group-hover:text-cyan-400 transition-colors duration-300">
                        {action.title}
                      </h3>
                      <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                        {action.description}
                      </p>
                    </div>
                    
                    <div className="flex items-center text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-sm font-medium mr-2">Launch Module</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}