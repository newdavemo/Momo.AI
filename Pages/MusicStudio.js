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
    Music, 
    Play, 
    Pause,
    Download, 
    Save,
    Loader2,
    Volume2,
    Clock,
    Wand2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import MusicPreview from "../components/creative/MusicPreview";
import GenreTemplates from "../components/creative/GenreTemplates";

const MUSIC_GENRES = [
    "electronic", "ambient", "classical", "jazz", "rock", "pop", 
    "hip-hop", "techno", "house", "dubstep", "chillhop", "lo-fi"
];

const MUSIC_MOODS = [
    "energetic", "relaxing", "dark", "uplifting", "mysterious", 
    "romantic", "aggressive", "peaceful", "nostalgic", "futuristic"
];

export default function MusicStudio() {
    const [prompt, setPrompt] = useState("");
    const [title, setTitle] = useState("");
    const [genre, setGenre] = useState("");
    const [mood, setMood] = useState("");
    const [duration, setDuration] = useState([60]);
    const [tempo, setTempo] = useState([120]);
    const [generatedMusic, setGeneratedMusic] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [projects, setProjects] = useState([]);

    useEffect(() => {
        loadProjects();
    }, []);

    const loadProjects = async () => {
        const musicProjects = await CreativeProject.filter({type: "music"}, "-updated_date");
        setProjects(musicProjects);
    };

    const generateMusic = async () => {
        if (!prompt.trim()) return;

        setIsGenerating(true);
        try {
            const musicPrompt = `Create a complete, playable music composition with the following specifications:

MUSIC BRIEF: ${prompt}
GENRE: ${genre || 'versatile'}
MOOD: ${mood || 'balanced'}  
DURATION: ${duration[0]} seconds
TEMPO: ${tempo[0]} BPM

Generate HTML5 audio code that creates music using Web Audio API, including:
- Multiple instrument layers (bass, melody, drums, harmony)
- Dynamic progression with intro, verses, chorus, outro
- Professional mixing and effects
- Real-time synthesis using oscillators and audio nodes
- Export functionality for download

Make it sound professional and engaging. Include full JavaScript code that can run in a browser.`;

            const result = await InvokeLLM({
                prompt: musicPrompt,
                add_context_from_internet: true
            });

            setGeneratedMusic(result);
        } catch (error) {
            console.error("Error generating music:", error);
        } finally {
            setIsGenerating(false);
        }
    };

    const saveProject = async () => {
        if (!generatedMusic || !title.trim()) return;

        setIsSaving(true);
        try {
            await CreativeProject.create({
                title,
                type: "music",
                description: prompt,
                ai_prompt: prompt,
                generated_content: generatedMusic,
                status: "completed",
                duration: duration[0],
                genre,
                settings: {
                    mood,
                    tempo: tempo[0],
                    generated_at: new Date().toISOString()
                },
                tags: [genre, mood, `${tempo[0]}bpm`].filter(Boolean)
            });
            
            setTitle("");
            setPrompt("");
            setGeneratedMusic("");
            loadProjects();
        } catch (error) {
            console.error("Error saving project:", error);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-6">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center space-y-4"
                >
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl">
                            <Music className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                            AI Music Studio
                        </h1>
                    </div>
                    <p className="text-xl text-purple-200 max-w-2xl mx-auto">
                        Compose, generate, and produce professional music with AI
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Creation Panel */}
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                    >
                        <Card className="bg-white/10 backdrop-blur-md border-purple-500/20">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-white">
                                    <Wand2 className="w-5 h-5 text-purple-400" />
                                    Music Composer
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <label className="text-sm font-medium text-purple-200 mb-2 block">
                                        Describe Your Music
                                    </label>
                                    <Textarea
                                        placeholder="e.g., 'An uplifting electronic track with ethereal pads, driving bass, and cinematic elements perfect for a sci-fi movie soundtrack'"
                                        value={prompt}
                                        onChange={(e) => setPrompt(e.target.value)}
                                        className="h-24 bg-black/20 border-purple-500/30 text-white placeholder-purple-300"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-sm font-medium text-purple-200 mb-2 block">Genre</label>
                                        <Select value={genre} onValueChange={setGenre}>
                                            <SelectTrigger className="bg-black/20 border-purple-500/30 text-white">
                                                <SelectValue placeholder="Select genre" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {MUSIC_GENRES.map(g => (
                                                    <SelectItem key={g} value={g}>{g}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div>
                                        <label className="text-sm font-medium text-purple-200 mb-2 block">Mood</label>
                                        <Select value={mood} onValueChange={setMood}>
                                            <SelectTrigger className="bg-black/20 border-purple-500/30 text-white">
                                                <SelectValue placeholder="Select mood" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {MUSIC_MOODS.map(m => (
                                                    <SelectItem key={m} value={m}>{m}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label className="text-sm font-medium text-purple-200 mb-2 block">
                                            Duration: {duration[0]} seconds
                                        </label>
                                        <Slider
                                            value={duration}
                                            onValueChange={setDuration}
                                            max={300}
                                            min={15}
                                            step={5}
                                            className="w-full"
                                        />
                                    </div>

                                    <div>
                                        <label className="text-sm font-medium text-purple-200 mb-2 block">
                                            Tempo: {tempo[0]} BPM
                                        </label>
                                        <Slider
                                            value={tempo}
                                            onValueChange={setTempo}
                                            max={180}
                                            min={60}
                                            step={5}
                                            className="w-full"
                                        />
                                    </div>
                                </div>

                                <Button
                                    onClick={generateMusic}
                                    disabled={!prompt.trim() || isGenerating}
                                    className="w-full h-12 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium"
                                >
                                    {isGenerating ? (
                                        <>
                                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                            Composing Music...
                                        </>
                                    ) : (
                                        <>
                                            <Music className="w-5 h-5 mr-2" />
                                            Generate Music
                                        </>
                                    )}
                                </Button>
                            </CardContent>
                        </Card>

                        <GenreTemplates onSelectTemplate={(template) => {
                            setPrompt(template.prompt);
                            setGenre(template.genre);
                            setMood(template.mood);
                        }} />
                    </motion.div>

                    {/* Preview Panel */}
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                    >
                        <AnimatePresence mode="wait">
                            {generatedMusic && (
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
                                                    <Music className="w-5 h-5 text-green-400" />
                                                    Generated Music
                                                </CardTitle>
                                                <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                                                    Ready to Play
                                                </Badge>
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="space-y-4">
                                                <Input
                                                    placeholder="Music title..."
                                                    value={title}
                                                    onChange={(e) => setTitle(e.target.value)}
                                                    className="bg-black/20 border-purple-500/30 text-white"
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
                                                            Save Music Project
                                                        </>
                                                    )}
                                                </Button>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <MusicPreview code={generatedMusic} />
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {!generatedMusic && (
                            <Card className="bg-white/5 backdrop-blur-md border-dashed border-purple-500/30">
                                <CardContent className="p-12 text-center">
                                    <Music className="w-16 h-16 text-purple-400 mx-auto mb-4" />
                                    <h3 className="text-lg font-medium text-purple-200 mb-2">
                                        Ready to Compose
                                    </h3>
                                    <p className="text-purple-400">
                                        Describe your musical vision and let AI create it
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
                        <h2 className="text-xl font-bold text-white">Recent Music Projects</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {projects.slice(0, 6).map((project, index) => (
                                <motion.div
                                    key={project.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <Card className="bg-white/10 backdrop-blur-md border-purple-500/20 hover:border-purple-500/40 transition-all cursor-pointer">
                                        <CardHeader className="pb-3">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <CardTitle className="text-white text-lg">{project.title}</CardTitle>
                                                    <div className="flex gap-2 mt-2">
                                                        <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                                                            {project.genre}
                                                        </Badge>
                                                        <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                                                            <Clock className="w-3 h-3 mr-1" />
                                                            {project.duration}s
                                                        </Badge>
                                                    </div>
                                                </div>
                                                <Button variant="ghost" size="icon" className="text-purple-400">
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