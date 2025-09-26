import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Code, Gamepad2, Globe, Database, Calendar, Eye, MoreVertical, ArrowRight, Cpu } from "lucide-react";
import { motion } from "framer-motion";
import { format } from "date-fns";

const typeIcons = {
  game: Gamepad2,
  website: Globe,
  app: Code,
  api: Database,
  analysis: Eye,
  comparison: MoreVertical
};

const typeGradients = {
  game: "from-purple-500 to-pink-600",
  website: "from-blue-500 to-cyan-600", 
  app: "from-emerald-500 to-teal-600",
  api: "from-orange-500 to-red-600",
  analysis: "from-indigo-500 to-purple-600",
  comparison: "from-pink-500 to-rose-600"
};

const statusColors = {
  draft: "bg-slate-600/20 text-slate-400 border-slate-500/30",
  in_progress: "bg-amber-500/20 text-amber-400 border-amber-500/30", 
  completed: "bg-green-500/20 text-green-400 border-green-500/30"
};

export default function ProjectGrid({ projects, loading }) {
  if (loading) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-white">Neural Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Array(6).fill(0).map((_, i) => (
            <Card key={i} className="border-slate-700/50 bg-slate-900/50 backdrop-blur-xl animate-pulse">
              <CardHeader>
                <Skeleton className="h-6 w-32 bg-slate-700" />
                <Skeleton className="h-4 w-24 bg-slate-700" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-4 w-full mb-2 bg-slate-700" />
                <Skeleton className="h-4 w-20 bg-slate-700" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center shadow-lg">
            <Cpu className="w-4 h-4 text-slate-900" />
          </div>
          <h2 className="text-2xl font-bold text-white">Active Neural Projects</h2>
        </div>
        <Button variant="outline" size="sm" className="border-slate-600 text-slate-400 hover:bg-slate-800/50">
          View All Matrix
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, index) => {
          const Icon = typeIcons[project.type];
          const gradient = typeGradients[project.type];
          
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="group relative overflow-hidden border-slate-700/50 bg-gradient-to-br from-slate-900/90 to-slate-800/50 backdrop-blur-xl hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-500 hover:scale-105 hover:border-cyan-500/30">
                {/* Animated glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Tech pattern */}
                <div className="absolute top-0 right-0 w-20 h-20 opacity-5">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(59,130,246,0.3)_1px,_transparent_1px)] bg-[size:8px_8px]" />
                </div>
                
                <CardHeader className="pb-3 relative z-10">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${gradient} shadow-2xl group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-lg text-white group-hover:text-cyan-400 transition-colors duration-300">
                          {project.name}
                        </CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                          <span className="text-xs text-slate-400 uppercase tracking-wide">
                            Neural Active
                          </span>
                        </div>
                      </div>
                    </div>
                    <Badge className={statusColors[project.status]}>
                      {project.status}
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="relative z-10">
                  <p className="text-sm text-slate-400 mb-4 line-clamp-2 group-hover:text-slate-300 transition-colors duration-300">
                    {project.description || "Neural processing in progress..."}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Calendar className="w-3 h-3" />
                      <span>{format(new Date(project.updated_date), "MMM d, yyyy")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant="outline" 
                        className="text-xs border-slate-600 text-slate-400 group-hover:border-cyan-500/50 group-hover:text-cyan-400 transition-colors duration-300"
                      >
                        {project.type}
                      </Badge>
                      <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all duration-300" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
        
        {projects.length === 0 && (
          <div className="col-span-2 text-center py-12">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-600 mx-auto mb-4 flex items-center justify-center">
              <Code className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-medium text-slate-300 mb-2">Neural Network Idle</h3>
            <p className="text-slate-500">Initialize your first AI-powered project to activate the system</p>
          </div>
        )}
      </div>
    </div>
  );
}