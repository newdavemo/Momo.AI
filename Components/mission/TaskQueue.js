import React from 'react';
import { Check, Loader2, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export default function TaskQueue({ task }) {
    if (!task || !task.plan) return null;

    return (
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
            <h3 className="text-lg font-bold text-white mb-4">Mission Execution Plan</h3>
            <div className="space-y-4">
                {task.plan.map((step, index) => (
                    <motion.div
                        key={step.step}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-4 text-sm"
                    >
                        <div className="flex items-center justify-center w-8 h-8 rounded-full border-2 bg-slate-900 border-slate-600 font-bold">
                            {step.status === 'completed' && <Check className="w-5 h-5 text-green-400" />}
                            {step.status === 'in_progress' && <Loader2 className="w-5 h-5 text-yellow-400 animate-spin" />}
                            {step.status === 'pending' && <span className="text-slate-400">{step.step}</span>}
                        </div>
                        <div className="flex-1">
                            <p className={cn("text-slate-300", step.status !== 'pending' && "text-white")}>{step.description}</p>
                            <p className="text-xs text-slate-500">Assigned to: <span className="font-semibold text-slate-400">{step.agent}</span></p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}