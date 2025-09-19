import React, { useState, useCallback } from 'react';
import { Plus, Play, Settings, Trash2 } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { v4 as uuidv4 } from 'uuid';

export function VisualSequenceBuilder({ project }) {
  const { dispatch } = useApp();
  const [selectedNode, setSelectedNode] = useState(null);
  const [nodes, setNodes] = useState(project.sequenceData || []);

  const nodeTypes = [
    { type: 'start', label: 'Start', color: 'bg-green-500' },
    { type: 'scene', label: 'Scene', color: 'bg-blue-500' },
    { type: 'decision', label: 'Decision', color: 'bg-yellow-500' },
    { type: 'end', label: 'End', color: 'bg-red-500' },
  ];

  const addNode = useCallback((type) => {
    const newNode = {
      id: uuidv4(),
      type,
      label: `${type.charAt(0).toUpperCase() + type.slice(1)} Node`,
      x: Math.random() * 400 + 100,
      y: Math.random() * 300 + 100,
      connections: [],
      data: {}
    };
    
    const updatedNodes = [...nodes, newNode];
    setNodes(updatedNodes);
    
    dispatch({
      type: 'UPDATE_PROJECT',
      payload: {
        projectId: project.projectId,
        updates: { sequenceData: updatedNodes }
      }
    });
  }, [nodes, project.projectId, dispatch]);

  const deleteNode = useCallback((nodeId) => {
    const updatedNodes = nodes.filter(node => node.id !== nodeId);
    setNodes(updatedNodes);
    setSelectedNode(null);
    
    dispatch({
      type: 'UPDATE_PROJECT',
      payload: {
        projectId: project.projectId,
        updates: { sequenceData: updatedNodes }
      }
    });
  }, [nodes, project.projectId, dispatch]);

  return (
    <div className="flex h-full">
      <div className="flex-1 bg-bg relative overflow-hidden">
        <div className="absolute top-4 left-4 z-10">
          <div className="bg-surface rounded-lg p-3 shadow-card">
            <h4 className="text-sm font-medium mb-3">Add Nodes</h4>
            <div className="grid grid-cols-2 gap-2">
              {nodeTypes.map((nodeType) => (
                <button
                  key={nodeType.type}
                  onClick={() => addNode(nodeType.type)}
                  className="flex items-center space-x-2 px-3 py-2 bg-border hover:bg-accent rounded-lg transition-colors text-sm"
                >
                  <div className={`w-3 h-3 rounded-full ${nodeType.color}`} />
                  <span>{nodeType.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute inset-0 p-4">
          <svg className="w-full h-full">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="hsl(240 5.9% 20%)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
          
          {nodes.map((node) => {
            const nodeType = nodeTypes.find(t => t.type === node.type);
            return (
              <div
                key={node.id}
                className={`absolute bg-surface border-2 rounded-lg p-3 cursor-move shadow-card ${
                  selectedNode?.id === node.id ? 'border-accent' : 'border-border'
                }`}
                style={{ left: node.x, top: node.y }}
                onClick={() => setSelectedNode(node)}
              >
                <div className="flex items-center space-x-2 mb-2">
                  <div className={`w-3 h-3 rounded-full ${nodeType?.color || 'bg-gray-500'}`} />
                  <span className="text-sm font-medium">{node.label}</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button className="p-1 text-text-muted hover:text-white">
                    <Play className="w-3 h-3" />
                  </button>
                  <button className="p-1 text-text-muted hover:text-white">
                    <Settings className="w-3 h-3" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteNode(node.id);
                    }}
                    className="p-1 text-text-muted hover:text-red-400"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {selectedNode && (
        <div className="w-80 bg-surface border-l border-border p-4">
          <h3 className="font-semibold mb-4">Node Properties</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Node Label</label>
              <input
                type="text"
                value={selectedNode.label}
                onChange={(e) => {
                  const updatedNode = { ...selectedNode, label: e.target.value };
                  setSelectedNode(updatedNode);
                  const updatedNodes = nodes.map(node =>
                    node.id === selectedNode.id ? updatedNode : node
                  );
                  setNodes(updatedNodes);
                }}
                className="w-full px-3 py-2 bg-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                value={selectedNode.data.description || ''}
                onChange={(e) => {
                  const updatedNode = {
                    ...selectedNode,
                    data: { ...selectedNode.data, description: e.target.value }
                  };
                  setSelectedNode(updatedNode);
                }}
                className="w-full px-3 py-2 bg-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent h-20 resize-none"
                placeholder="Describe this node..."
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Duration (seconds)</label>
              <input
                type="number"
                value={selectedNode.data.duration || 5}
                onChange={(e) => {
                  const updatedNode = {
                    ...selectedNode,
                    data: { ...selectedNode.data, duration: parseInt(e.target.value) }
                  };
                  setSelectedNode(updatedNode);
                }}
                className="w-full px-3 py-2 bg-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                min="1"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}