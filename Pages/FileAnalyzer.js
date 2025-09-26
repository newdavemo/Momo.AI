import React, { useState, useEffect } from "react";
import { FileAnalysis } from "@/entities/FileAnalysis";
import { UploadFile, ExtractDataFromUploadedFile, InvokeLLM } from "@/integrations/Core";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
    Upload, 
    FileText, 
    Brain,
    Loader2,
    CheckCircle2,
    AlertCircle,
    Download,
    Eye,
    Code,
    Database
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FileAnalyzer() {
    const [selectedFile, setSelectedFile] = useState(null);
    const [analysisResult, setAnalysisResult] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [recentAnalyses, setRecentAnalyses] = useState([]);
    const [dragActive, setDragActive] = useState(false);

    useEffect(() => {
        loadRecentAnalyses();
    }, []);

    const loadRecentAnalyses = async () => {
        const analyses = await FileAnalysis.list("-created_date", 10);
        setRecentAnalyses(analyses);
    };

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setSelectedFile(e.dataTransfer.files[0]);
        }
    };

    const handleFileSelect = (e) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0]);
        }
    };

    const analyzeFile = async () => {
        if (!selectedFile) return;

        setIsAnalyzing(true);
        try {
            // Upload the file
            const uploadResult = await UploadFile({ file: selectedFile });
            const fileUrl = uploadResult.file_url;

            // Analyze with AI
            const analysisPrompt = `Analyze this file comprehensively. Provide:
1. File type and structure analysis
2. Code quality assessment (if applicable)
3. Security considerations
4. Performance insights
5. Recommendations for improvement
6. Key findings and summary

Be detailed and technical in your analysis.`;

            const analysis = await InvokeLLM({
                prompt: analysisPrompt,
                file_urls: [fileUrl]
            });

            // Save analysis to database
            const analysisRecord = await FileAnalysis.create({
                filename: selectedFile.name,
                file_url: fileUrl,
                file_type: selectedFile.type,
                analysis_result: analysis,
                summary: analysis.substring(0, 200) + "...",
                insights: []
            });

            setAnalysisResult({
                ...analysisRecord,
                analysis_result: analysis
            });

            loadRecentAnalyses();
        } catch (error) {
            console.error("Error analyzing file:", error);
        } finally {
            setIsAnalyzing(false);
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
                        <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl shadow-lg">
                            <Brain className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                            AI File Analyzer
                        </h1>
                    </div>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                        Deep AI analysis of code, documents, and files
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Upload Section */}
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                    >
                        <Card className="tech-card border-green-500/20">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-white">
                                    <Upload className="w-5 h-5 text-green-400" />
                                    Upload File for Analysis
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div
                                    className={`border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 ${
                                        dragActive 
                                            ? "border-green-400 bg-green-400/10" 
                                            : "border-slate-600 hover:border-green-500/50"
                                    }`}
                                    onDragEnter={handleDrag}
                                    onDragLeave={handleDrag}
                                    onDragOver={handleDrag}
                                    onDrop={handleDrop}
                                >
                                    <Upload className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                                    <h3 className="text-lg font-medium text-slate-300 mb-2">
                                        Drop your file here
                                    </h3>
                                    <p className="text-slate-500 mb-4">
                                        Or click to browse files
                                    </p>
                                    <input
                                        type="file"
                                        onChange={handleFileSelect}
                                        className="hidden"
                                        id="file-upload"
                                        accept="*/*"
                                    />
                                    <label 
                                        htmlFor="file-upload"
                                        className="cursor-pointer inline-block px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
                                    >
                                        Choose File
                                    </label>
                                </div>

                                {selectedFile && (
                                    <motion.div 
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mt-6 space-y-4"
                                    >
                                        <div className="flex items-center gap-3 p-4 bg-slate-800/50 rounded-lg">
                                            <FileText className="w-6 h-6 text-green-400" />
                                            <div className="flex-1">
                                                <p className="text-white font-medium">{selectedFile.name}</p>
                                                <p className="text-sm text-slate-400">
                                                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                                                </p>
                                            </div>
                                            <CheckCircle2 className="w-5 h-5 text-green-400" />
                                        </div>
                                        
                                        <Button
                                            onClick={analyzeFile}
                                            disabled={isAnalyzing}
                                            className="w-full h-12 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                                        >
                                            {isAnalyzing ? (
                                                <>
                                                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                                    Analyzing File...
                                                </>
                                            ) : (
                                                <>
                                                    <Brain className="w-5 h-5 mr-2" />
                                                    Start AI Analysis
                                                </>
                                            )}
                                        </Button>
                                    </motion.div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Recent Analyses */}
                        {recentAnalyses.length > 0 && (
                            <Card className="tech-card">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 text-white">
                                        <Database className="w-5 h-5 text-blue-400" />
                                        Recent Analyses
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    {recentAnalyses.slice(0, 5).map((analysis) => (
                                        <div 
                                            key={analysis.id}
                                            className="flex items-center gap-3 p-3 bg-slate-800/30 rounded-lg hover:bg-slate-700/50 transition-colors cursor-pointer"
                                            onClick={() => setAnalysisResult(analysis)}
                                        >
                                            <FileText className="w-5 h-5 text-green-400" />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-white font-medium truncate">{analysis.filename}</p>
                                                <p className="text-xs text-slate-400">{analysis.file_type}</p>
                                            </div>
                                            <Eye className="w-4 h-4 text-slate-400" />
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
                            {analysisResult ? (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                >
                                    <Card className="tech-card border-blue-500/20">
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2 text-white">
                                                <Brain className="w-5 h-5 text-blue-400" />
                                                Analysis Results
                                                <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                                                    Complete
                                                </Badge>
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <Tabs defaultValue="analysis" className="w-full">
                                                <TabsList className="grid w-full grid-cols-2">
                                                    <TabsTrigger value="analysis">AI Analysis</TabsTrigger>
                                                    <TabsTrigger value="metadata">File Info</TabsTrigger>
                                                </TabsList>
                                                
                                                <TabsContent value="analysis" className="mt-4">
                                                    <div className="bg-slate-900/50 rounded-lg p-6 max-h-96 overflow-y-auto">
                                                        <pre className="text-sm text-slate-300 whitespace-pre-wrap">
                                                            {analysisResult.analysis_result}
                                                        </pre>
                                                    </div>
                                                </TabsContent>
                                                
                                                <TabsContent value="metadata" className="mt-4 space-y-4">
                                                    <div className="grid grid-cols-2 gap-4">
                                                        <div className="bg-slate-800/50 p-3 rounded-lg">
                                                            <label className="text-xs text-slate-400 uppercase tracking-wide">Filename</label>
                                                            <p className="text-white font-medium">{analysisResult.filename}</p>
                                                        </div>
                                                        <div className="bg-slate-800/50 p-3 rounded-lg">
                                                            <label className="text-xs text-slate-400 uppercase tracking-wide">File Type</label>
                                                            <p className="text-white font-medium">{analysisResult.file_type}</p>
                                                        </div>
                                                    </div>
                                                    <div className="bg-slate-800/50 p-3 rounded-lg">
                                                        <label className="text-xs text-slate-400 uppercase tracking-wide">Summary</label>
                                                        <p className="text-slate-300 mt-1">{analysisResult.summary}</p>
                                                    </div>
                                                </TabsContent>
                                            </Tabs>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ) : (
                                <Card className="tech-card border-dashed border-slate-600/50">
                                    <CardContent className="p-12 text-center">
                                        <Brain className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                                        <h3 className="text-lg font-medium text-slate-300 mb-2">
                                            Ready to Analyze
                                        </h3>
                                        <p className="text-slate-500">
                                            Upload a file to get started with AI-powered analysis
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