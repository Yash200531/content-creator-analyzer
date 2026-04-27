import React from 'react';
import { Globe, Instagram } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="flex items-center justify-between pt-6 mt-16 border-t border-gray-100 text-[10px] text-gray-400 font-medium">
      <div className="flex items-center gap-2">
        <span className="font-bold text-gray-600">Content Creator Analyzer</span>
        <span>© 2024 Content Creator Analyzer – Precision Analytics for Modern Creators</span>
      </div>
      <div className="flex gap-4">
        <a href="#" className="hover:text-gray-600 transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-gray-600 transition-colors">Terms of Service</a>
        <a href="#" className="hover:text-gray-600 transition-colors">Contact Support</a>
      </div>
    </footer>
  );
};
