import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
    FileText, 
    FolderOpen, 
    Tag,
    Calendar,
    Code,
    Database,
    ChevronRight
} from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";

const typeIcons = {
    game: "🎮",
    website: "🌐", 
    app: "📱",
    api: "🔗",
    analysis: "🔍",
    comparison: "⚖️"
};

export default function ContextPanel({ projects, fileAnalyses, activeConversation }) {
    const recentProjects = projects.slice(0, 5);
    const recentFiles = fileAnalyses.slice(0, 5);

    return (
        <div className="w-80 bg-white/80 backdrop-blur-sm border-l border-slate-200 flex flex-col">
            <div className="p-4 border-b border-slate-200">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Database className="w-5 h-5 text-indigo-600" />
                    Context & Memory
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                    Current session context for enhanced AI responses
                </p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-6">
                {/* Active Conversation Context */}
                {activeConversation && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <Card className="border-indigo-200 bg-indigo-50/30">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm flex items-center gap-2">
                                    <Tag className="w-4 h-4 text-indigo-600" />
                                    Current Conversation
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="pt-0 text-xs space-y-2">
                                <div>
                                    <strong>Topic:</strong> {activeConversation.last_topic || "New conversation"}
                                </div>
                                <div>
                                    <strong>Updated:</strong> {format(new Date(activeConversation.updated_date), "MMM d, h:mm a")}
                                </div>
                                {activeConversation.referenced_projects?.length > 0 && (
                                    <div>
                                        <strong>Referenced Projects:</strong>
                                        <div className="flex flex-wrap gap-1 mt-1">
                                            {activeConversation.referenced_projects.map(proj => (
                                                <Badge key={proj} variant="outline" className="text-xs">
                                                    {proj}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </motion.div>
                )}

                {/* Recent Projects */}
                <div>
                    <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                        <FolderOpen className="w-4 h-4 text-blue-600" />
                        Recent Projects ({projects.length})
                    </h3>
                    <div className="space-y-2">
                        {recentProjects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <Card className="hover:bg-slate-50 transition-colors cursor-pointer">
                                    <CardContent className="p-3">
                                        <div className="flex items-start gap-2">
                                            <span className="text-lg">{typeIcons[project.type] || "📁"}</span>
                                            <div className="flex-1 min-w-0">
                                                <div className="text-sm font-medium truncate">{project.name}</div>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <Badge variant="outline" className="text-xs">
                                                        {project.type}
                                                    </Badge>
                                                    <Badge 
                                                        className={`text-xs ${
                                                            project.status === 'completed' ? 'bg-green-100 text-green-800' :
                                                            project.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                                                            'bg-gray-100 text-gray-800'
                                                        }`}
                                                    >
                                                        {project.status}
                                                    </Badge>
                                                </div>
                                                <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                                                    <Calendar className="w-3 h-3" />
                                                    {format(new Date(project.updated_date), "MMM d")}
                                                </div>
                                            </div>
                                            <ChevronRight className="w-4 h-4 text-slate-400" />
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                        
                        {recentProjects.length === 0 && (
                            <div className="text-center py-6">
                                <FolderOpen className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                                <p className="text-xs text-slate-500">No projects yet</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Recent File Analyses */}
                <div>
                    <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-green-600" />
                        Recent Files ({fileAnalyses.length})
                    </h3>
                    <div className="space-y-2">
                        {recentFiles.map((file, index) => (
                            <motion.div
                                key={file.id}
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <Card className="hover:bg-slate-50 transition-colors cursor-pointer">
                                    <CardContent className="p-3">
                                        <div className="flex items-start gap-2">
                                            <FileText className="w-4 h-4 text-green-600 mt-0.5" />
                                            <div className="flex-1 min-w-0">
                                                <div className="text-sm font-medium truncate">{file.filename}</div>
                                                {file.summary && (
                                                    <div className="text-xs text-slate-600 mt-1 line-clamp-2">
                                                        {file.summary}
                                                    </div>
                                                )}
                                                <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                                                    <Calendar className="w-3 h-3" />
                                                    {format(new Date(file.created_date), "MMM d")}
                                                </div>
                                            </div>
                                            <ChevronRight className="w-4 h-4 text-slate-400" />
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                        
                        {recentFiles.length === 0 && (
                            <div className="text-center py-6">
                                <FileText className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                                <p className="text-xs text-slate-500">No files analyzed yet</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}