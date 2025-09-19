import React, { useState } from 'react';
import { Wand2, Image, Video, Mic, Download } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import OpenAI from 'openai';

export function AIAssetGenerator({ project }) {
  const { dispatch } = useApp();
  const [prompt, setPrompt] = useState('');
  const [assetType, setAssetType] = useState('image');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedAssets, setGeneratedAssets] = useState([]);

  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || '',
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  });

  const assetTypes = [
    { id: 'image', label: 'Image', icon: Image, description: 'Generate AI images for your scenes' },
    { id: 'video', label: 'Video Clip', icon: Video, description: 'Create short video segments' },
    { id: 'voiceover', label: 'Voiceover', icon: Mic, description: 'Generate AI voiceover scripts' },
  ];

  const generateAsset = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    try {
      let generatedAsset;

      switch (assetType) {
        case 'image':
          // For demo purposes, we'll use a placeholder image service
          // In production, you'd use OpenAI's DALL-E API
          generatedAsset = {
            id: Date.now(),
            type: 'image',
            prompt,
            url: `https://picsum.photos/512/512?random=${Date.now()}`,
            createdAt: new Date().toISOString()
          };
          break;

        case 'video':
          // Placeholder for video generation
          generatedAsset = {
            id: Date.now(),
            type: 'video',
            prompt,
            url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
            createdAt: new Date().toISOString()
          };
          break;

        case 'voiceover':
          // Generate script text using OpenAI
          const completion = await openai.chat.completions.create({
            model: "google/gemini-2.0-flash-001",
            messages: [
              {
                role: "system",
                content: "You are a professional script writer. Create a compelling voiceover script based on the user's prompt. Keep it concise and engaging."
              },
              {
                role: "user",
                content: prompt
              }
            ],
            max_tokens: 500
          });

          generatedAsset = {
            id: Date.now(),
            type: 'voiceover',
            prompt,
            script: completion.choices[0].message.content,
            createdAt: new Date().toISOString()
          };
          break;

        default:
          throw new Error('Unknown asset type');
      }

      setGeneratedAssets(prev => [generatedAsset, ...prev]);
      
      // Add to project assets
      dispatch({
        type: 'ADD_ASSET',
        payload: {
          projectId: project.projectId,
          type: assetType,
          url: generatedAsset.url || generatedAsset.script,
          metadata: { prompt, generatedAt: generatedAsset.createdAt }
        }
      });

      // Use credits
      dispatch({
        type: 'USE_CREDITS',
        payload: { amount: 1 }
      });

      setPrompt('');
    } catch (error) {
      console.error('Failed to generate asset:', error);
      alert('Failed to generate asset. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex h-full">
      <div className="flex-1 p-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">AI Asset Generator</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {assetTypes.map((type) => {
              const Icon = type.icon;
              return (
                <button
                  key={type.id}
                  onClick={() => setAssetType(type.id)}
                  className={`p-4 rounded-lg border-2 transition-colors ${
                    assetType === type.id
                      ? 'border-accent bg-accent bg-opacity-10'
                      : 'border-border bg-surface hover:border-accent'
                  }`}
                >
                  <Icon className="w-8 h-8 mb-2 mx-auto" />
                  <h3 className="font-semibold mb-1">{type.label}</h3>
                  <p className="text-sm text-text-muted">{type.description}</p>
                </button>
              );
            })}
          </div>

          <div className="bg-surface rounded-lg p-6 mb-6">
            <h3 className="font-semibold mb-4">Generate {assetTypes.find(t => t.id === assetType)?.label}</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Describe what you want to create
                </label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder={`Describe the ${assetType} you want to generate...`}
                  className="w-full px-4 py-3 bg-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent h-24 resize-none"
                />
              </div>
              
              <button
                onClick={generateAsset}
                disabled={!prompt.trim() || isGenerating}
                className="flex items-center space-x-2 bg-accent hover:bg-blue-600 px-6 py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Wand2 className={`w-5 h-5 ${isGenerating ? 'animate-spin' : ''}`} />
                <span>{isGenerating ? 'Generating...' : 'Generate Asset'}</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Recently Generated</h3>
            
            {generatedAssets.length === 0 ? (
              <div className="text-center py-8 text-text-muted">
                <Wand2 className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No assets generated yet. Start creating!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {generatedAssets.map((asset) => (
                  <div key={asset.id} className="bg-surface rounded-lg overflow-hidden shadow-card">
                    {asset.type === 'image' && (
                      <img
                        src={asset.url}
                        alt="Generated"
                        className="w-full h-48 object-cover"
                      />
                    )}
                    
                    {asset.type === 'video' && (
                      <video
                        src={asset.url}
                        className="w-full h-48 object-cover"
                        controls
                      />
                    )}
                    
                    {asset.type === 'voiceover' && (
                      <div className="p-4 h-48 bg-border">
                        <div className="flex items-center space-x-2 mb-3">
                          <Mic className="w-5 h-5 text-accent" />
                          <span className="font-medium">Voiceover Script</span>
                        </div>
                        <p className="text-sm text-text-muted line-clamp-6">
                          {asset.script}
                        </p>
                      </div>
                    )}
                    
                    <div className="p-4">
                      <p className="text-sm text-text-muted mb-2 line-clamp-2">
                        {asset.prompt}
                      </p>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-text-muted">
                          {new Date(asset.createdAt).toLocaleDateString()}
                        </span>
                        <button className="p-1 text-text-muted hover:text-white">
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}