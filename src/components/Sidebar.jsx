import React from 'react';
import { Home, Video, FolderOpen, Settings, Zap } from 'lucide-react';

export function Sidebar({ currentView, onViewChange }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'editor', label: 'Video Editor', icon: Video },
    { id: 'assets', label: 'Asset Library', icon: FolderOpen },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="w-64 bg-surface border-r border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold">VideoFlow AI</span>
        </div>
      </div>
      
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onViewChange(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    currentView === item.id
                      ? 'bg-accent text-white'
                      : 'text-text-muted hover:bg-border hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-border">
        <div className="bg-border rounded-lg p-3">
          <div className="text-sm text-text-muted mb-1">Credits Remaining</div>
          <div className="text-lg font-semibold">100</div>
          <button className="mt-2 text-xs text-accent hover:underline">
            Upgrade Plan
          </button>
        </div>
      </div>
    </div>
  );
}