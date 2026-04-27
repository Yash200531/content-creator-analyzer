import React from 'react';
import { TrendingUp, Users, Activity } from 'lucide-react';
import { motion } from 'motion/react';

interface CardProps {
  title: string;
  value: string;
  change?: string;
  isLive?: boolean;
}

export const AnalyticsCards: React.FC<CardProps & { subtitle?: string }> = ({ title, value, change, isLive }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
    >
      <div className="flex flex-col">
        <span className="text-sm font-medium text-gray-500 mb-1">{title}</span>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-gray-900">{value}</span>
          {change && (
            <span className={change.startsWith('+') || change.includes('growth') ? "text-xs font-semibold text-green-500" : "text-xs font-semibold text-blue-500"}>
              {change}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export const CoreAnalytics: React.FC<{ insights: { engagement: string; growth: string; consistency: string } }> = ({ insights }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
        <div className="flex justify-between items-start mb-1">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Engagement Rate</span>
          <span className="px-2 py-0.5 bg-red-50 text-red-500 text-[10px] font-bold rounded-full border border-red-100">LIVE</span>
        </div>
        <div className="text-3xl font-bold text-[#111827]">{insights.engagement}</div>
        <div className="text-[10px] text-green-500 font-bold mt-1 flex items-center">
          <TrendingUp size={10} className="mr-0.5" /> +1.2% from last week
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Views Growth</span>
        <div className="text-3xl font-bold text-[#111827] mt-1">{insights.growth}</div>
        <div className="text-[10px] text-green-500 font-bold mt-1 flex items-center">
          <TrendingUp size={10} className="mr-0.5" /> +1.2k new views
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Consistency Score</span>
        <div className="flex items-center gap-3 mt-1">
          <div className="text-3xl font-bold text-[#111827]">
            {insights.consistency.split('/')[0]}
            <span className="text-lg text-gray-300">/100</span>
          </div>
          <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#3b82f6] transition-all duration-1000" 
              style={{ width: insights.consistency.includes('/') ? `${insights.consistency.split('/')[0]}%` : '85%' }} 
            />
          </div>
        </div>
      </div>
    </div>
  );
};
