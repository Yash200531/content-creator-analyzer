import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

const features = [
  "Retention Analysis",
  "Sentiment Tracking",
  "Global Benchmarks",
  "Trend Prediction"
];

export const Features: React.FC = () => {
  return (
    <div className="flex flex-col lg:flex-row items-center gap-16 py-16">
      <div className="w-full lg:w-1/2 relative">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="rounded-3xl overflow-hidden shadow-2xl relative"
        >
          <img 
            src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070&auto=format&fit=crop" 
            alt="Creator Studio" 
            className="w-full aspect-video object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </motion.div>
        
        {/* Testimonial Badge */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="absolute -bottom-6 -right-6 lg:right-12 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-xs"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 bg-green-500 rounded-full" />
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Live Insights</span>
          </div>
          <p className="text-sm font-medium text-gray-800 leading-relaxed italic">
            "Content Creator Analyzer changed how I view my audience growth. The trend prediction is scary accurate."
          </p>
          <div className="mt-4 flex items-center gap-3">
            <div className="text-[10px] font-bold text-blue-600">— Alex Rivers, Tech Reviewer</div>
          </div>
        </motion.div>
      </div>

      <div className="w-full lg:w-1/2">
        <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">Master the Algorithm</h2>
        <p className="text-lg text-gray-500 mb-10 leading-relaxed">
          Our platform doesn't just show numbers; it tells a story. Understand exactly why your last video went viral and how to replicate that success across all your social channels using advanced data modeling.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
          {features.map((feature, i) => (
            <div key={i} className="flex items-center gap-3">
              <CheckCircle2 className="text-blue-500" size={24} />
              <span className="font-semibold text-gray-700">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
