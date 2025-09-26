import React, { useState, useEffect } from "react";
import { CreativeProject } from "@/entities/CreativeProject";
import { InvokeLLM } from "@/integrations/Core";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { 
    Zap, 
    Play, 
    Pause,
    Download, 
    Save,
    Loader2,
    Clock,
    Layers,
    Wand2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AnimationPreview from "../components/creative/AnimationPreview";
import AnimationTemplates from "../components/creative/AnimationTemplates";

const ANIMATION_STYLES = [
    "2D cartoon", "3D realistic", "minimalist", "hand-drawn", "digital art",
    "pixel art", "watercolor", "vector graphics", "clay animation", "sketch"
];

const ANIMATION_TYPES = [
    "character animation", "logo animation", "explainer video", "motion graphics",
    "particle effects", "morphing", "kinetic typography", "loading animation"
];

export default function AnimationStudio() {
    const [prompt, setPrompt] = useState("");
    const [title, setTitle] = useState("");
    const [style, setStyle] = useState("");
    const [type, setType] = useState("");
    const [duration, setDuration] = useState([3]);
    const [framerate, setFramerate] = useState([30]);
    const [generatedAnimation, setGeneratedAnimation] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [projects, setProjects] = useState([]);

    useEffect(() => {
        loadProjects();
    }, []);

    const loadProjects = async () => {
        const animationProjects = await CreativeProject.filter({type: "animation"}, "-updated_date");
        setProjects(animationProjects);
    };

    const generateAnimation = async () => {
        if (!prompt.trim()) return;

        setIsGenerating(true);
        try {
            const animationPrompt = `Create a complete, interactive animation with the following specifications:

ANIMATION BRIEF: ${prompt}
STYLE: ${style || 'modern'}
TYPE: ${type || 'general animation'}
DURATION: ${duration[0]} seconds
FRAMERATE: ${framerate[0]} fps

Generate HTML5 animation code using:
- Canvas API or SVG for graphics
- CSS3 animations and transforms
- JavaScript for complex movements and interactions
- Smooth easing functions and transitions
- Professional timing and choreography
- Interactive controls (play/pause/speed)

Create a visually stunning animation that can run smoothly in any browser. Include full HTML, CSS, and JavaScript code.`;

            const result = await InvokeLLM({
                prompt: animationPrompt,
                add_context_from_internet: true
            });

            setGeneratedAnimation(result);
        } catch (error) {
            console.error("Error generating animation:", error);
        } finally {
            setIsGenerating(false);
        }
    };

    const saveProject = async () => {
        if (!generatedAnimation || !title.trim()) return;

        setIsSaving(true);
        try {
            await CreativeProject.create({
                title,
                type: "animation",
                description: prompt,
                ai_prompt: prompt,
                generated_content: generatedAnimation,
                status: "completed",
                duration: duration[0],
                genre: style,
                settings: {
                    animation_type: type,
                    framerate: framerate[0],
                    generated_at: new Date().toISOString()
                },
                tags: [style, type, `${duration[0]}s`].filter(Boolean)
            });
            
            setTitle("");
            setPrompt("");
            setGeneratedAnimation("");
            loadProjects();
        } catch (error) {
            console.error("Error saving project:", error);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-900 via-red-900 to-pink-900 p-6">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center space-y-4"
                >
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="p-3 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl">
                            <Zap className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                            AI Animation Studio
                        </h1>
                    </div>
                    <p className="text-xl text-orange-200 max-w-2xl mx-auto">
                        Create stunning animations and motion graphics with AI
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Creation Panel */}
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                    >
                        <Card className="bg-white/10 backdrop-blur-md border-orange-500/20">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-white">
                                    <Wand2 className="w-5 h-5 text-orange-400" />
                                    Animation Creator
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <label className="text-sm font-medium text-orange-200 mb-2 block">
                                        Describe Your Animation
                                    </label>
                                    <Textarea
                                        placeholder="e.g., 'A cute robot character walking in a loop with bouncy movements and glowing eyes, set against a futuristic cityscape'"
                                        value={prompt}
                                        onChange={(e) => setPrompt(e.target.value)}
                                        className="h-24 bg-black/20 border-orange-500/30 text-white placeholder-orange-300"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-sm font-medium text-orange-200 mb-2 block">Style</label>
                                        <Select value={style} onValueChange={setStyle}>
                                            <SelectTrigger className="bg-black/20 border-orange-500/30 text-white">
                                                <SelectValue placeholder="Select style" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {ANIMATION_STYLES.map(s => (
                                                    <SelectItem key={s} value={s}>{s}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div>
                                        <label className="text-sm font-medium text-orange-200 mb-2 block">Type</label>
                                        <Select value={type} onValueChange={setType}>
                                            <SelectTrigger className="bg-black/20 border-orange-500/30 text-white">
                                                <SelectValue placeholder="Select type" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {ANIMATION_TYPES.map(t => (
                                                    <SelectItem key={t} value={t}>{t}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label className="text-sm font-medium text-orange-200 mb-2 block">
                                            Duration: {duration[0]} seconds
                                        </label>
                                        <Slider
                                            value={duration}
                                            onValueChange={setDuration}
                                            max={10}
                                            min={1}
                                            step={0.5}
                                            className="w-full"
                                        />
                                    </div>

                                    <div>
                                        <label className="text-sm font-medium text-orange-200 mb-2 block">
                                            Framerate: {framerate[0]} fps
                                        </label>
                                        <Slider
                                            value={framerate}
                                            onValueChange={setFramerate}
                                            max={60}
                                            min={15}
                                            step={5}
                                            className="w-full"
                                        />
                                    </div>
                                </div>

                                <Button
                                    onClick={generateAnimation}
                                    disabled={!prompt.trim() || isGenerating}
                                    className="w-full h-12 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white font-medium"
                                >
                                    {isGenerating ? (
                                        <>
                                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                            Creating Animation...
                                        </>
                                    ) : (
                                        <>
                                            <Zap className="w-5 h-5 mr-2" />
                                            Generate Animation
                                        </>
                                    )}
                                </Button>
                            </CardContent>
                        </Card>

                        <AnimationTemplates onSelectTemplate={(template) => {
                            setPrompt(template.prompt);
                            setStyle(template.style);
                            setType(template.type);
                        }} />
                    </motion.div>

                    {/* Preview Panel */}
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                    >
                        <AnimatePresence mode="wait">
                            {generatedAnimation && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="space-y-4"
                                >
                                    <Card className="bg-white/10 backdrop-blur-md border-green-500/20">
                                        <CardHeader>
                                            <div className="flex justify-between items-center">
                                                <CardTitle className="flex items-center gap-2 text-white">
                                                    <Layers className="w-5 h-5 text-green-400" />
                                                    Generated Animation
                                                </CardTitle>
                                                <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                                                    Ready to Play
                                                </Badge>
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="space-y-4">
                                                <Input
                                                    placeholder="Animation title..."
                                                    value={title}
                                                    onChange={(e) => setTitle(e.target.value)}
                                                    className="bg-black/20 border-orange-500/30 text-white"
                                                />
                                                <Button
                                                    onClick={saveProject}
                                                    disabled={!title.trim() || isSaving}
                                                    className="w-full bg-green-600 hover:bg-green-700"
                                                >
                                                    {isSaving ? (
                                                        <>
                                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                                            Saving...
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Save className="w-4 h-4 mr-2" />
                                                            Save Animation Project
                                                        </>
                                                    )}
                                                </Button>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <AnimationPreview code={generatedAnimation} />
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {!generatedAnimation && (
                            <Card className="bg-white/5 backdrop-blur-md border-dashed border-orange-500/30">
                                <CardContent className="p-12 text-center">
                                    <Zap className="w-16 h-16 text-orange-400 mx-auto mb-4" />
                                    <h3 className="text-lg font-medium text-orange-200 mb-2">
                                        Ready to Animate
                                    </h3>
                                    <p className="text-orange-400">
                                        Describe your animation vision and let AI bring it to life
                                    </p>
                                </CardContent>
                            </Card>
                        )}
                    </motion.div>
                </div>

                {/* Recent Projects */}
                {projects.length > 0 && (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                    >
                        <h2 className="text-xl font-bold text-white">Recent Animation Projects</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {projects.slice(0, 6).map((project, index) => (
                                <motion.div
                                    key={project.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <Card className="bg-white/10 backdrop-blur-md border-orange-500/20 hover:border-orange-500/40 transition-all cursor-pointer">
                                        <CardHeader className="pb-3">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <CardTitle className="text-white text-lg">{project.title}</CardTitle>
                                                    <div className="flex gap-2 mt-2">
                                                        <Badge className="bg-orange-500/20 text-orange-300 border-orange-500/30">
                                                            {project.genre}
                                                        </Badge>
                                                        <Badge className="bg-red-500/20 text-red-300 border-red-500/30">
                                                            <Clock className="w-3 h-3 mr-1" />
                                                            {project.duration}s
                                                        </Badge>
                                                    </div>
                                                </div>
                                                <Button variant="ghost" size="icon" className="text-orange-400">
                                                    <Play className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </CardHeader>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
}