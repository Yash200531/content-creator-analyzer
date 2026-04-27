/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Link2, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { CoreAnalytics } from './components/Analytics';
import { AISuggestions } from './components/AISuggestions';
import { ChartsSection } from './components/Charts';
import { ToolsSection } from './components/Tools';
import { ReportSection } from './components/Report';
import { Features } from './components/Features';
import { Footer } from './components/Footer';
import { analyzeCreatorLink, AnalysisResult } from './lib/gemini';

const INITIAL_INSIGHTS = {
  engagement: "4.2%",
  growth: "+12%",
  consistency: "85/100"
};

const INITIAL_SUGGESTIONS = [
  {
    title: "Improve frequency",
    description: "Post 2 more videos per week to boost reach.",
    icon: "clock"
  },
  {
    title: "Use trending keywords",
    description: "\"Productivity\" and \"AI Tools\" are trending.",
    icon: "trending-up"
  },
  {
    title: "Optimize thumbnails",
    description: "Increase contrast by 15% for better CTR.",
    icon: "image"
  }
];

export default function App() {
  const [link, setLink] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisData, setAnalysisData] = useState<AnalysisResult | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!link) return;

    setIsAnalyzing(true);
    const result = await analyzeCreatorLink(link);
    setAnalysisData(result);
    setIsAnalyzing(false);
  };

  const currentInsights = analysisData?.insights || INITIAL_INSIGHTS;
  const currentSuggestions = analysisData?.suggestions || INITIAL_SUGGESTIONS;

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-grow max-w-7xl mx-auto w-full px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-[#111827] mb-4 tracking-tight leading-tight"
          >
            Analyze. Improve. <span className="text-[#3b82f6]">Grow.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-500 mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            AI-powered insights for content creators to scale faster than ever.
          </motion.p>

          <motion.form 
            onSubmit={handleAnalyze}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto relative group mb-12"
          >
            <div className="flex items-center px-4 py-2 bg-white rounded-2xl shadow-xl border border-gray-100 transition-all focus-within:border-blue-100">
              <input 
                type="text" 
                placeholder="Paste YouTube, Instagram, or TikTok link"
                className="flex-grow bg-transparent outline-none text-gray-600 placeholder:text-gray-400 text-base px-4 py-3"
                value={link}
                onChange={(e) => setLink(e.target.value)}
              />
              <button 
                disabled={isAnalyzing}
                className="px-8 py-3 bg-[#3b82f6] text-white rounded-xl font-bold flex items-center gap-2 hover:bg-blue-600 transition-all shadow-lg shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
              >
                {isAnalyzing ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Sparkles size={18} />
                )}
                {isAnalyzing ? "Analyzing..." : "Analyze Now"}
              </button>
            </div>
          </motion.form>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 space-y-8">
            <CoreAnalytics insights={currentInsights} />
            <ChartsSection />
          </div>
          
          <div className="space-y-8">
            <AISuggestions suggestions={currentSuggestions} />
            <ToolsSection />
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
            <div className="h-full">
              <ReportSection />
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 flex items-center justify-center text-center">
              <div>
                <h3 className="text-xl font-bold mb-4">Coming Soon: AI Trend Forecasting</h3>
                <p className="text-gray-500">Stay ahead of the curve with our upcoming predictive analytics engine.</p>
                <div className="mt-6 inline-flex items-center gap-2 text-blue-600 font-bold uppercase text-[10px] tracking-widest px-3 py-1 bg-blue-50 rounded-full">
                  Elite Feature
                </div>
              </div>
            </div>
          </div>
        </div>

        <Features />
      </main>

      <Footer />
    </div>
  );
}

