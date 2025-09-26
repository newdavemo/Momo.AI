import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Download, Code2 } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function MusicPreview({ code }) {
    return (
        <Card className="bg-white/10 backdrop-blur-md border-purple-500/20">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                    <Play className="w-5 h-5 text-purple-400" />
                    Music Preview
                </CardTitle>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="preview" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 bg-black/20">
                        <TabsTrigger value="preview" className="text-white">Preview</TabsTrigger>
                        <TabsTrigger value="code" className="text-white">Source Code</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="preview" className="space-y-4">
                        <div className="bg-black/30 rounded-lg p-6 text-center">
                            <div className="text-purple-300 mb-4">
                                <p>Generated music will appear here</p>
                                <p className="text-sm text-slate-400 mt-2">
                                    Interactive audio player with Web Audio API synthesis
                                </p>
                            </div>
                            <div className="flex gap-3 justify-center">
                                <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                                    <Play className="w-4 h-4 mr-2" />
                                    Play
                                </Button>
                                <Button size="sm" variant="outline" className="border-purple-500/30 text-purple-300">
                                    <Download className="w-4 h-4 mr-2" />
                                    Export WAV
                                </Button>
                            </div>
                        </div>
                    </TabsContent>
                    
                    <TabsContent value="code" className="space-y-4">
                        <div className="bg-slate-900 rounded-lg p-4 text-sm text-green-400 font-mono max-h-64 overflow-y-auto">
                            <pre>{code}</pre>
                        </div>
                        <Button size="sm" variant="outline" className="border-purple-500/30 text-purple-300">
                            <Code2 className="w-4 h-4 mr-2" />
                            Copy Code
                        </Button>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}