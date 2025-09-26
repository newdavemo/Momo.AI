import React, { useState, useEffect } from "react";
import { AgentTask } from "@/entities/AgentTask";
import { Rocket, Bot, ClipboardList, Beaker, CheckSquare, BrainCircuit } from "lucide-react";
import { motion } from "framer-motion";
import MissionBriefing from "../components/mission/MissionBriefing";
import AgentTeam from "../components/mission/AgentTeam";
import TaskQueue from "../components/mission/TaskQueue";
import LiveLog from "../components/mission/LiveLog";
import { Toaster } from "@/components/ui/sonner";

export default function MissionControl() {
    const [activeTask, setActiveTask] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        loadTasks();
    }, []);

    const loadTasks = async () => {
        const fetchedTasks = await AgentTask.list("-created_date");
        setTasks(fetchedTasks);
        const runningTask = fetchedTasks.find(t => t.status === 'in_progress' || t.status === 'planning');
        if (runningTask) {
            setActiveTask(runningTask);
        }
    };

    const startMission = async (mission) => {
        setIsProcessing(true);
        try {
            const newTask = await AgentTask.create({ mission });
            setActiveTask(newTask);
            // In a real scenario, a backend process would now pick this up.
            // We'll simulate the AI team's progress for this UI.
            simulateAgentWork(newTask);
        } catch (error) {
            console.error("Failed to start mission:", error);
        }
    };

    const simulateAgentWork = async (task) => {
        let currentTask = { ...task, logs: [`[${new Date().toISOString()}] Mission Received: "${task.mission}"`] };
        setActiveTask(currentTask);

        // 1. Architect plans the mission
        await new Promise(res => setTimeout(res, 1500));
        const plan = [
            { step: 1, description: "Analyze requirements and define architecture.", agent: "architect", status: "pending" },
            { step: 2, description: "Generate boilerplate code and folder structure.", agent: "coder", status: "pending" },
            { step: 3, description: "Implement core feature: Game Loop.", agent: "coder", status: "pending" },
            { step: 4, description: "Validate game loop functionality.", agent: "tester", status: "pending" },
            { step: 5, description: "Package final code for download.", agent: "architect", status: "pending" },
        ];
        currentTask = { ...currentTask, status: "planning", plan, logs: [...currentTask.logs, `[${new Date().toISOString()}] Architect: Mission plan generated with ${plan.length} steps.`] };
        setActiveTask(currentTask);

        // 2. Agents execute the plan
        for (let i = 0; i < plan.length; i++) {
            await new Promise(res => setTimeout(res, 2000));
            currentTask.plan[i].status = "in_progress";
            currentTask.status = "in_progress";
            currentTask.logs = [...currentTask.logs, `[${new Date().toISOString()}] ${currentTask.plan[i].agent}: Starting step ${i+1}: ${currentTask.plan[i].description}`];
            setActiveTask({ ...currentTask });

            await new Promise(res => setTimeout(res, 2500));
            currentTask.plan[i].status = "completed";
            currentTask.logs = [...currentTask.logs, `[${new Date().toISOString()}] ${currentTask.plan[i].agent}: Completed step ${i+1}.`];
            setActiveTask({ ...currentTask });
        }

        // 3. Mission Complete
        await new Promise(res => setTimeout(res, 1000));
        currentTask.status = "completed";
        currentTask.logs = [...currentTask.logs, `[${new Date().toISOString()}] Mission Accomplished. Final output is ready.`];
        setActiveTask({ ...currentTask });
        setIsProcessing(false);
    };

    return (
        <div className="h-screen flex flex-col bg-slate-900 text-slate-200 font-mono">
            <Toaster />
            {/* Header */}
            <header className="flex-shrink-0 border-b border-slate-700/50 p-4 flex items-center justify-between bg-slate-900/80 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg shadow-lg shadow-indigo-500/20">
                        <Rocket className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-white">Mission Control</h1>
                        <p className="text-sm text-slate-400">Autonomous AI Development Team</p>
                    </div>
                </div>
                <div className="flex items-center gap-2 text-sm px-3 py-1.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                    <BrainCircuit className="w-4 h-4" />
                    <span>Multi-Agent System: Online</span>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 flex overflow-hidden">
                <div className="flex-1 flex flex-col p-6 overflow-y-auto">
                    <MissionBriefing onStartMission={startMission} isProcessing={isProcessing} />
                    {activeTask && (
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-6 space-y-6"
                        >
                            <TaskQueue task={activeTask} />
                            <LiveLog task={activeTask} />
                        </motion.div>
                    )}
                </div>

                <aside className="w-96 border-l border-slate-700/50 p-6 flex flex-col space-y-6 overflow-y-auto">
                    <AgentTeam />
                    {/* Future: Add mission history here */}
                </aside>
            </main>
        </div>
    );
}