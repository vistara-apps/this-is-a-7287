import React, { useState } from 'react';
import { VisualSequenceBuilder } from './VisualSequenceBuilder';
import { AIAssetGenerator } from './AIAssetGenerator';
import { AssetPanel } from './AssetPanel';
import { VideoPreview } from './VideoPreview';
import { Layers, Wand2, Image, Play } from 'lucide-react';

export function ProjectEditor({ project }) {
  const [activePanel, setActivePanel] = useState('sequence');

  if (!project) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-text-muted">Select a project to start editing</p>
      </div>
    );
  }

  const panels = [
    { id: 'sequence', label: 'Sequence', icon: Layers },
    { id: 'ai-generator', label: 'AI Generator', icon: Wand2 },
    { id: 'assets', label: 'Assets', icon: Image },
    { id: 'preview', label: 'Preview', icon: Play },
  ];

  const renderActivePanel = () => {
    switch (activePanel) {
      case 'sequence':
        return <VisualSequenceBuilder project={project} />;
      case 'ai-generator':
        return <AIAssetGenerator project={project} />;
      case 'assets':
        return <AssetPanel project={project} />;
      case 'preview':
        return <VideoPreview project={project} />;
      default:
        return <VisualSequenceBuilder project={project} />;
    }
  };

  return (
    <div className="flex h-full">
      <div className="w-64 bg-surface border-r border-border">
        <div className="p-4 border-b border-border">
          <h3 className="font-semibold">{project.projectName}</h3>
          <p className="text-sm text-text-muted">Project Editor</p>
        </div>
        
        <nav className="p-4">
          <ul className="space-y-2">
            {panels.map((panel) => {
              const Icon = panel.icon;
              return (
                <li key={panel.id}>
                  <button
                    onClick={() => setActivePanel(panel.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                      activePanel === panel.id
                        ? 'bg-accent text-white'
                        : 'text-text-muted hover:bg-border hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{panel.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      
      <div className="flex-1">
        {renderActivePanel()}
      </div>
    </div>
  );
}