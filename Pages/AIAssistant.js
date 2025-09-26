import React, { useState, useEffect, useRef } from "react";
import { agentSDK } from "@/agents";
import { Conversation } from "@/entities/Conversation";
import { Project } from "@/entities/Project";
import { FileAnalysis } from "@/entities/FileAnalysis";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
    MessageCircle, 
    Plus, 
    Send, 
    Brain,
    History,
    Tag,
    FileText,
    FolderOpen,
    Settings,
    Trash2,
    Edit3,
    Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import MessageBubble from "../components/chat/MessageBubble";
import ConversationSidebar from "../components/chat/ConversationSidebar";
import ContextPanel from "../components/chat/ContextPanel";

export default function AIAssistant() {
    const [conversations, setConversations] = useState([]);
    const [activeConversation, setActiveConversation] = useState(null);
    const [messages, setMessages] = useState([]);
    const [inputMessage, setInputMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [showNewConversation, setShowNewConversation] = useState(false);
    const [newConversationTitle, setNewConversationTitle] = useState("");
    const [projects, setProjects] = useState([]);
    const [fileAnalyses, setFileAnalyses] = useState([]);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        loadInitialData();
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        if (activeConversation) {
            const unsubscribe = agentSDK.subscribeToConversation(activeConversation.id, (data) => {
                setMessages(data.messages || []);
            });
            return () => unsubscribe();
        }
    }, [activeConversation]);

    const loadInitialData = async () => {
        try {
            const [conversationsData, projectsData, analysesData] = await Promise.all([
                Conversation.list("-updated_date"),
                Project.list("-updated_date"),
                FileAnalysis.list("-updated_date")
            ]);
            setConversations(conversationsData);
            setProjects(projectsData);
            setFileAnalyses(analysesData);
            
            if (conversationsData.length > 0) {
                setActiveConversation(conversationsData[0]);
            }
        } catch (error) {
            console.error("Error loading data:", error);
        }
    };

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    const createNewConversation = async () => {
        if (!newConversationTitle.trim()) return;

        try {
            const conversation = await agentSDK.createConversation({
                agent_name: "dev_assistant",
                metadata: {
                    name: newConversationTitle,
                    description: `AI development conversation: ${newConversationTitle}`,
                    priority: "medium"
                }
            });

            await Conversation.create({
                title: newConversationTitle,
                agent_name: "dev_assistant",
                context_tags: [],
                last_topic: "New conversation started",
                referenced_files: [],
                referenced_projects: [],
                metadata: {
                    name: newConversationTitle,
                    description: `AI development conversation: ${newConversationTitle}`,
                    priority: "medium"
                }
            });

            setConversations(prev => [conversation, ...prev]);
            setActiveConversation(conversation);
            setShowNewConversation(false);
            setNewConversationTitle("");
        } catch (error) {
            console.error("Error creating conversation:", error);
        }
    };

    const sendMessage = async () => {
        if (!inputMessage.trim() || !activeConversation || isLoading) return;

        setIsLoading(true);
        try {
            // Add context about current projects and files to the message
            const contextInfo = `

CURRENT CONTEXT:
- Active Projects: ${projects.slice(0, 5).map(p => `${p.name} (${p.type})`).join(", ")}
- Recent Files: ${fileAnalyses.slice(0, 3).map(f => f.filename).join(", ")}
- Conversation Topic: ${activeConversation.last_topic || "General discussion"}

USER MESSAGE: ${inputMessage}`;

            await agentSDK.addMessage(activeConversation, {
                role: "user",
                content: inputMessage
            });

            // Update conversation context
            await Conversation.update(activeConversation.id, {
                last_topic: inputMessage.substring(0, 100),
                updated_date: new Date().toISOString()
            });

            setInputMessage("");
        } catch (error) {
            console.error("Error sending message:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <div className="h-screen flex bg-gradient-to-br from-slate-50 to-blue-50">
            {/* Sidebar */}
            <ConversationSidebar
                conversations={conversations}
                activeConversation={activeConversation}
                setActiveConversation={setActiveConversation}
                showNewConversation={showNewConversation}
                setShowNewConversation={setShowNewConversation}
                newConversationTitle={newConversationTitle}
                setNewConversationTitle={setNewConversationTitle}
                createNewConversation={createNewConversation}
            />

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col">
                {/* Header */}
                <div className="bg-white/80 backdrop-blur-sm border-b border-slate-200 p-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-lg">
                                <Brain className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-slate-900">AI Development Assistant</h1>
                                <p className="text-sm text-slate-600">
                                    {activeConversation ? activeConversation.metadata?.name || "Active Conversation" : "Select a conversation"}
                                </p>
                            </div>
                        </div>
                        <Badge className="bg-gradient-to-r from-green-100 to-green-200 text-green-800">
                            <Sparkles className="w-3 h-3 mr-1" />
                            Enhanced Memory
                        </Badge>
                    </div>
                </div>

                {activeConversation ? (
                    <>
                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            <AnimatePresence>
                                {messages.length === 0 && (
                                    <motion.div 
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="text-center py-12"
                                    >
                                        <Brain className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                                        <h3 className="text-lg font-medium text-slate-600 mb-2">
                                            Start a conversation
                                        </h3>
                                        <p className="text-slate-500 max-w-md mx-auto">
                                            I'll remember everything we discuss including files, code, and projects. 
                                            Feel free to branch off and come back to any topic.
                                        </p>
                                    </motion.div>
                                )}
                                {messages.map((message, index) => (
                                    <MessageBubble key={index} message={message} />
                                ))}
                            </AnimatePresence>
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <div className="border-t border-slate-200 bg-white/80 backdrop-blur-sm p-4">
                            <div className="flex gap-3">
                                <div className="flex-1 relative">
                                    <Textarea
                                        value={inputMessage}
                                        onChange={(e) => setInputMessage(e.target.value)}
                                        onKeyPress={handleKeyPress}
                                        placeholder="Ask about code, files, projects, or continue any previous discussion..."
                                        className="resize-none pr-12 min-h-[60px] max-h-32"
                                        disabled={isLoading}
                                    />
                                </div>
                                <Button
                                    onClick={sendMessage}
                                    disabled={!inputMessage.trim() || isLoading}
                                    className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 h-[60px] px-6"
                                >
                                    <Send className="w-5 h-5" />
                                </Button>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex items-center justify-center">
                        <div className="text-center">
                            <MessageCircle className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-slate-600 mb-2">
                                No conversation selected
                            </h3>
                            <p className="text-slate-500 mb-6">
                                Create a new conversation to start chatting with the AI assistant
                            </p>
                            <Button 
                                onClick={() => setShowNewConversation(true)}
                                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                            >
                                <Plus className="w-4 h-4 mr-2" />
                                New Conversation
                            </Button>
                        </div>
                    </div>
                )}
            </div>

            {/* Context Panel */}
            <ContextPanel 
                projects={projects}
                fileAnalyses={fileAnalyses}
                activeConversation={activeConversation}
            />
        </div>
    );
}