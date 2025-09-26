import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Rocket, Target, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const missionExamples = [
    "Build a complete multiplayer real-time chat application with React and Socket.io",
    "Create a modern e-commerce platform with payment integration and inventory management", 
    "Develop a mobile-first task management app with offline sync capabilities",
    "Build a data visualization dashboard with interactive charts and real-time updates"
];

export default function MissionBriefing({ onStartMission, isProcessing }) {
    const [mission, setMission] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (mission.trim() && !isProcessing) {
            onStartMission(mission.trim());
        }
    };

    return (
        <Card className="bg-slate-800/50 border border-slate-700 shadow-2xl">
            <CardHeader>
                <CardTitle className="flex items-center gap-3 text-white">
                    <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg shadow-lg">
                        <Target className="w-6 h-6 text-white" />
                    </div>
                    Mission Briefing
                </CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="text-sm font-medium text-slate-300 mb-3 block">
                            Describe your development mission:
                        </label>
                        <Textarea
                            value={mission}
                            onChange={(e) => setMission(e.target.value)}
                            placeholder="e.g., Build a complete e-commerce platform with user authentication, payment processing, and admin dashboard..."
                            className="h-32 bg-slate-900/50 border-slate-600 text-white placeholder-slate-400 resize-none"
                        />
                    </div>
                    
                    <div>
                        <p className="text-sm text-slate-400 mb-3">Example missions:</p>
                        <div className="grid gap-2">
                            {missionExamples.map((example, index) => (
                                <motion.button
                                    key={index}
                                    type="button"
                                    onClick={() => setMission(example)}
                                    className="text-left p-3 rounded-lg border border-slate-600 bg-slate-800/30 hover:bg-slate-700/50 text-slate-300 text-sm transition-colors"
                                    whileHover={{ x: 4 }}
                                >
                                    {example}
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    <Button
                        type="submit"
                        disabled={!mission.trim() || isProcessing}
                        className="w-full h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold text-lg shadow-lg"
                    >
                        {isProcessing ? (
                            <>
                                <Zap className="w-5 h-5 mr-2 animate-pulse" />
                                AI Team Working...
                            </>
                        ) : (
                            <>
                                <Rocket className="w-5 h-5 mr-2" />
                                Deploy AI Development Team
                            </>
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}