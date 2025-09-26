import React from 'react';
import { Bot, ClipboardList, Beaker, CheckSquare } from 'lucide-react';
import { motion } from 'framer-motion';

const agents = [
    { name: "Architect", role: "Plans & designs the mission.", icon: ClipboardList, color: "text-blue-400" },
    { name: "Coder", role: "Writes clean, efficient code.", icon: Bot, color: "text-green-400" },
    { name: "Analyst", role: "Analyzes files and context.", icon: Beaker, color: "text-yellow-400" },
    { name: "Tester", role: "Validates and debugs code.", icon: CheckSquare, color: "text-red-400" },
];

export default function AgentTeam() {
    return (
        <div>
            <h3 className="text-lg font-bold text-white mb-4">AI Development Team</h3>
            <div className="space-y-3">
                {agents.map((agent, index) => (
                    <motion.div
                        key={agent.name}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 flex items-center gap-4">
                            <div className="p-2 bg-slate-700/50 rounded-md">
                                <agent.icon className={`w-6 h-6 ${agent.color}`} />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-200">{agent.name}</h4>
                                <p className="text-sm text-slate-400">{agent.role}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}