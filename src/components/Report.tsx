import React from 'react';
import { Download, LayoutGrid } from 'lucide-react';

export const ReportSection: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-full flex flex-col">
      <h2 className="text-sm font-bold text-[#111827]">Deep Insight Report</h2>
      <p className="text-[11px] text-gray-400 mt-2 mb-6">
        Comprehensive 42-page breakdown of your niche and audience personas.
      </p>
      
      <div className="mt-auto space-y-2">
        <button className="w-full py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs font-bold text-gray-700 hover:bg-gray-100 transition-colors">
          View Online
        </button>
        <button className="w-full py-2 bg-[#111827] text-white rounded-lg text-xs font-bold shadow-md hover:opacity-90 transition-opacity">
          Download Report
        </button>
      </div>
    </div>
  );
};
