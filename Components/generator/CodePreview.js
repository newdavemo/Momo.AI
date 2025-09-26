import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
    Code, 
    Copy, 
    Download, 
    Eye, 
    FileText,
    CheckCircle2,
    Maximize2,
    Play
} from "lucide-react";
import { motion } from "framer-motion";

export default function CodePreview({ code }) {
    const [copied, setCopied] = useState(false);
    const [selectedTab, setSelectedTab] = useState("code");

    const copyToClipboard = async () => {
        await navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    // Parse different sections from the generated code
    const sections = {
        overview: code.substring(0, 200) + "...",
        fullCode: code,
        structure: "Project structure and file organization details...",
        deployment: "Deployment instructions and configuration..."
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-4"
        >
            <Card 
                className="tech-card border-blue-500/20 relative overflow-hidden group"
                style={{
                    transform: "perspective(1000px) rotateX(-1deg)",
                    boxShadow: "0 20px 40px rgba(59, 130, 246, 0.2)"
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <CardHeader className="border-b border-slate-700/50">
                    <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center gap-3 text-white">
                            <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg shadow-lg">
                                <FileText className="w-5 h-5 text-white" />
                            </div>
                            Generated Source Code
                        </CardTitle>
                        <div className="flex items-center gap-2">
                            <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                                Production Ready
                            </Badge>
                            <Button
                                onClick={copyToClipboard}
                                variant="outline"
                                size="sm"
                                className="border-slate-600 text-slate-400 hover:bg-slate-700"
                            >
                                {copied ? (
                                    <>
                                        <CheckCircle2 className="w-4 h-4 mr-1 text-green-400" />
                                        Copied!
                                    </>
                                ) : (
                                    <>
                                        <Copy className="w-4 h-4 mr-1" />
                                        Copy All
                                    </>
                                )}
                            </Button>
                        </div>
                    </div>
                </CardHeader>

                <CardContent className="p-0">
                    <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
                        <div className="px-6 pt-4">
                            <TabsList className="grid w-full grid-cols-4 bg-slate-800/50">
                                <TabsTrigger value="overview" className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-300">
                                    <Eye className="w-4 h-4 mr-1" />
                                    Overview
                                </TabsTrigger>
                                <TabsTrigger value="code" className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-300">
                                    <Code className="w-4 h-4 mr-1" />
                                    Full Code
                                </TabsTrigger>
                                <TabsTrigger value="structure" className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-300">
                                    <FileText className="w-4 h-4 mr-1" />
                                    Structure
                                </TabsTrigger>
                                <TabsTrigger value="deploy" className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-300">
                                    <Play className="w-4 h-4 mr-1" />
                                    Deploy
                                </TabsTrigger>
                            </TabsList>
                        </div>

                        <div className="p-6">
                            <TabsContent value="overview" className="mt-0">
                                <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700/50">
                                    <h3 className="text-white font-semibold mb-3">Project Overview</h3>
                                    <p className="text-slate-300 text-sm leading-relaxed">
                                        {sections.overview}
                                    </p>
                                </div>
                            </TabsContent>

                            <TabsContent value="code" className="mt-0">
                                <div className="bg-slate-900/80 rounded-lg border border-slate-700/50 relative group/code">
                                    <div className="flex items-center justify-between p-3 border-b border-slate-700/50">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                        </div>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="opacity-0 group-hover/code:opacity-100 transition-opacity"
                                        >
                                            <Maximize2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                    <div className="p-4 max-h-96 overflow-y-auto">
                                        <pre className="text-sm text-slate-300 whitespace-pre-wrap font-mono">
                                            {sections.fullCode}
                                        </pre>
                                    </div>
                                </div>
                            </TabsContent>

                            <TabsContent value="structure" className="mt-0">
                                <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700/50">
                                    <h3 className="text-white font-semibold mb-3">File Structure</h3>
                                    <div className="text-slate-300 text-sm font-mono">
                                        <div className="space-y-1">
                                            <div>📁 src/</div>
                                            <div className="ml-4">📁 components/</div>
                                            <div className="ml-4">📁 pages/</div>
                                            <div className="ml-4">📁 utils/</div>
                                            <div className="ml-4">📄 index.js</div>
                                            <div>📄 package.json</div>
                                            <div>📄 README.md</div>
                                        </div>
                                    </div>
                                </div>
                            </TabsContent>

                            <TabsContent value="deploy" className="mt-0">
                                <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700/50">
                                    <h3 className="text-white font-semibold mb-3">Deployment Instructions</h3>
                                    <div className="space-y-3 text-sm">
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center text-xs font-bold">
                                                1
                                            </div>
                                            <span className="text-slate-300">Install dependencies</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 bg-blue-500/20 text-blue-400 rounded-full flex items-center justify-center text-xs font-bold">
                                                2
                                            </div>
                                            <span className="text-slate-300">Configure environment</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 bg-purple-500/20 text-purple-400 rounded-full flex items-center justify-center text-xs font-bold">
                                                3
                                            </div>
                                            <span className="text-slate-300">Deploy to production</span>
                                        </div>
                                    </div>
                                </div>
                            </TabsContent>
                        </div>
                    </Tabs>
                </CardContent>
            </Card>
        </motion.div>
    );
}