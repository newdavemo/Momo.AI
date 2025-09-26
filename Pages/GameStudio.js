import React, { useState, useEffect } from "react";
import { Project } from "@/entities/Project";
import { InvokeLLM } from "@/integrations/Core";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
    Gamepad2, 
    Play, 
    Download, 
    Save,
    Loader2,
    Sparkles,
    Rocket,
    Trophy,
    Target,
    Zap
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const GAME_GENRES = [
    "puzzle", "arcade", "platformer", "adventure", "action", 
    "strategy", "rpg", "simulation", "racing", "shooter"
];

const GAME_STYLES = [
    "2D pixel art", "2D cartoon", "3D low-poly", "minimalist", 
    "retro", "modern", "hand-drawn", "neon"
];

const DIFFICULTY_LEVELS = [
    "easy", "medium", "hard", "adaptive"
];

export default function GameStudio() {
    const [prompt, setPrompt] = useState("");
    const [gameName, setGameName] = useState("");
    const [genre, setGenre] = useState("");
    const [style, setStyle] = useState("");
    const [difficulty, setDifficulty] = useState("");
    const [generatedGame, setGeneratedGame] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [gameProjects, setGameProjects] = useState([]);

    useEffect(() => {
        loadGameProjects();
    }, []);

    const loadGameProjects = async () => {
        const games = await Project.filter({type: "game"}, "-updated_date");
        setGameProjects(games);
    };

    const generateGame = async () => {
        if (!prompt.trim()) return;

        setIsGenerating(true);
        try {
            const gamePrompt = `Create a complete, playable browser game with the following specifications:

GAME CONCEPT: ${prompt}
GENRE: ${genre || 'fun and engaging'}
VISUAL STYLE: ${style || 'appealing'}
DIFFICULTY: ${difficulty || 'balanced'}

Requirements:
- Complete HTML5 game using Canvas API or WebGL
- Smooth animations and responsive controls
- Game physics and collision detection
- Score system and win/lose conditions
- Sound effects using Web Audio API
- Mobile-friendly touch controls
- Professional game loop and state management
- Engaging gameplay mechanics
- Clean, modern UI design
- Full game with start screen, gameplay, and game over

Generate complete, production-ready code that runs in any modern browser. Make it fun and addictive!`;

            const result = await InvokeLLM({
                prompt: gamePrompt,
                add_context_from_internet: true
            });

            setGeneratedGame(result);
        } catch (error) {
            console.error("Error generating game:", error);
        } finally {
            setIsGenerating(false);
        }
    };

    const saveProject = async () => {
        if (!generatedGame || !gameName.trim()) return;

        setIsSaving(true);
        try {
            await Project.create({
                name: gameName,
                type: "game",
                description: prompt,
                ai_prompt: prompt,
                generated_code: generatedGame,
                status: "completed",
                tags: [genre, style, difficulty].filter(Boolean)
            });
            
            setGameName("");
            setPrompt("");
            setGeneratedGame("");
            loadGameProjects();
        } catch (error) {
            console.error("Error saving project:", error);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 p-6">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center space-y-4"
                >
                    <div className="flex items-center justify-center gap-3">
                        <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl shadow-lg">
                            <Gamepad2 className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                            AI Game Studio
                        </h1>
                    </div>
                    <p className="text-xl text-purple-200 max-w-2xl mx-auto">
                        Create complete, playable games with AI-powered development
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
                                    <Rocket className="w-5 h-5 text-purple-400" />
                                    Game Designer
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <label className="text-sm font-medium text-purple-200 mb-2 block">
                                        Describe Your Game
                                    </label>
                                    <Textarea
                                        placeholder="e.g., 'A space shooter where you pilot a ship through asteroid fields, collect power-ups, and fight alien bosses. Include particle effects and epic music.'"
                                        value={prompt}
                                        onChange={(e) => setPrompt(e.target.value)}
                                        className="h-32 bg-black/20 border-purple-500/30 text-white placeholder-purple-300"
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
                                                {GAME_GENRES.map(g => (
                                                    <SelectItem key={g} value={g}>{g}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div>
                                        <label className="text-sm font-medium text-purple-200 mb-2 block">Style</label>
                                        <Select value={style} onValueChange={setStyle}>
                                            <SelectTrigger className="bg-black/20 border-purple-500/30 text-white">
                                                <SelectValue placeholder="Select style" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {GAME_STYLES.map(s => (
                                                    <SelectItem key={s} value={s}>{s}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-purple-200 mb-2 block">Difficulty</label>
                                    <Select value={difficulty} onValueChange={setDifficulty}>
                                        <SelectTrigger className="bg-black/20 border-purple-500/30 text-white">
                                            <SelectValue placeholder="Select difficulty" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {DIFFICULTY_LEVELS.map(d => (
                                                <SelectItem key={d} value={d}>{d}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <Button
                                    onClick={generateGame}
                                    disabled={!prompt.trim() || isGenerating}
                                    className="w-full h-12 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium"
                                >
                                    {isGenerating ? (
                                        <>
                                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                            Creating Game...
                                        </>
                                    ) : (
                                        <>
                                            <Sparkles className="w-5 h-5 mr-2" />
                                            Generate Game
                                        </>
                                    )}
                                </Button>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Preview Panel */}
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                    >
                        <AnimatePresence mode="wait">
                            {generatedGame && (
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
                                                    <Trophy className="w-5 h-5 text-green-400" />
                                                    Generated Game
                                                </CardTitle>
                                                <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                                                    Ready to Play
                                                </Badge>
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="space-y-4">
                                                <Input
                                                    placeholder="Game name..."
                                                    value={gameName}
                                                    onChange={(e) => setGameName(e.target.value)}
                                                    className="bg-black/20 border-purple-500/30 text-white"
                                                />
                                                <div className="flex gap-2">
                                                    <Button
                                                        onClick={saveProject}
                                                        disabled={!gameName.trim() || isSaving}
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
                                                                Save Game
                                                            </>
                                                        )}
                                                    </Button>
                                                    <Button variant="outline" className="border-blue-500/30 text-blue-300 hover:bg-blue-500/10">
                                                        <Download className="w-4 h-4 mr-1" />
                                                        Export
                                                    </Button>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card className="bg-white/10 backdrop-blur-md border-purple-500/20">
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2 text-white">
                                                <Play className="w-5 h-5 text-purple-400" />
                                                Game Preview
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="bg-black/30 rounded-lg p-4 min-h-64">
                                                <div className="w-full h-64 bg-slate-800 rounded-lg flex items-center justify-center border-2 border-dashed border-purple-500/30">
                                                    <div className="text-center">
                                                        <Play className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                                                        <p className="text-purple-300">Game will appear here</p>
                                                        <p className="text-sm text-purple-400 mt-2">
                                                            Generated game code ready for deployment
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {!generatedGame && (
                            <Card className="bg-white/5 backdrop-blur-md border-dashed border-purple-500/30">
                                <CardContent className="p-12 text-center">
                                    <Gamepad2 className="w-16 h-16 text-purple-400 mx-auto mb-4" />
                                    <h3 className="text-lg font-medium text-purple-200 mb-2">
                                        Ready to Create
                                    </h3>
                                    <p className="text-purple-400">
                                        Describe your game idea and let AI build it for you
                                    </p>
                                </CardContent>
                            </Card>
                        )}
                    </motion.div>
                </div>

                {/* Recent Games */}
                {gameProjects.length > 0 && (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                    >
                        <h2 className="text-xl font-bold text-white">Recent Game Projects</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {gameProjects.slice(0, 6).map((game, index) => (
                                <motion.div
                                    key={game.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <Card className="bg-white/10 backdrop-blur-md border-purple-500/20 hover:border-purple-500/40 transition-all cursor-pointer group">
                                        <CardHeader className="pb-3">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <CardTitle className="text-white text-lg group-hover:text-purple-400 transition-colors">
                                                        {game.name}
                                                    </CardTitle>
                                                    <div className="flex gap-2 mt-2">
                                                        {game.tags?.slice(0, 2).map(tag => (
                                                            <Badge key={tag} className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                                                                {tag}
                                                            </Badge>
                                                        ))}
                                                    </div>
                                                </div>
                                                <Button variant="ghost" size="icon" className="text-purple-400 group-hover:scale-110 transition-transform">
                                                    <Play className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-purple-200 text-sm line-clamp-2">
                                                {game.description}
                                            </p>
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