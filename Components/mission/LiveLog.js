import React, { useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Terminal, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LiveLog({ task }) {
    const logEndRef = useRef(null);

    useEffect(() => {
        logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [task?.logs]);

    if (!task || !task.logs || task.logs.length === 0) {
        return (
            <Card className="bg-slate-800/50 border border-slate-700">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-white">
                        <Terminal className="w-5 h-5 text-green-400" />
                        System Logs
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-center py-8 text-slate-400">
                        <Zap className="w-8 h-8 mx-auto mb-2 opacity-50" />
                        <p>Waiting for mission deployment...</p>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="bg-slate-800/50 border border-slate-700">
            <CardHeader>
                <CardTitle className="flex items-center gap-3 text-white">
                    <Terminal className="w-5 h-5 text-green-400" />
                    Live System Logs
                    <div className="ml-auto flex items-center gap-2 text-sm text-green-400">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                        Real-time
                    </div>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="bg-black/50 rounded-lg p-4 h-64 overflow-y-auto font-mono text-sm">
                    <AnimatePresence>
                        {task.logs.map((log, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-green-400 mb-1"
                            >
                                {log}
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    <div ref={logEndRef} />
                </div>
            </CardContent>
        </Card>
    );
}