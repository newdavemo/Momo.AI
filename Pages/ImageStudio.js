import React, { useState, useEffect } from "react";
import { CreativeProject } from "@/entities/CreativeProject";
import { GenerateImage, InvokeLLM } from "@/integrations/Core";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
    Image as ImageIcon, 
    Wand2,
    Download, 
    Save,
    Loader2,
    Palette,
    Crop,
    Sparkles,
    Upload
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ImagePreview from "../components/creative/ImagePreview";
import ImageEditor from "../components/creative/ImageEditor";
import StyleTemplates from "../components/creative/StyleTemplates";

const IMAGE_STYLES = [
    "photorealistic", "digital art", "oil painting", "watercolor", "sketch",
    "cartoon", "anime", "pixel art", "abstract", "minimalist", "vintage"
];

const IMAGE_SIZES = [
    { label: "Square (1024x1024)", value: "1024x1024" },
    { label: "Portrait (768x1024)", value: "768x1024" },
    { label: "Landscape (1024x768)", value: "1024x768" },
    { label: "Wide (1536x768)", value: "1536x768" }
];

export default function ImageStudio() {
    const [activeTab, setActiveTab] = useState("generate");
    const [prompt, setPrompt] = useState("");
    const [title, setTitle] = useState("");
    const [style, setStyle] = useState("");
    const [size, setSize] = useState("1024x1024");
    const [generatedImage, setGeneratedImage] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [projects, setProjects] = useState([]);
    const [editingImage, setEditingImage] = useState(null);

    useEffect(() => {
        loadProjects();
    }, []);

    const loadProjects = async () => {
        const imageProjects = await CreativeProject.filter({type: "image"}, "-updated_date");
        setProjects(imageProjects);
    };

    const generateImage = async () => {
        if (!prompt.trim()) return;

        setIsGenerating(true);
        try {
            const enhancedPrompt = `${prompt}${style ? `, ${style} style` : ''}, high quality, professional, detailed`;
            
            const result = await GenerateImage({
                prompt: enhancedPrompt
            });

            setGeneratedImage(result.url);
        } catch (error) {
            console.error("Error generating image:", error);
        } finally {
            setIsGenerating(false);
        }
    };

    const saveProject = async () => {
        if (!generatedImage || !title.trim()) return;

        setIsSaving(true);
        try {
            const [width, height] = size.split('x').map(Number);
            
            await CreativeProject.create({
                title,
                type: "image",
                description: prompt,
                ai_prompt: prompt,
                media_urls: [generatedImage],
                status: "completed",
                genre: style,
                dimensions: { width, height },
                settings: {
                    size,
                    generated_at: new Date().toISOString()
                },
                tags: [style, size].filter(Boolean)
            });
            
            setTitle("");
            setPrompt("");
            setGeneratedImage("");
            loadProjects();
        } catch (error) {
            console.error("Error saving project:", error);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-teal-900 via-blue-900 to-purple-900 p-6">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center space-y-4"
                >
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="p-3 bg-gradient-to-r from-teal-500 to-blue-600 rounded-xl">
                            <ImageIcon className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
                            AI Image Studio
                        </h1>
                    </div>
                    <p className="text-xl text-teal-200 max-w-2xl mx-auto">
                        Create, edit, and enhance images with artificial intelligence
                    </p>
                </motion.div>

                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                    <TabsList className="grid w-full grid-cols-2 bg-white/10 backdrop-blur-md">
                        <TabsTrigger value="generate" className="data-[state=active]:bg-teal-500/20 data-[state=active]:text-teal-200">
                            <Sparkles className="w-4 h-4 mr-2" />
                            Generate
                        </TabsTrigger>
                        <TabsTrigger value="edit" className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-200">
                            <Crop className="w-4 h-4 mr-2" />
                            Edit & Enhance
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="generate" className="mt-8">
                        <div className="grid lg:grid-cols-2 gap-8">
                            {/* Generation Panel */}
                            <motion.div 
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="space-y-6"
                            >
                                <Card className="bg-white/10 backdrop-blur-md border-teal-500/20">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2 text-white">
                                            <Wand2 className="w-5 h-5 text-teal-400" />
                                            Image Generator
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-6">
                                        <div>
                                            <label className="text-sm font-medium text-teal-200 mb-2 block">
                                                Describe Your Image
                                            </label>
                                            <Textarea
                                                placeholder="e.g., 'A majestic dragon soaring over a mystical forest at sunset, with golden light filtering through ancient trees'"
                                                value={prompt}
                                                onChange={(e) => setPrompt(e.target.value)}
                                                className="h-24 bg-black/20 border-teal-500/30 text-white placeholder-teal-300"
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="text-sm font-medium text-teal-200 mb-2 block">Style</label>
                                                <Select value={style} onValueChange={setStyle}>
                                                    <SelectTrigger className="bg-black/20 border-teal-500/30 text-white">
                                                        <SelectValue placeholder="Select style" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {IMAGE_STYLES.map(s => (
                                                            <SelectItem key={s} value={s}>{s}</SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            </div>

                                            <div>
                                                <label className="text-sm font-medium text-teal-200 mb-2 block">Size</label>
                                                <Select value={size} onValueChange={setSize}>
                                                    <SelectTrigger className="bg-black/20 border-teal-500/30 text-white">
                                                        <SelectValue placeholder="Select size" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {IMAGE_SIZES.map(s => (
                                                            <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                        </div>

                                        <Button
                                            onClick={generateImage}
                                            disabled={!prompt.trim() || isGenerating}
                                            className="w-full h-12 bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white font-medium"
                                        >
                                            {isGenerating ? (
                                                <>
                                                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                                    Generating Image...
                                                </>
                                            ) : (
                                                <>
                                                    <Sparkles className="w-5 h-5 mr-2" />
                                                    Generate Image
                                                </>
                                            )}
                                        </Button>
                                    </CardContent>
                                </Card>

                                <StyleTemplates onSelectTemplate={(template) => {
                                    setPrompt(template.prompt);
                                    setStyle(template.style);
                                }} />
                            </motion.div>

                            {/* Preview Panel */}
                            <motion.div 
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="space-y-6"
                            >
                                <AnimatePresence mode="wait">
                                    {generatedImage && (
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
                                                            <ImageIcon className="w-5 h-5 text-green-400" />
                                                            Generated Image
                                                        </CardTitle>
                                                        <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                                                            Ready
                                                        </Badge>
                                                    </div>
                                                </CardHeader>
                                                <CardContent>
                                                    <div className="space-y-4">
                                                        <Input
                                                            placeholder="Image title..."
                                                            value={title}
                                                            onChange={(e) => setTitle(e.target.value)}
                                                            className="bg-black/20 border-teal-500/30 text-white"
                                                        />
                                                        <div className="flex gap-2">
                                                            <Button
                                                                onClick={saveProject}
                                                                disabled={!title.trim() || isSaving}
                                                                className="flex-1 bg-green-600 hover:bg-green-700"
                                                            >
                                                                {isSaving ? (
                                                                    <>
                                                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                                                        Saving...
                                                                    </>
                                                                ) : (
                                                                    <>
                                                                        <Save className="w-4 h-4 mr-2" />
                                                                        Save
                                                                    </>
                                                                )}
                                                            </Button>
                                                            <Button
                                                                onClick={() => setEditingImage(generatedImage)}
                                                                variant="outline"
                                                                className="border-blue-500/30 text-blue-400 hover:bg-blue-500/10"
                                                            >
                                                                <Crop className="w-4 h-4 mr-1" />
                                                                Edit
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </CardContent>
                                            </Card>

                                            <ImagePreview imageUrl={generatedImage} />
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                {!generatedImage && (
                                    <Card className="bg-white/5 backdrop-blur-md border-dashed border-teal-500/30">
                                        <CardContent className="p-12 text-center">
                                            <ImageIcon className="w-16 h-16 text-teal-400 mx-auto mb-4" />
                                            <h3 className="text-lg font-medium text-teal-200 mb-2">
                                                Ready to Create
                                            </h3>
                                            <p className="text-teal-400">
                                                Describe your image and let AI bring it to life
                                            </p>
                                        </CardContent>
                                    </Card>
                                )}
                            </motion.div>
                        </div>
                    </TabsContent>

                    <TabsContent value="edit" className="mt-8">
                        <ImageEditor
                            editingImage={editingImage}
                            onImageSelect={setEditingImage}
                        />
                    </TabsContent>
                </Tabs>

                {/* Recent Projects */}
                {projects.length > 0 && (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                    >
                        <h2 className="text-xl font-bold text-white">Recent Image Projects</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {projects.slice(0, 8).map((project, index) => (
                                <motion.div
                                    key={project.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    onClick={() => setEditingImage(project.media_urls?.[0])}
                                    className="cursor-pointer"
                                >
                                    <Card className="bg-white/10 backdrop-blur-md border-teal-500/20 hover:border-teal-500/40 transition-all overflow-hidden">
                                        <CardContent className="p-0">
                                            {project.media_urls?.[0] ? (
                                                <img
                                                    src={project.media_urls[0]}
                                                    alt={project.title}
                                                    className="w-full h-48 object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-48 bg-gradient-to-br from-teal-500/20 to-blue-500/20 flex items-center justify-center">
                                                    <ImageIcon className="w-12 h-12 text-teal-400" />
                                                </div>
                                            )}
                                            <div className="p-3">
                                                <h3 className="font-medium text-white truncate">{project.title}</h3>
                                                <Badge className="mt-1 bg-teal-500/20 text-teal-300 border-teal-500/30 text-xs">
                                                    {project.genre}
                                                </Badge>
                                            </div>
                                        </CardContent>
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