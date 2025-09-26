import React, { useState, useEffect } from "react";
import { Project } from "@/entities/Project";
import { InvokeLLM } from "@/integrations/Core";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
    GitCompare, 
    Plus,
    X,
    Loader2,
    CheckCircle2,
    TrendingUp,
    BarChart3,
    Target
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const COMPARISON_CATEGORIES = [
    "Programming Languages",
    "Web Frameworks",
    "Cloud Platforms", 
    "Databases",
    "DevOps Tools",
    "Mobile Development",
    "AI/ML Frameworks",
    "Design Tools"
];

export default function Comparison() {
    const [items, setItems] = useState(['', '']);
    const [category, setCategory] = useState('');
    const [customPrompt, setCustomPrompt] = useState('');
    const [comparisonResult, setComparisonResult] = useState(null);
    const [isComparing, setIsComparing] = useState(false);
    const [recentComparisons, setRecentComparisons] = useState([]);

    useEffect(() => {
        loadRecentComparisons();
    }, []);

    const loadRecentComparisons = async () => {
        const comparisons = await Project.filter({type: "comparison"}, "-updated_date", 5);
        setRecentComparisons(comparisons);
    };

    const addItem = () => {
        setItems([...items, '']);
    };

    const removeItem = (index) => {
        if (items.length > 2) {
            setItems(items.filter((_, i) => i !== index));
        }
    };

    const updateItem = (index, value) => {
        const newItems = [...items];
        newItems[index] = value;
        setItems(newItems);
    };

    const runComparison = async () => {
        const validItems = items.filter(item => item.trim());
        if (validItems.length < 2) return;

        setIsComparing(true);
        try {
            const comparisonPrompt = customPrompt.trim() || 
                `Provide a comprehensive comparison analysis of: ${validItems.join(' vs ')}.

${category ? `Category: ${category}` : ''}

Please include:
1. **Overview** - Brief description of each item
2. **Key Strengths** - Main advantages of each
3. **Key Weaknesses** - Main limitations of each  
4. **Use Cases** - When to choose each option
5. **Performance** - Speed, efficiency, scalability
6. **Learning Curve** - Ease of adoption
7. **Community & Ecosystem** - Support, libraries, resources
8. **Pricing** - Cost considerations (if applicable)
9. **Future Outlook** - Trends and roadmap
10. **Recommendation** - Which to choose in different scenarios

Make it detailed, objective, and actionable for decision-making.`;

            const result = await InvokeLLM({
                prompt: comparisonPrompt,
                add_context_from_internet: true
            });

            setComparisonResult(result);

            // Save comparison
            await Project.create({
                name: `${validItems.join(' vs ')} Comparison`,
                type: "comparison",
                description: `AI comparison analysis of ${validItems.join(', ')}`,
                ai_prompt: comparisonPrompt,
                generated_code: result,
                status: "completed",
                tags: [category, ...validItems].filter(Boolean)
            });

            loadRecentComparisons();
        } catch (error) {
            console.error("Error running comparison:", error);
        } finally {
            setIsComparing(false);
        }
    };

    return (
        <div className="min-h-screen bg-transparent p-6">
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Header */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center space-y-4"
                >
                    <div className="flex items-center justify-center gap-3">
                        <div className="p-3 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl shadow-lg">
                            <GitCompare className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                            AI Platform Comparison
                        </h1>
                    </div>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                        Get intelligent analysis and comparisons of technologies, platforms, and tools
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Input Section */}
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                    >
                        <Card className="tech-card border-blue-500/20">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-white">
                                    <Target className="w-5 h-5 text-blue-400" />
                                    Comparison Setup
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <label className="text-sm font-medium text-slate-300 mb-3 block">
                                        Category (Optional)
                                    </label>
                                    <select
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        className="w-full p-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                    >
                                        <option value="">Select category...</option>
                                        {COMPARISON_CATEGORIES.map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-slate-300 mb-3 block">
                                        Items to Compare
                                    </label>
                                    <div className="space-y-3">
                                        {items.map((item, index) => (
                                            <div key={index} className="flex gap-2">
                                                <Input
                                                    placeholder={`Item ${index + 1} (e.g., React, Vue.js, Angular)`}
                                                    value={item}
                                                    onChange={(e) => updateItem(index, e.target.value)}
                                                    className="flex-1 bg-slate-900/50 border-slate-700 text-white"
                                                />
                                                {items.length > 2 && (
                                                    <Button
                                                        onClick={() => removeItem(index)}
                                                        variant="outline"
                                                        size="icon"
                                                        className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                                                    >
                                                        <X className="w-4 h-4" />
                                                    </Button>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                    
                                    {items.length < 6 && (
                                        <Button
                                            onClick={addItem}
                                            variant="outline"
                                            className="mt-3 border-blue-500/30 text-blue-300 hover:bg-blue-500/10"
                                        >
                                            <Plus className="w-4 h-4 mr-2" />
                                            Add Item
                                        </Button>
                                    )}
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-slate-300 mb-3 block">
                                        Custom Analysis Focus (Optional)
                                    </label>
                                    <Textarea
                                        placeholder="e.g., 'Focus on performance benchmarks and scalability for enterprise applications'"
                                        value={customPrompt}
                                        onChange={(e) => setCustomPrompt(e.target.value)}
                                        className="h-20 bg-slate-900/50 border-slate-700 text-white placeholder-slate-400"
                                    />
                                </div>

                                <Button
                                    onClick={runComparison}
                                    disabled={items.filter(i => i.trim()).length < 2 || isComparing}
                                    className="w-full h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                                >
                                    {isComparing ? (
                                        <>
                                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                            Analyzing Comparison...
                                        </>
                                    ) : (
                                        <>
                                            <BarChart3 className="w-5 h-5 mr-2" />
                                            Run AI Comparison
                                        </>
                                    )}
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Recent Comparisons */}
                        {recentComparisons.length > 0 && (
                            <Card className="tech-card">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 text-white">
                                        <TrendingUp className="w-5 h-5 text-green-400" />
                                        Recent Comparisons
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    {recentComparisons.map((comp) => (
                                        <div 
                                            key={comp.id}
                                            className="flex items-center gap-3 p-3 bg-slate-800/30 rounded-lg hover:bg-slate-700/50 transition-colors cursor-pointer"
                                            onClick={() => setComparisonResult(comp.generated_code)}
                                        >
                                            <GitCompare className="w-5 h-5 text-blue-400" />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-white font-medium truncate">{comp.name}</p>
                                                <div className="flex flex-wrap gap-1 mt-1">
                                                    {comp.tags?.slice(0, 3).map(tag => (
                                                        <Badge key={tag} variant="outline" className="text-xs">
                                                            {tag}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>
                        )}
                    </motion.div>

                    {/* Results Section */}
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                    >
                        <AnimatePresence mode="wait">
                            {comparisonResult ? (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                >
                                    <Card className="tech-card border-green-500/20">
                                        <CardHeader>
                                            <CardTitle className="flex items-center justify-between text-white">
                                                <div className="flex items-center gap-2">
                                                    <BarChart3 className="w-5 h-5 text-green-400" />
                                                    Comparison Analysis
                                                </div>
                                                <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                                                    <CheckCircle2 className="w-3 h-3 mr-1" />
                                                    Complete
                                                </Badge>
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="bg-slate-900/50 rounded-lg p-6 max-h-[600px] overflow-y-auto">
                                                <div className="prose prose-invert prose-slate max-w-none">
                                                    <pre className="text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">
                                                        {comparisonResult}
                                                    </pre>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ) : (
                                <Card className="tech-card border-dashed border-slate-600/50">
                                    <CardContent className="p-12 text-center">
                                        <GitCompare className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                                        <h3 className="text-lg font-medium text-slate-300 mb-2">
                                            Ready to Compare
                                        </h3>
                                        <p className="text-slate-500">
                                            Add items to compare and get intelligent AI analysis
                                        </p>
                                    </CardContent>
                                </Card>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}