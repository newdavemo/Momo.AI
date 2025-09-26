import React, { useState, useEffect } from "react";
import { Project } from "@/entities/Project";
import { InvokeLLM } from "@/integrations/Core";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
    Code, 
    Wand2, 
    Download, 
    Save, 
    Play,
    Loader2,
    Sparkles,
    Rocket,
    Globe,
    Smartphone,
    Database
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import CodePreview from "../components/generator/CodePreview";
import ProjectTemplates from "../components/generator/ProjectTemplates";

const PROJECT_TYPES = [
    { value: "website", label: "Website", icon: Globe, description: "Full-stack web applications" },
    { value: "app", label: "Mobile App", icon: Smartphone, description: "Cross-platform mobile apps" },
    { value: "api", label: "API Backend", icon: Database, description: "RESTful API services" },
    { value: "game", label: "Game", icon: Rocket, description: "Interactive games" }
];

const TECH_STACKS = [
    "React + Node.js", "Vue.js + Express", "Next.js + Prisma", "Angular + NestJS",
    "Python + FastAPI", "Django + PostgreSQL", "Ruby on Rails", "PHP + Laravel"
];

export default function CodeGenerator() {
    const [prompt, setPrompt] = useState("");
    const [projectName, setProjectName] = useState("");
    const [projectType, setProjectType] = useState("");
    const [techStack, setTechStack] = useState("");
    const [generatedCode, setGeneratedCode] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [projects, setProjects] = useState([]);

    useEffect(() => {
        loadProjects();
    }, []);

    const loadProjects = async () => {
        const codeProjects = await Project.filter({ type: { $in: ["website", "app", "api"] } }, "-updated_date");
        setProjects(codeProjects);
    };

    const generateCode = async () => {
        if (!prompt.trim()) return;

        setIsGenerating(true);
        try {
            const codePrompt = `Generate a complete, production-ready ${projectType || 'application'} with the following requirements:

PROJECT BRIEF: ${prompt}
TECH STACK: ${techStack || 'modern web technologies'}
PROJECT TYPE: ${projectType || 'web application'}

Requirements:
- Clean, well-commented code
- Modern best practices and patterns
- Responsive design (if frontend)
- Error handling and validation
- Security considerations
- Database schema (if applicable)
- API endpoints (if applicable)
- Deployment configuration

Provide the complete file structure and all necessary code files. Make it production-ready and professionally structured.`;

            const result = await InvokeLLM({
                prompt: codePrompt,
                add_context_from_internet: true
            });

            setGeneratedCode(result);
        } catch (error) {
            console.error("Error generating code:", error);
        } finally {
            setIsGenerating(false);
        }
    };

    const saveProject = async () => {
        if (!generatedCode || !projectName.trim()) return;

        setIsSaving(true);
        try {
            await Project.create({
                name: projectName,
                type: projectType || "app",
                description: prompt,
                ai_prompt: prompt,
                generated_code: generatedCode,
                status: "completed",
                tags: [projectType, techStack].filter(Boolean)
            });
            
            setProjectName("");
            setPrompt("");
            setGeneratedCode("");
            loadProjects();
        } catch (error) {
            console.error("Error saving project:", error);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="min-h-screen bg-transparent p-6">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* 3D Hero Header */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center space-y-6"
                >
                    <div className="relative inline-block">
                        <motion.div 
                            animate={{ rotateY: [0, 360] }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="w-24 h-24 mx-auto mb-6 relative"
                            style={{
                                transformStyle: "preserve-3d",
                                background: "linear-gradient(145deg, #0ea5e9, #3b82f6, #8b5cf6)",
                                borderRadius: "20px",
                                boxShadow: `
                                    0 25px 50px rgba(59, 130, 246, 0.3),
                                    inset 0 1px 0 rgba(255, 255, 255, 0.2)
                                `
                            }}
                        >
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Code className="w-12 h-12 text-white drop-shadow-lg" />
                            </div>
                        </motion.div>
                    </div>
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-5xl font-bold bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent"
                    >
                        AI Code Generator
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed"
                    >
                        Transform your ideas into production-ready code with advanced AI synthesis
                    </motion.p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Creation Panel */}
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                    >
                        <Card 
                            className="tech-card border-emerald-500/20 relative overflow-hidden group"
                            style={{
                                transform: "perspective(1000px) rotateX(2deg)",
                                transition: "all 0.3s ease"
                            }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <CardHeader>
                                <CardTitle className="flex items-center gap-3 text-white">
                                    <div className="p-2 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg shadow-lg">
                                        <Wand2 className="w-5 h-5 text-white" />
                                    </div>
                                    Code Synthesis Engine
                                    <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30">
                                        Advanced AI
                                    </Badge>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <label className="text-sm font-semibold text-slate-300 mb-3 block">
                                        Describe Your Project
                                    </label>
                                    <Textarea
                                        placeholder="e.g., 'Build a modern e-commerce platform with user authentication, payment processing, inventory management, and admin dashboard...'"
                                        value={prompt}
                                        onChange={(e) => setPrompt(e.target.value)}
                                        className="h-32 bg-slate-900/50 border-slate-700 text-white placeholder-slate-400 backdrop-blur-sm resize-none"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-sm font-semibold text-slate-300 mb-2 block">Project Type</label>
                                        <Select value={projectType} onValueChange={setProjectType}>
                                            <SelectTrigger className="bg-slate-900/50 border-slate-700 text-white">
                                                <SelectValue placeholder="Select type" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {PROJECT_TYPES.map(type => (
                                                    <SelectItem key={type.value} value={type.value}>
                                                        <div className="flex items-center gap-2">
                                                            <type.icon className="w-4 h-4" />
                                                            {type.label}
                                                        </div>
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div>
                                        <label className="text-sm font-semibold text-slate-300 mb-2 block">Tech Stack</label>
                                        <Select value={techStack} onValueChange={setTechStack}>
                                            <SelectTrigger className="bg-slate-900/50 border-slate-700 text-white">
                                                <SelectValue placeholder="Choose stack" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {TECH_STACKS.map(stack => (
                                                    <SelectItem key={stack} value={stack}>{stack}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <Button
                                        onClick={generateCode}
                                        disabled={!prompt.trim() || isGenerating}
                                        className="w-full h-14 bg-gradient-to-r from-emerald-600 via-cyan-600 to-blue-600 hover:from-emerald-700 hover:via-cyan-700 hover:to-blue-700 text-white font-semibold text-lg shadow-2xl shadow-emerald-500/25"
                                        style={{
                                            transform: "perspective(1000px) rotateX(-2deg)",
                                            boxShadow: isGenerating 
                                                ? "0 10px 40px rgba(16, 185, 129, 0.4)" 
                                                : "0 10px 25px rgba(16, 185, 129, 0.3)"
                                        }}
                                    >
                                        {isGenerating ? (
                                            <>
                                                <Loader2 className="w-6 h-6 mr-3 animate-spin" />
                                                Synthesizing Code...
                                            </>
                                        ) : (
                                            <>
                                                <Sparkles className="w-6 h-6 mr-3" />
                                                Generate Code
                                            </>
                                        )}
                                    </Button>
                                </motion.div>
                            </CardContent>
                        </Card>

                        <ProjectTemplates onSelectTemplate={(template) => {
                            setPrompt(template.prompt);
                            setProjectType(template.type);
                            setTechStack(template.techStack);
                        }} />
                    </motion.div>

                    {/* Preview Panel */}
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                    >
                        <AnimatePresence mode="wait">
                            {generatedCode && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                                    className="space-y-4"
                                >
                                    <Card 
                                        className="tech-card border-green-500/20 relative overflow-hidden group"
                                        style={{
                                            transform: "perspective(1000px) rotateX(2deg)",
                                        }}
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                        <CardHeader>
                                            <div className="flex justify-between items-center">
                                                <CardTitle className="flex items-center gap-3 text-white">
                                                    <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg shadow-lg">
                                                        <Code className="w-5 h-5 text-white" />
                                                    </div>
                                                    Generated Code
                                                </CardTitle>
                                                <Badge className="bg-green-500/20 text-green-300 border-green-500/30 animate-pulse">
                                                    Ready for Use
                                                </Badge>
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="space-y-4">
                                                <Input
                                                    placeholder="Project name..."
                                                    value={projectName}
                                                    onChange={(e) => setProjectName(e.target.value)}
                                                    className="bg-slate-900/50 border-slate-700 text-white"
                                                />
                                                <div className="flex gap-3">
                                                    <Button
                                                        onClick={saveProject}
                                                        disabled={!projectName.trim() || isSaving}
                                                        className="flex-1 bg-green-600 hover:bg-green-700 shadow-lg shadow-green-500/25"
                                                    >
                                                        {isSaving ? (
                                                            <>
                                                                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                                                Saving...
                                                            </>
                                                        ) : (
                                                            <>
                                                                <Save className="w-4 h-4 mr-2" />
                                                                Save Project
                                                            </>
                                                        )}
                                                    </Button>
                                                    <Button 
                                                        variant="outline" 
                                                        className="border-blue-500/30 text-blue-300 hover:bg-blue-500/10"
                                                    >
                                                        <Download className="w-4 h-4 mr-1" />
                                                        Export
                                                    </Button>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <CodePreview code={generatedCode} />
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {!generatedCode && (
                            <Card 
                                className="tech-card border-dashed border-slate-600/50"
                                style={{
                                    transform: "perspective(1000px) rotateX(2deg)",
                                }}
                            >
                                <CardContent className="p-12 text-center">
                                    <motion.div
                                        animate={{ 
                                            rotateY: [0, 360],
                                            scale: [1, 1.1, 1]
                                        }}
                                        transition={{ 
                                            rotateY: { duration: 10, repeat: Infinity, ease: "linear" },
                                            scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                                        }}
                                        className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-slate-600 to-slate-500 rounded-2xl flex items-center justify-center"
                                        style={{ transformStyle: "preserve-3d" }}
                                    >
                                        <Code className="w-10 h-10 text-slate-300" />
                                    </motion.div>
                                    <h3 className="text-2xl font-bold text-slate-300 mb-3">
                                        Ready to Code
                                    </h3>
                                    <p className="text-slate-500 text-lg">
                                        Describe your project and watch AI create production-ready code
                                    </p>
                                </CardContent>
                            </Card>
                        )}
                    </motion.div>
                </div>

                {/* Recent Projects with 3D Cards */}
                {projects.length > 0 && (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="space-y-6"
                    >
                        <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                                <Rocket className="w-4 h-4 text-white" />
                            </div>
                            Recent Code Projects
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {projects.slice(0, 6).map((project, index) => {
                                const ProjectIcon = PROJECT_TYPES.find(t => t.value === project.type)?.icon || Code;
                                return (
                                    <motion.div
                                        key={project.id}
                                        initial={{ opacity: 0, y: 20, rotateX: 10 }}
                                        animate={{ opacity: 1, y: 0, rotateX: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        whileHover={{ 
                                            scale: 1.05, 
                                            rotateY: 5,
                                            z: 50
                                        }}
                                        style={{ transformStyle: "preserve-3d" }}
                                    >
                                        <Card className="tech-card border-emerald-500/20 hover:border-emerald-500/40 transition-all cursor-pointer group h-full">
                                            <CardHeader className="pb-3">
                                                <div className="flex items-start justify-between">
                                                    <div className="flex items-center gap-3">
                                                        <div className="p-3 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                                                            <ProjectIcon className="w-5 h-5 text-white" />
                                                        </div>
                                                        <div>
                                                            <CardTitle className="text-white text-lg group-hover:text-emerald-400 transition-colors">
                                                                {project.name}
                                                            </CardTitle>
                                                            <Badge className="mt-1 bg-emerald-500/20 text-emerald-300 border-emerald-500/30">
                                                                {project.type}
                                                            </Badge>
                                                        </div>
                                                    </div>
                                                    <Button variant="ghost" size="icon" className="text-slate-400 hover:text-emerald-400">
                                                        <Play className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </CardHeader>
                                            <CardContent>
                                                <p className="text-slate-400 text-sm line-clamp-2">
                                                    {project.description}
                                                </p>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
}