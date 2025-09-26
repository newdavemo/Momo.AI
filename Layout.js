
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
    Home,
    Code,
    Upload,
    Gamepad2,
    GitCompare,
    Sparkles,
    Settings,
    User,
    Rocket,
    Music,
    Zap,
    Image as ImageIcon,
    Video,
    Activity,
    Cpu
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const navigationItems = [
  {
    title: "Dashboard",
    url: createPageUrl("Dashboard"),
    icon: Home,
    description: "Command Center",
    gradient: "from-cyan-500 to-blue-600"
  },
  {
    title: "Mission Control",
    url: createPageUrl("MissionControl"),
    icon: Rocket,
    description: "Autonomous AI Team",
    gradient: "from-orange-500 to-red-600"
  },
  {
    title: "AI Assistant",
    url: createPageUrl("AIAssistant"),
    icon: Sparkles,
    description: "Neural Memory Core",
    gradient: "from-violet-500 to-purple-600"
  },
  {
    title: "AI Code Generator",
    url: createPageUrl("CodeGenerator"),
    icon: Code,
    description: "Code Synthesis Engine",
    gradient: "from-emerald-500 to-teal-600"
  },
  {
    title: "Music Studio",
    url: createPageUrl("MusicStudio"),
    icon: Music,
    description: "Audio Generation Lab",
    gradient: "from-pink-500 to-rose-600"
  },
  {
    title: "Animation Studio",
    url: createPageUrl("AnimationStudio"),
    icon: Zap,
    description: "Motion Graphics Engine",
    gradient: "from-amber-500 to-orange-600"
  },
  {
    title: "Image Studio",
    url: createPageUrl("ImageStudio"),
    icon: ImageIcon,
    description: "Visual Creation Suite",
    gradient: "from-indigo-500 to-cyan-600"
  },
  {
    title: "Game Studio",
    url: createPageUrl("GameStudio"),
    icon: Gamepad2,
    description: "Interactive Experiences",
    gradient: "from-purple-500 to-pink-600"
  },
  {
    title: "File Analyzer",
    url: createPageUrl("FileAnalyzer"),
    icon: Upload,
    description: "Deep Code Analysis",
    gradient: "from-green-500 to-emerald-600"
  },
  {
    title: "Code Comparison",
    url: createPageUrl("Comparison"),
    icon: GitCompare,
    description: "Platform Intelligence",
    gradient: "from-blue-500 to-indigo-600"
  },
  {
    title: "Video Studio",
    url: createPageUrl("VideoStudio"),
    icon: Video,
    description: "Visual Storytelling AI",
    gradient: "from-red-500 to-yellow-600"
  }
];

const correctKonamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [konamiCode, setKonamiCode] = useState([]);
  const [retroMode, setRetroMode] = useState(false);
  
  useEffect(() => {
    const handleKeyDown = (e) => {
      const newKonamiCode = [...konamiCode, e.key];
      if (newKonamiCode.length > correctKonamiCode.length) {
        newKonamiCode.shift();
      }
      if (JSON.stringify(newKonamiCode) === JSON.stringify(correctKonamiCode)) {
        setRetroMode(current => !current);
      }
      setKonamiCode(newKonamiCode);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [konamiCode]);

  const retroStyles = `
    @import url('https://fonts.googleapis.com/css2?family=VT323&display=swap');
    .retro-mode * {
      font-family: 'VT323', monospace !important;
      text-shadow: 0 0 5px #0f0 !important;
    }
    .retro-mode {
      background: #000 !important;
      color: #0f0 !important;
      filter: saturate(1.5) contrast(1.2);
    }
    .retro-mode .tech-card, .retro-mode .sidebar {
      background: #0a1a0a !important;
      border: 1px solid #0f0 !important;
      box-shadow: inset 0 0 10px #0f0, 0 0 10px #0f0 !important;
      backdrop-filter: none !important;
    }
    .retro-mode .bg-gradient-to-br, .retro-mode .bg-gradient-to-r, .retro-mode .sidebar-header {
      background: none !important;
      background-color: #0a1a0a !important;
    }
    .retro-mode .text-white { color: #0f0 !important; }
    .retro-mode .text-slate-400 { color: #0c0 !important; }
    .retro-mode .bg-clip-text { color: #0f0 !important; }
    .retro-mode .absolute.inset-0:not(.tech-card) { display: none !important; } /* Hide background animations, but not absolute positioned elements inside cards */
    .retro-mode .sidebar-menu-button:hover { background: #002e00 !important; }
    .retro-mode .active-nav { border-left: 4px solid #0f0 !important; border-top: none !important; border-right: none !important; border-bottom: none !important;}
    .retro-mode .w-2.h-8 { display: none !important; } /* Hide the vertical active indicator */
    .retro-mode .sidebar {
      border-right: 1px solid #0f0 !important;
    }
    .retro-mode .sidebar-footer {
      border-top: 1px solid #0f0 !important;
    }
    .retro-mode .border-b, .retro-mode .border-t {
      border-color: #0f0 !important;
    }
  `;

  return (
    <div className={`min-h-screen relative overflow-hidden ${retroMode ? 'retro-mode' : 'bg-slate-950'}`}>
      {!retroMode && (
        <>
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,_rgba(120,_119,_198,_0.1)_0%,_transparent_50%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,_rgba(96,_165,_250,_0.1)_0%,_transparent_50%)]" />
            <div className="absolute inset-0 bg-[conic-gradient(from_90deg_at_50%_50%,_transparent_0deg,_rgba(139,_92,_246,_0.05)_120deg,_transparent_240deg)]" />
          </div>

          {/* Tech Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.02)_1px,transparent_1px)] bg-[size:24px_24px]" />
          
          {/* Floating Particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className={`absolute w-1 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full opacity-20 animate-pulse`}
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${3 + Math.random() * 4}s`
                }}
              />
            ))}
          </div>
        </>
      )}

      <style>
        {`
          :root {
            --primary: 217 91% 60%;
            --primary-foreground: 0 0% 98%;
            --accent: 240 5% 6%;
            --accent-foreground: 0 0% 98%;
            --border: 240 4% 16%;
            --ring: 217 91% 60%;
          }
          
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-10px) rotate(1deg); }
          }
          
          @keyframes glow {
            0%, 100% { box-shadow: 0 0 5px rgba(59, 130, 246, 0.5); }
            50% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.8); }
          }
          
          .tech-card {
            background: linear-gradient(145deg, rgba(15, 23, 42, 0.8), rgba(30, 41, 59, 0.6));
            backdrop-filter: blur(20px);
            border: 1px solid rgba(148, 163, 184, 0.1);
            box-shadow: 
              0 4px 24px rgba(0, 0, 0, 0.4),
              inset 0 1px 0 rgba(255, 255, 255, 0.05);
          }
          
          .tech-button {
            background: linear-gradient(145deg, rgba(30, 41, 59, 0.9), rgba(51, 65, 85, 0.7));
            border: 1px solid rgba(148, 163, 184, 0.2);
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          }
          
          .tech-button:hover {
            transform: translateY(-1px);
            box-shadow: 0 8px 32px rgba(59, 130, 246, 0.3);
            border-color: rgba(59, 130, 246, 0.5);
          }
        `}
        {retroMode && retroStyles}
      </style>

      <SidebarProvider>
        <div className="flex w-full min-h-screen relative z-10">
          <Sidebar className="border-r border-slate-800/50 bg-slate-950/90 backdrop-blur-xl">
            <SidebarHeader className="border-b border-slate-800/50 p-6">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 p-0.5">
                    <div className="w-full h-full rounded-[10px] bg-slate-950 flex items-center justify-center">
                      <span className="text-white font-bold text-lg">M</span>
                    </div>
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full flex items-center justify-center">
                    <Activity className="w-2 h-2 text-slate-900" />
                  </div>
                </div>
                <div>
                  <h2 className="font-bold text-white text-xl bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    MOMO.AI
                  </h2>
                  <p className="text-xs text-slate-400 font-medium tracking-wider uppercase">
                    Neural Development Suite
                  </p>
                </div>
              </div>
            </SidebarHeader>

            <SidebarContent className="p-3 space-y-2">
              <SidebarGroup>
                <SidebarGroupLabel className="text-xs font-semibold text-slate-400 uppercase tracking-widest px-3 py-3 flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                  AI Modules
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu className="space-y-1">
                    {navigationItems.map((item) => (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton
                          asChild
                          className={`group relative overflow-hidden rounded-xl transition-all duration-300 hover:scale-[1.02] ${
                            retroMode && location.pathname === item.url
                              ? 'active-nav'
                              : location.pathname === item.url
                                ? 'tech-card shadow-lg shadow-blue-500/20'
                                : 'hover:tech-card'
                          }`}
                        >
                          <Link to={item.url} className="flex items-center gap-4 p-4 w-full">
                            <div className={`relative p-2.5 rounded-lg bg-gradient-to-br ${item.gradient} shadow-lg`}>
                              <item.icon className="w-5 h-5 text-white" />
                              <div className="absolute inset-0 rounded-lg bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <span className="font-semibold text-white text-sm block truncate">
                                {item.title}
                              </span>
                              <span className="text-xs text-slate-400 block truncate mt-0.5">
                                {item.description}
                              </span>
                            </div>
                            {!retroMode && location.pathname === item.url && (
                              <div className="w-2 h-8 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full shadow-lg shadow-blue-500/50" />
                            )}
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>

            <SidebarFooter className="border-t border-slate-800/50 p-4">
              <div className="space-y-2">
                <div className="tech-card rounded-xl p-4 group hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-300">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                      <User className="w-5 h-5 text-slate-900" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-white text-sm truncate">Neural Operator</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                        <p className="text-xs text-slate-400 truncate">System Active</p>
                      </div>
                    </div>
                    <Settings className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors duration-300" />
                  </div>
                </div>
                <div className="text-center text-xs text-slate-500">
                  <Link to={createPageUrl("TermsOfService")} className="hover:text-cyan-400 transition">Terms</Link>
                  <span className="mx-1">&bull;</span>
                  <Link to={createPageUrl("PrivacyPolicy")} className="hover:text-cyan-400 transition">Privacy</Link>
                </div>
              </div>
            </SidebarFooter>
          </Sidebar>

          <main className="flex-1 flex flex-col relative">
            <header className="tech-card border-b border-slate-800/50 px-6 py-4 md:hidden">
              <div className="flex items-center gap-4">
                <SidebarTrigger className="tech-button p-2 rounded-lg" />
                <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  MOMO.AI
                </h1>
              </div>
            </header>

            <div className="flex-1 overflow-auto relative">
              {children}
            </div>
          </main>
        </div>
      </SidebarProvider>
    </div>
  );
}
