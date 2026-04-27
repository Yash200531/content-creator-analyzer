import React from 'react';
import { Bell, Settings, User } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <nav className="h-16 px-8 bg-white border-b border-gray-100 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#3b82f6] rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-full"></div>
          </div>
          <span className="text-xl font-bold tracking-tight text-[#111827]">Content Creator Analyzer</span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <a href="#" className="text-sm font-medium text-[#3b82f6]">Dashboard</a>
          <a href="#" className="text-sm font-medium text-gray-500 hover:text-gray-800 transition-colors">Tools</a>
          <a href="#" className="text-sm font-medium text-gray-500 hover:text-gray-800 transition-colors">Reports</a>
          <a href="#" className="text-sm font-medium text-gray-500 hover:text-gray-800 transition-colors">Profile</a>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors">
          <Bell size={20} />
        </button>
        <div className="w-10 h-10 bg-[#3b82f6] rounded-full border-2 border-white shadow-sm overflow-hidden flex items-center justify-center">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" className="w-8 h-8" />
        </div>
      </div>
    </nav>
  );
};
