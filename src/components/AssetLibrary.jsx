import React from 'react';
import { AssetPanel } from './AssetPanel';

export function AssetLibrary() {
  // Mock project for standalone asset library view
  const mockProject = {
    projectId: 'global',
    projectName: 'All Assets',
  };

  return (
    <div className="h-full">
      <AssetPanel project={mockProject} />
    </div>
  );
}