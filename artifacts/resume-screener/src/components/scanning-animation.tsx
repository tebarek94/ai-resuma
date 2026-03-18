import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Search, FileText } from 'lucide-react';

export function ScanningAnimation() {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4">
      <div className="relative w-32 h-40 mb-8 rounded-xl overflow-hidden border-2 border-primary/30 bg-card shadow-2xl shadow-primary/20 flex items-center justify-center">
        <FileText className="w-16 h-16 text-muted-foreground/30" />
        
        {/* Scanner Line */}
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-transparent to-primary/40 animate-scan">
          <div className="absolute bottom-0 left-0 w-full h-[2px] bg-primary shadow-[0_0_8px_2px_rgba(59,130,246,0.5)]"></div>
        </div>
      </div>
      
      <div className="flex items-center space-x-3 mb-2">
        <BrainCircuit className="w-6 h-6 text-primary animate-pulse" />
        <h3 className="text-2xl font-display font-bold text-foreground">Analyzing Resume</h3>
      </div>
      <p className="text-muted-foreground text-center max-w-md">
        Our AI is evaluating skills, experience, and education against the job requirements...
      </p>
      
      <div className="mt-8 flex space-x-2">
        <motion.div className="w-2 h-2 rounded-full bg-primary" animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }} transition={{ duration: 1, repeat: Infinity, delay: 0 }} />
        <motion.div className="w-2 h-2 rounded-full bg-primary" animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }} transition={{ duration: 1, repeat: Infinity, delay: 0.2 }} />
        <motion.div className="w-2 h-2 rounded-full bg-primary" animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }} transition={{ duration: 1, repeat: Infinity, delay: 0.4 }} />
      </div>
    </div>
  );
}
