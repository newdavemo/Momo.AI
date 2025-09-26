import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Music, Wand2 } from 'lucide-react';
import { motion } from 'framer-motion';

const genreTemplates = [
    {
        genre: "electronic",
        mood: "energetic",
        prompt: "High-energy electronic dance track with pulsing bass, ethereal synth pads, and driving 4/4 beat perfect for a nightclub"
    },
    {
        genre: "ambient",
        mood: "peaceful",
        prompt: "Dreamy ambient soundscape with gentle piano, warm strings, and nature sounds creating a meditative atmosphere"
    },
    {
        genre: "lo-fi",
        mood: "nostalgic",
        prompt: "Chill lo-fi hip-hop beat with vintage vinyl crackle, mellow jazz guitar, and soft drum patterns for studying"
    },
    {
        genre: "classical",
        mood: "uplifting",
        prompt: "Orchestral piece with soaring strings, triumphant brass, and delicate woodwinds telling an epic story"
    }
];

export default function GenreTemplates({ onSelectTemplate }) {
    return (
        <Card className="bg-white/5 backdrop-blur-md border-purple-500/20">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                    <Wand2 className="w-5 h-5 text-purple-400" />
                    Quick Start Templates
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
                {genreTemplates.map((template, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Button
                            variant="outline"
                            onClick={() => onSelectTemplate(template)}
                            className="w-full text-left h-auto p-4 border-purple-500/30 hover:bg-purple-500/10 text-white"
                        >
                            <div>
                                <div className="font-semibold text-purple-300 capitalize">
                                    {template.genre} • {template.mood}
                                </div>
                                <div className="text-sm text-slate-300 mt-1">
                                    {template.prompt.substring(0, 80)}...
                                </div>
                            </div>
                        </Button>
                    </motion.div>
                ))}
            </CardContent>
        </Card>
    );
}