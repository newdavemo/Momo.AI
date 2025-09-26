import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Video, Wand2, Construction } from 'lucide-react';
import { motion } from 'framer-motion';

export default function VideoStudio() {
  return (
    <div className="min-h-screen bg-transparent p-6 text-slate-200 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full text-center"
      >
        <Card className="tech-card border-red-500/20">
          <CardHeader>
            <CardTitle className="flex items-center justify-center gap-3 text-3xl font-bold text-white">
              <div className="p-3 bg-gradient-to-r from-red-500 to-yellow-500 rounded-lg shadow-lg">
                <Video className="w-6 h-6 text-white" />
              </div>
              AI Video Studio
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 p-8">
            <div className="flex justify-center">
                <Construction className="w-24 h-24 text-yellow-400" />
            </div>
            <h2 className="text-2xl font-bold text-yellow-300">Module Under Construction</h2>
            <p className="text-slate-300">
              Our AI Video Generation and Editing module is currently in development. Our neural networks are learning the art of cinematography and editing to bring you a state-of-the-art video creation experience.
            </p>
            <p className="text-slate-400">
              Soon, you'll be able to generate stunning video content from simple text prompts. Check back for updates!
            </p>
            <Button variant="outline" className="border-yellow-500/30 text-yellow-300 hover:bg-yellow-500/10">
                Notify Me When Ready
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}