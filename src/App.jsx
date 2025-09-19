import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { ProjectEditor } from './components/ProjectEditor';
import { AssetLibrary } from './components/AssetLibrary';
import { AppProvider } from './contexts/AppContext';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedProject, setSelectedProject] = useState(null);

  const renderMainContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onProjectSelect={(project) => {
          setSelectedProject(project);
          setCurrentView('editor');
        }} />;
      case 'editor':
        return <ProjectEditor project={selectedProject} />;
      case 'assets':
        return <AssetLibrary />;
      default:
        return <Dashboard onProjectSelect={(project) => {
          setSelectedProject(project);
          setCurrentView('editor');
        }} />;
    }
  };

  return (
    <AppProvider>
      <div className="flex h-screen bg-bg text-white">
        <Sidebar currentView={currentView} onViewChange={setCurrentView} />
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="flex-1 overflow-hidden">
            {renderMainContent()}
          </main>
        </div>
      </div>
    </AppProvider>
  );
}

export default App;