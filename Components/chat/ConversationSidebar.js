import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
    Plus, 
    MessageCircle, 
    Calendar,
    Hash,
    Check,
    X
} from "lucide-react";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

export default function ConversationSidebar({ 
    conversations, 
    activeConversation, 
    setActiveConversation,
    showNewConversation,
    setShowNewConversation,
    newConversationTitle,
    setNewConversationTitle,
    createNewConversation
}) {
    return (
        <div className="w-80 bg-white/80 backdrop-blur-sm border-r border-slate-200 flex flex-col">
            <div className="p-4 border-b border-slate-200">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-slate-900">Conversations</h2>
                    <Button
                        onClick={() => setShowNewConversation(!showNewConversation)}
                        size="sm"
                        className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
                    >
                        <Plus className="w-4 h-4 mr-1" />
                        New
                    </Button>
                </div>

                <AnimatePresence>
                    {showNewConversation && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mb-4"
                        >
                            <Card className="border border-indigo-200 bg-indigo-50/50">
                                <CardContent className="p-3">
                                    <div className="space-y-3">
                                        <Input
                                            placeholder="Conversation title..."
                                            value={newConversationTitle}
                                            onChange={(e) => setNewConversationTitle(e.target.value)}
                                            onKeyPress={(e) => e.key === "Enter" && createNewConversation()}
                                            autoFocus
                                        />
                                        <div className="flex gap-2">
                                            <Button size="sm" onClick={createNewConversation}>
                                                <Check className="w-3 h-3 mr-1" />
                                                Create
                                            </Button>
                                            <Button 
                                                size="sm" 
                                                variant="outline" 
                                                onClick={() => setShowNewConversation(false)}
                                            >
                                                <X className="w-3 h-3 mr-1" />
                                                Cancel
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {conversations.map((conversation, index) => (
                    <motion.div
                        key={conversation.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                    >
                        <Card 
                            className={`cursor-pointer transition-all hover:shadow-md ${
                                activeConversation?.id === conversation.id 
                                    ? "border-indigo-500 bg-indigo-50/50 shadow-sm" 
                                    : "hover:bg-slate-50"
                            }`}
                            onClick={() => setActiveConversation(conversation)}
                        >
                            <CardHeader className="p-3">
                                <div className="flex items-start gap-2">
                                    <MessageCircle className={`w-4 h-4 mt-0.5 ${
                                        activeConversation?.id === conversation.id 
                                            ? "text-indigo-600" 
                                            : "text-slate-400"
                                    }`} />
                                    <div className="flex-1 min-w-0">
                                        <CardTitle className="text-sm font-medium truncate">
                                            {conversation.metadata?.name || conversation.title}
                                        </CardTitle>
                                        <div className="flex items-center gap-1 mt-1 text-xs text-slate-500">
                                            <Calendar className="w-3 h-3" />
                                            {format(new Date(conversation.updated_date), "MMM d")}
                                        </div>
                                    </div>
                                </div>
                            </CardHeader>
                            
                            {conversation.last_topic && (
                                <CardContent className="p-3 pt-0">
                                    <p className="text-xs text-slate-600 line-clamp-2 mb-2">
                                        {conversation.last_topic}
                                    </p>
                                    {conversation.context_tags?.length > 0 && (
                                        <div className="flex flex-wrap gap-1">
                                            {conversation.context_tags.slice(0, 3).map(tag => (
                                                <Badge 
                                                    key={tag} 
                                                    variant="outline" 
                                                    className="text-xs px-1 py-0"
                                                >
                                                    <Hash className="w-2 h-2 mr-0.5" />
                                                    {tag}
                                                </Badge>
                                            ))}
                                        </div>
                                    )}
                                </CardContent>
                            )}
                        </Card>
                    </motion.div>
                ))}

                {conversations.length === 0 && (
                    <div className="text-center py-12">
                        <MessageCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                        <p className="text-sm text-slate-500">No conversations yet</p>
                        <p className="text-xs text-slate-400 mt-1">Create your first conversation to get started</p>
                    </div>
                )}
            </div>
        </div>
    );
}