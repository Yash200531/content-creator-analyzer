import React from 'react';
import { Sparkles, Clock, TrendingUp, Image as ImageIcon } from 'lucide-react';
import { motion } from 'motion/react';

interface Suggestion {
  title: string;
  description: string;
  icon: string;
}

export const AISuggestions: React.FC<{ suggestions: Suggestion[] }> = ({ suggestions }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'clock': return <Clock size={18} />;
      case 'trending-up': return <TrendingUp size={18} />;
      case 'image': return <ImageIcon size={18} />;
      default: return <Sparkles size={18} />;
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-500 to-purple-500 p-6 rounded-2xl text-white shadow-lg shadow-purple-200">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles size={20} className="text-purple-200" />
        <h2 className="text-lg font-bold">AI Suggestions</h2>
      </div>
      
      <div className="space-y-4">
        {suggestions.map((s, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-start gap-4 p-4 bg-white/10 rounded-xl backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-colors cursor-pointer"
          >
            <div className="p-2 bg-white/20 rounded-lg shrink-0">
              {getIcon(s.icon)}
            </div>
            <div>
              <div className="font-bold text-sm">{s.title}</div>
              <div className="text-white/80 text-xs mt-0.5">{s.description}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
