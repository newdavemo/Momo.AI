import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Wand2 } from 'lucide-react';
import { motion } from 'framer-motion';

const animationTemplates = [
    {
        style: "2D cartoon",
        type: "character animation",
        prompt: "A cute, bouncy robot character walking in a continuous loop. It should have glowing eyes and a friendly wave."
    },
    {
        style: "minimalist",
        type: "loading animation",
        prompt: "A sleek, minimalist loading spinner made of morphing geometric shapes. Should be clean and modern."
    },
    {
        style: "vector graphics",
        type: "explainer video",
        prompt: "An icon of a rocket launching and transitioning into a checkmark, illustrating a successful deployment."
    },
    {
        style: "digital art",
        type: "particle effects",
        prompt: "An explosion of colorful particles that gracefully fade out, like digital fireworks."
    }
];

export default function AnimationTemplates({ onSelectTemplate }) {
    return (
        <Card className="bg-white/5 backdrop-blur-md border-orange-500/20">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                    <Wand2 className="w-5 h-5 text-orange-400" />
                    Animation Templates
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
                {animationTemplates.map((template, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Button
                            variant="outline"
                            onClick={() => onSelectTemplate(template)}
                            className="w-full text-left h-auto p-4 border-orange-500/30 hover:bg-orange-500/10 text-white"
                        >
                            <div>
                                <div className="font-semibold text-orange-300 capitalize">
                                    {template.style} • {template.type}
                                </div>
                                <div className="text-sm text-slate-300 mt-1">
                                    {template.prompt}
                                </div>
                            </div>
                        </Button>
                    </motion.div>
                ))}
            </CardContent>
        </Card>
    );
}