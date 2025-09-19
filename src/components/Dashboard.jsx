import React, { useState } from 'react';
import { Plus, Play, Calendar, MoreHorizontal } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { CreateProjectModal } from './CreateProjectModal';

export function Dashboard({ onProjectSelect }) {
  const { state, dispatch } = useApp();
  const [showCreateModal, setShowCreateModal] = useState(false);

  const handleCreateProject = (projectName) => {
    dispatch({
      type: 'CREATE_PROJECT',
      payload: { name: projectName }
    });
    setShowCreateModal(false);
  };

  return (
    <div className="p-6 h-full overflow-y-auto custom-scrollbar">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Your Projects</h2>
            <p className="text-text-muted">Create and manage your video projects</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center space-x-2 bg-accent hover:bg-blue-600 px-4 py-2 rounded-lg transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>New Project</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {state.projects.map((project) => (
            <div
              key={project.projectId}
              className="bg-surface rounded-lg overflow-hidden shadow-card hover:shadow-modal transition-shadow cursor-pointer"
              onClick={() => onProjectSelect(project)}
            >
              <div className="aspect-video bg-border relative">
                <img
                  src={project.thumbnail}
                  alt={project.projectName}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <Play className="w-8 h-8 text-white" />
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-sm line-clamp-2">{project.projectName}</h3>
                  <button className="text-text-muted hover:text-white">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="flex items-center text-xs text-text-muted">
                  <Calendar className="w-3 h-3 mr-1" />
                  <span>{new Date(project.updatedAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-surface rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {state.projects.slice(0, 3).map((project) => (
              <div key={project.projectId} className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                  <Video className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{project.projectName}</p>
                  <p className="text-sm text-text-muted">
                    Updated {new Date(project.updatedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showCreateModal && (
        <CreateProjectModal
          onClose={() => setShowCreateModal(false)}
          onCreate={handleCreateProject}
        />
      )}
    </div>
  );
}