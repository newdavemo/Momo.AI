import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Download, Code2 } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function AnimationPreview({ code }) {
    const downloadAnimation = () => {
        const blob = new Blob([code], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'animation.html';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <Card className="bg-white/10 backdrop-blur-md border-orange-500/20">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                    <Play className="w-5 h-5 text-orange-400" />
                    Animation Preview
                </CardTitle>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="preview" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 bg-black/20">
                        <TabsTrigger value="preview" className="text-white data-[state=active]:bg-orange-500/20 data-[state=active]:text-orange-200">Preview</TabsTrigger>
                        <TabsTrigger value="code" className="text-white data-[state=active]:bg-orange-500/20 data-[state=active]:text-orange-200">Source Code</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="preview" className="mt-4 space-y-4">
                        <div className="aspect-video bg-black rounded-lg overflow-hidden border border-orange-500/30">
                            <iframe
                                srcDoc={code}
                                title="Animation Preview"
                                sandbox="allow-scripts"
                                className="w-full h-full"
                            />
                        </div>
                         <Button onClick={downloadAnimation} size="sm" variant="outline" className="border-orange-500/30 text-orange-300 hover:bg-orange-500/10">
                            <Download className="w-4 h-4 mr-2" />
                            Download HTML
                        </Button>
                    </TabsContent>
                    
                    <TabsContent value="code" className="mt-4 space-y-4">
                        <div className="bg-slate-900 rounded-lg p-4 text-sm text-green-400 font-mono max-h-64 overflow-y-auto">
                            <pre><code>{code}</code></pre>
                        </div>
                        <Button
                            onClick={() => navigator.clipboard.writeText(code)}
                            size="sm"
                            variant="outline"
                            className="border-orange-500/30 text-orange-300 hover:bg-orange-500/10"
                        >
                            <Code2 className="w-4 h-4 mr-2" />
                            Copy Code
                        </Button>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}