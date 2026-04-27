import React from 'react';
import { Play, FileText, Layout, ChevronRight } from 'lucide-react';

const tools = [
  {
    title: "Video Editing Pro",
    desc: "40% faster rendering",
    icon: <Play size={20} />,
    color: "bg-blue-500"
  },
  {
    title: "Script Writing AI",
    desc: "SEO-optimized hooks",
    icon: <FileText size={20} />,
    color: "bg-purple-500"
  },
  {
    title: "Thumbnail Gen",
    desc: "A/B test ready",
    icon: <Layout size={20} />,
    color: "bg-gray-800"
  }
];

export const ToolsSection: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-full flex flex-col">
      <h2 className="text-sm font-bold text-gray-900 mb-4">Tools for You</h2>
      <div className="space-y-3 flex-grow">
        {tools.map((tool, i) => (
          <button key={i} className="w-full flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100 hover:border-blue-100 transition-all text-left group">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white ${tool.color}`}>
                {tool.icon}
              </div>
              <div>
                <div className="font-bold text-xs text-gray-900">{tool.title}</div>
                <div className="text-[10px] text-gray-400 mt-0.5">{tool.desc}</div>
              </div>
            </div>
            <ChevronRight size={14} className="text-gray-300 group-hover:text-blue-500 transition-colors" />
          </button>
        ))}
      </div>
    </div>
  );
};
