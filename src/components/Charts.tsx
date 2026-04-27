import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

const areaData = [
  { name: 'Day 1', views: 2400 },
  { name: 'Day 2', views: 1398 },
  { name: 'Day 3', views: 3800 },
  { name: 'Day 4', views: 2908 },
  { name: 'Day 5', views: 4800 },
  { name: 'Day 6', views: 3800 },
  { name: 'Day 7', views: 5300 },
];

const barData = [
  { name: 'Mon', engagement: 45 },
  { name: 'Tue', engagement: 65 },
  { name: 'Wed', engagement: 95 },
  { name: 'Thu', engagement: 75 },
  { name: 'Fri', engagement: 50 },
];

export const ChartsSection: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-lg font-bold text-gray-900">Views over time</h2>
          <select className="text-xs font-semibold text-gray-500 bg-gray-50 border-none rounded-lg px-2 py-1 outline-none">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
          </select>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={areaData}>
              <defs>
                <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" hide />
              <YAxis hide />
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#f1f5f9" />
              <Area 
                type="monotone" 
                dataKey="views" 
                stroke="#3b82f6" 
                strokeWidth={4} 
                fillOpacity={1} 
                fill="url(#colorViews)" 
                animationDuration={1500}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-gray-900">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-lg font-bold">Engagement breakdown</h2>
          <button className="text-sm font-semibold text-blue-600 hover:underline">View details</button>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }} 
              />
              <YAxis hide />
              <Bar dataKey="engagement" radius={[6, 6, 0, 0]} barSize={24}>
                {barData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.name === 'Wed' ? '#6366f1' : '#e0e7ff'} 
                    style={{ filter: entry.name === 'Wed' ? 'drop-shadow(0 4px 6px rgba(99, 102, 241, 0.4))' : 'none' }}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

