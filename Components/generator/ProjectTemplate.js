import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Globe, Smartphone, Database, Gamepad2, ShoppingCart, Users, MessageSquare, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";

const templates = [
    {
        name: "E-commerce Store",
        type: "website",
        icon: ShoppingCart,
        techStack: "Next.js + Prisma",
        gradient: "from-green-500 to-emerald-600",
        prompt: "Build a modern e-commerce platform with product catalog, shopping cart, user authentication, payment processing with Stripe, order management, admin dashboard, and responsive design"
    },
    {
        name: "Social Media App",
        type: "app",
        icon: Users,
        techStack: "React + Node.js",
        gradient: "from-blue-500 to-cyan-600",
        prompt: "Create a social media application with user profiles, posts with images, comments, likes, real-time notifications, friend connections, and news feed algorithm"
    },
    {
        name: "Chat Application",
        type: "website",
        icon: MessageSquare,
        techStack: "Vue.js + Express",
        gradient: "from-purple-500 to-pink-600",
        prompt: "Develop a real-time chat application with group chats, private messages, file sharing, emoji reactions, user presence indicators, and WebSocket connections"
    },
    {
        name: "Analytics Dashboard",
        type: "website",
        icon: BarChart3,
        techStack: "Angular + NestJS",
        gradient: "from-orange-500 to-red-600",
        prompt: "Build a comprehensive analytics dashboard with interactive charts, data visualization, real-time metrics, user management, reporting features, and data export capabilities"
    },
    {
        name: "REST API Service",
        type: "api",
        icon: Database,
        techStack: "Python + FastAPI",
        gradient: "from-indigo-500 to-blue-600",
        prompt: "Create a scalable REST API with user authentication, CRUD operations, database migrations, API documentation, rate limiting, caching, and comprehensive error handling"
    },
    {
        name: "Mobile Game",
        type: "game",
        icon: Gamepad2,
        techStack: "React + Node.js",
        gradient: "from-pink-500 to-rose-600",
        prompt: "Develop an engaging mobile game with player progression, scoring system, leaderboards, achievements, power-ups, smooth animations, and offline play capabilities"
    }
];

export default function ProjectTemplates({ onSelectTemplate }) {
    return (
        <Card 
            className="tech-card border-purple-500/20 relative overflow-hidden"
            style={{
                transform: "perspective(1000px) rotateX(2deg)",
            }}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-pink-500/5 to-rose-500/5 opacity-50" />
            <CardHeader>
                <CardTitle className="flex items-center gap-3 text-white">
                    <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg shadow-lg">
                        <Gamepad2 className="w-5 h-5 text-white" />
                    </div>
                    Project Templates
                    <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                        Quick Start
                    </Badge>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 max-h-80 overflow-y-auto">
                {templates.map((template, index) => (
                    <motion.div
                        key={template.name}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ 
                            scale: 1.02,
                            rotateY: 2
                        }}
                        style={{ transformStyle: "preserve-3d" }}
                    >
                        <Card 
                            className="cursor-pointer border-slate-700/50 bg-slate-800/30 hover:bg-slate-700/50 transition-all duration-300 group"
                            onClick={() => onSelectTemplate(template)}
                        >
                            <CardContent className="p-4">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 bg-gradient-to-r ${template.gradient} rounded-lg shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                        <template.icon className="w-4 h-4 text-white" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-semibold text-white text-sm group-hover:text-purple-400 transition-colors">
                                            {template.name}
                                        </h4>
                                        <div className="flex items-center gap-2 mt-1">
                                            <Badge variant="outline" className="text-xs border-slate-600 text-slate-400">
                                                {template.type}
                                            </Badge>
                                            <Badge variant="outline" className="text-xs border-slate-600 text-slate-400">
                                                {template.techStack}
                                            </Badge>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </CardContent>
        </Card>
    );
}