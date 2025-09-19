import React, { useState } from 'react';
import { Play, Pause, Download, Share2, Settings } from 'lucide-react';

export function VideoPreview({ project }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration] = useState(30); // Mock duration

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
  };

  const handleExport = () => {
    // Mock export functionality
    alert('Export functionality would be implemented here');
  };

  const handleShare = () => {
    // Mock share functionality
    alert('Share functionality would be implemented here');
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Video Preview</h2>
        
        <div className="flex items-center space-x-4">
          <button
            onClick={handleShare}
            className="flex items-center space-x-2 px-4 py-2 bg-border hover:bg-accent rounded-lg transition-colors"
          >
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>
          
          <button
            onClick={handleExport}
            className="flex items-center space-x-2 bg-accent hover:bg-blue-600 px-4 py-2 rounded-lg transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>
      
      <div className="flex-1 flex flex-col lg:flex-row gap-6">
        <div className="flex-1">
          <div className="bg-surface rounded-lg overflow-hidden shadow-card">
            <div className="aspect-video bg-black flex items-center justify-center relative">
              <div className="text-center">
                <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  {isPlaying ? (
                    <Pause className="w-8 h-8 text-white" />
                  ) : (
                    <Play className="w-8 h-8 text-white ml-1" />
                  )}
                </div>
                <p className="text-white">Video preview will appear here</p>
                <p className="text-gray-400 text-sm mt-2">
                  Build your sequence to generate preview
                </p>
              </div>
              
              <button
                onClick={togglePlayback}
                className="absolute inset-0 w-full h-full"
              />
            </div>
            
            <div className="p-4">
              <div className="flex items-center space-x-4">
                <button
                  onClick={togglePlayback}
                  className="p-2 bg-accent rounded-lg hover:bg-blue-600 transition-colors"
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5" />
                  ) : (
                    <Play className="w-5 h-5" />
                  )}
                </button>
                
                <div className="flex-1">
                  <div className="relative">
                    <div className="w-full h-2 bg-border rounded-full">
                      <div 
                        className="h-full bg-accent rounded-full transition-all"
                        style={{ width: `${(currentTime / duration) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex justify-between text-sm text-text-muted mt-1">
                    <span>{Math.floor(currentTime)}s</span>
                    <span>{duration}s</span>
                  </div>
                </div>
                
                <button className="p-2 text-text-muted hover:text-white transition-colors">
                  <Settings className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="w-full lg:w-80">
          <div className="bg-surface rounded-lg p-4 shadow-card">
            <h3 className="font-semibold mb-4">Export Settings</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Resolution</label>
                <select className="w-full px-3 py-2 bg-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent">
                  <option>1920x1080 (1080p)</option>
                  <option>1280x720 (720p)</option>
                  <option>3840x2160 (4K)</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Format</label>
                <select className="w-full px-3 py-2 bg-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent">
                  <option>MP4</option>
                  <option>MOV</option>
                  <option>AVI</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Quality</label>
                <select className="w-full px-3 py-2 bg-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent">
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Frame Rate</label>
                <select className="w-full px-3 py-2 bg-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent">
                  <option>30 FPS</option>
                  <option>60 FPS</option>
                  <option>24 FPS</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="bg-surface rounded-lg p-4 shadow-card mt-4">
            <h3 className="font-semibold mb-4">Sequence Info</h3>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-text-muted">Total Nodes:</span>
                <span>{project.sequenceData?.length || 0}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Estimated Duration:</span>
                <span>{duration}s</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Last Updated:</span>
                <span>{new Date(project.updatedAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}