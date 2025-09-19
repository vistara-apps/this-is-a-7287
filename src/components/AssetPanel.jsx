import React, { useState } from 'react';
import { Upload, Search, Filter, Grid, List } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export function AssetPanel({ project }) {
  const { state } = useApp();
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const projectAssets = state.assets.filter(asset => asset.projectId === project.projectId);
  
  const filteredAssets = projectAssets.filter(asset => {
    const matchesSearch = asset.metadata.prompt?.toLowerCase().includes(searchTerm.toLowerCase()) || true;
    const matchesType = filterType === 'all' || asset.assetType === filterType;
    return matchesSearch && matchesType;
  });

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    files.forEach(file => {
      const url = URL.createObjectURL(file);
      // In a real app, you'd upload to cloud storage here
      console.log('File uploaded:', file.name, url);
    });
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Asset Library</h2>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-accent' : 'bg-border'}`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-accent' : 'bg-border'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
          
          <label className="flex items-center space-x-2 bg-accent hover:bg-blue-600 px-4 py-2 rounded-lg cursor-pointer transition-colors">
            <Upload className="w-4 h-4" />
            <span>Upload</span>
            <input
              type="file"
              multiple
              accept="image/*,video/*,audio/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>
      
      <div className="flex items-center space-x-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search assets..."
            className="w-full pl-10 pr-4 py-2 bg-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="px-4 py-2 bg-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <option value="all">All Types</option>
          <option value="image">Images</option>
          <option value="video">Videos</option>
          <option value="voiceover">Voiceovers</option>
        </select>
      </div>
      
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {filteredAssets.length === 0 ? (
          <div className="text-center py-12 text-text-muted">
            <Upload className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-medium mb-2">No assets yet</h3>
            <p>Upload files or generate assets with AI to get started</p>
          </div>
        ) : (
          <div className={viewMode === 'grid' 
            ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'
            : 'space-y-3'
          }>
            {filteredAssets.map((asset) => (
              <div
                key={asset.assetId}
                className={`bg-surface rounded-lg overflow-hidden shadow-card hover:shadow-modal transition-shadow cursor-pointer ${
                  viewMode === 'list' ? 'flex items-center p-3' : ''
                }`}
              >
                {viewMode === 'grid' ? (
                  <>
                    <div className="aspect-video bg-border flex items-center justify-center">
                      {asset.assetType === 'image' ? (
                        <img
                          src={asset.url}
                          alt="Asset"
                          className="w-full h-full object-cover"
                        />
                      ) : asset.assetType === 'video' ? (
                        <video
                          src={asset.url}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-center p-4">
                          <div className="w-8 h-8 bg-accent rounded-lg mx-auto mb-2" />
                          <span className="text-sm">Audio</span>
                        </div>
                      )}
                    </div>
                    <div className="p-3">
                      <p className="text-sm font-medium capitalize">{asset.assetType}</p>
                      <p className="text-xs text-text-muted line-clamp-2">
                        {asset.metadata.prompt || 'Uploaded asset'}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-16 h-16 bg-border rounded-lg flex-shrink-0 mr-3" />
                    <div className="flex-1">
                      <p className="font-medium capitalize">{asset.assetType}</p>
                      <p className="text-sm text-text-muted">
                        {asset.metadata.prompt || 'Uploaded asset'}
                      </p>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}