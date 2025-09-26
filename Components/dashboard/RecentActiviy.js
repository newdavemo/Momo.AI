import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Code, FileText, Clock, Calendar, Activity, ArrowRight, Zap } from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";

export default function RecentActivity({ projects, analyses, loading }) {
  const allActivity = [
    ...projects.slice(0, 3).map(p => ({ ...p, type: 'project', icon: Code, gradient: 'from-blue-400 to-cyan-500' })),
    ...analyses.slice(0, 3).map(a => ({ ...a, type: 'analysis', icon: FileText, gradient: 'from-emerald-400 to-teal-500' }))
  ].sort((a, b) => new Date(b.updated_date || b.created_date) - new Date(a.updated_date || a.created_date));

  if (loading) {
    return (
      <Card className="border-slate-700/50 bg-slate-900/50 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-white">Neural Activity Stream</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {Array(4).fill(0).map((_, i) => (
            <div key={i} className="flex items-center gap-3 animate-pulse">
              <Skeleton className="w-12 h-12 rounded-lg bg-slate-700" />
              <div className="flex-1">
                <Skeleton className="h-4 w-32 mb-2 bg-slate-700" />
                <Skeleton className="h-3 w-24 bg-slate-700" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="relative overflow-hidden border-slate-700/50 bg-gradient-to-br from-slate-900/90 to-slate-800/50 backdrop-blur-xl shadow-2xl">
      {/* Background tech pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_35%,rgba(59,130,246,0.3)_50%,transparent_65%)] bg-[size:20px_20px] animate-pulse" />
      </div>
      
      <CardHeader className="relative z-10">
        <CardTitle className="flex items-center gap-3 text-white">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg">
            <Activity className="w-4 h-4 text-slate-900" />
          </div>
          Neural Activity Stream
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse ml-auto" />
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4 relative z-10">
        {allActivity.slice(0, 5).map((item, index) => (
          <motion.div 
            key={`${item.type}-${item.id}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group flex items-center gap-4 p-4 rounded-xl bg-slate-800/30 hover:bg-slate-700/50 transition-all duration-300 border border-slate-700/50 hover:border-cyan-500/30"
          >
            <div className={`p-3 rounded-xl bg-gradient-to-br ${item.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
              <item.icon className="w-5 h-5 text-white" />
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-white truncate group-hover:text-cyan-400 transition-colors duration-300">
                {item.name || item.filename}
              </p>
              <div className="flex items-center gap-3 text-sm text-slate-400 mt-1">
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>{format(new Date(item.updated_date || item.created_date), "MMM d, h:mm a")}</span>
                </div>
                <Badge 
                  variant="outline" 
                  className="text-xs border-slate-600 text-slate-400 group-hover:border-cyan-500/50 group-hover:text-cyan-400 transition-colors duration-300"
                >
                  {item.type}
                </Badge>
              </div>
            </div>
            
            <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all duration-300" />
          </motion.div>
        ))}
        
        {allActivity.length === 0 && (
          <div className="text-center py-12">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-700 to-slate-600 mx-auto mb-3 flex items-center justify-center">
              <Zap className="w-6 h-6 text-slate-400" />
            </div>
            <p className="text-slate-400">Neural network monitoring...</p>
            <p className="text-slate-500 text-sm mt-1">Waiting for system activity</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}