
import React, { useState, useEffect } from "react";
import { Project } from "@/entities/Project";
import { FileAnalysis } from "@/entities/FileAnalysis";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
    Plus, 
    Code, 
    Gamepad2, 
    Upload, 
    GitCompare,
    Sparkles,
    Clock,
    CheckCircle2,
    Circle,
    TrendingUp,
    FileText,
    Zap,
    ArrowRight,
    BarChart3,
    Activity,
    Cpu,
    Database
} from "lucide-react";
import { motion } from "framer-motion";
import QuickActions from "../components/dashboard/QuickActions";
import ProjectGrid from "../components/dashboard/ProjectGrid";
import StatsOverview from "../components/dashboard/StatsOverview";
import RecentActivity from "../components/dashboard/RecentActivity";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [projectsData, analysesData] = await Promise.all([
        Project.list("-updated_date", 20),
        FileAnalysis.list("-updated_date", 10)
      ]);
      setProjects(projectsData);
      setAnalyses(analysesData);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  };

  const stats = {
    totalProjects: projects.length,
    completedProjects: projects.filter(p => p.status === 'completed').length,
    totalAnalyses: analyses.length,
    recentActivity: Math.max(projects.length, analyses.length)
  };

  return (
    <div className="min-h-screen bg-transparent p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Hero Command Center */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl p-8"
          style={{
            background: `linear-gradient(145deg, 
              rgba(15, 23, 42, 0.9) 0%, 
              rgba(30, 41, 59, 0.8) 50%, 
              rgba(51, 65, 85, 0.7) 100%)`,
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(148, 163, 184, 0.1)',
            boxShadow: `
              0 20px 40px rgba(0, 0, 0, 0.4),
              inset 0 1px 0 rgba(255, 255, 255, 0.05)
            `
          }}
        >
          {/* Tech Pattern Overlay */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,_rgba(59,130,246,0.3)_0%,_transparent_50%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,_rgba(139,92,246,0.3)_0%,_transparent_50%)]" />
          </div>
          
          <div className="relative z-10 max-w-3xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 p-0.5">
                  <div className="w-full h-full rounded-[15px] bg-slate-950 flex items-center justify-center">
                    <span className="text-white font-bold text-2xl">M</span>
                  </div>
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-400 rounded-full flex items-center justify-center shadow-lg">
                  <Activity className="w-3 h-3 text-slate-900" />
                </div>
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                  MOMO.AI Command Center
                </h1>
                <div className="flex items-center gap-2 text-cyan-400">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-lg font-medium">All Systems Online</span>
                </div>
              </div>
            </div>
            
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Your AI-powered development ecosystem is ready. Deploy autonomous agents, 
              generate production-grade code, and create multimedia content with neural precision.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 hover:scale-105"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Initialize Mission
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-slate-600 text-slate-300 hover:bg-slate-800/50 backdrop-blur-sm font-semibold px-8 py-3 rounded-xl transition-all duration-300 hover:scale-105"
              >
                <BarChart3 className="w-5 h-5 mr-2" />
                System Analytics
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Neural Stats Grid */}
        <StatsOverview stats={stats} loading={loading} />

        {/* Quick Actions Command Panel */}
        <QuickActions />

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Active Projects Matrix */}
          <div className="lg:col-span-2">
            <ProjectGrid projects={projects.slice(0, 6)} loading={loading} />
          </div>

          {/* System Activity Feed */}
          <div>
            <RecentActivity projects={projects} analyses={analyses} loading={loading} />
          </div>
        </div>
      </div>
    </div>
  );
}
