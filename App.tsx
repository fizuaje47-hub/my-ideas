import React, { useState, useCallback, useEffect } from 'react';
import HomeScreen from './components/HomeScreen';
import RemoteScreen from './components/RemoteScreen';
import SessionHistoryScreen from './components/SessionHistoryScreen';
import UserGuideScreen from './components/UserGuideScreen';
import { RefreshIcon } from './components/icons';

// Define the possible connection states
type ConnectionStatus = 'disconnected' | 'connecting' | 'connected';
// Define the possible views
type View = 'home' | 'history' | 'guide';


// A simple component for the connecting state UI
const ConnectingScreen: React.FC<{ partnerId: string; onCancel: () => void }> = ({ partnerId, onCancel }) => (
  <div className="flex flex-col items-center justify-center h-full bg-transparent p-4 text-center">
    <div className="relative w-20 h-20 mb-6">
        <div className="absolute inset-0 border-4 border-blue-500/30 rounded-full"></div>
        <div className="absolute inset-0 border-t-4 border-blue-500 rounded-full animate-spin"></div>
    </div>
    <h2 className="text-2xl font-bold mb-2">Connecting...</h2>
    <p className="text-gray-300 mb-8">
      Attempting to connect to partner{' '}
      <span className="font-mono text-white bg-white/10 px-2 py-1 rounded">{partnerId}</span>
    </p>
    <button
      onClick={onCancel}
      className="bg-red-600/80 text-white px-6 py-3 rounded-lg font-semibold transition-all hover:bg-red-600 hover:shadow-lg hover:shadow-red-500/30"
    >
      Cancel
    </button>
  </div>
);


const App: React.FC = () => {
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('disconnected');
  const [partnerId, setPartnerId] = useState<string>('');
  const [currentView, setCurrentView] = useState<View>('home');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [installPromptEvent, setInstallPromptEvent] = useState<any>(null);

  useEffect(() => {
    // This effect runs once on mount to check for URL params for deep linking from PWA shortcuts.
    const urlParams = new URLSearchParams(window.location.search);
    const viewParam = urlParams.get('view');
    if (viewParam === 'history' || viewParam === 'guide') {
      setCurrentView(viewParam as View);
      // Clean up the URL so it doesn't persist on refresh
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, []);

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage(null);
      }, 3000); // Hide toast after 3 seconds
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  useEffect(() => {
    const beforeInstallPromptHandler = (e: Event) => {
      e.preventDefault();
      setInstallPromptEvent(e);
    };

    const appInstalledHandler = () => {
      setInstallPromptEvent(null);
    };

    window.addEventListener('beforeinstallprompt', beforeInstallPromptHandler);
    window.addEventListener('appinstalled', appInstalledHandler);

    return () => {
      window.removeEventListener('beforeinstallprompt', beforeInstallPromptHandler);
      window.removeEventListener('appinstalled', appInstalledHandler);
    };
  }, []);

  const handleInstall = useCallback(() => {
    if (!installPromptEvent) {
      return;
    }
    installPromptEvent.prompt();
    installPromptEvent.userChoice.then((choiceResult: { outcome: 'accepted' | 'dismissed' }) => {
      if (choiceResult.outcome === 'accepted') {
        console.log('User accepted the install prompt');
      } else {
        console.log('User dismissed the install prompt');
      }
      setInstallPromptEvent(null);
    });
  }, [installPromptEvent]);

  const handleConnect = useCallback((id: string, password: string) => {
    // Note: password is not used in this simulation but is included for future implementation
    if (id.trim()) {
      setPartnerId(id);
      setConnectionStatus('connecting');

      // Simulate network delay for connection
      setTimeout(() => {
        setConnectionStatus('connected');
      }, 2500); // 2.5 second delay
    }
  }, []);

  const handleDisconnect = useCallback(() => {
    setConnectionStatus('disconnected');
    setPartnerId('');
    setToastMessage('Connection lost.');
  }, []);
  
  // Handler for the cancel button on the connecting screen
  const handleCancelConnection = useCallback(() => {
    setConnectionStatus('disconnected');
    setPartnerId('');
  }, []);

  const navigateToHistory = useCallback(() => setCurrentView('history'), []);
  const navigateToHome = useCallback(() => setCurrentView('home'), []);
  const navigateToGuide = useCallback(() => setCurrentView('guide'), []);

  const renderCurrentScreen = () => {
    // Connection status takes precedence
    switch (connectionStatus) {
      case 'connecting':
        return <ConnectingScreen partnerId={partnerId} onCancel={handleCancelConnection} />;
      case 'connected':
        return <RemoteScreen partnerId={partnerId} onDisconnect={handleDisconnect} />;
      case 'disconnected':
      default:
        // If not connecting/connected, render based on the current view
        switch(currentView) {
          case 'history':
            return <SessionHistoryScreen onBack={navigateToHome} />;
          case 'guide':
            return <UserGuideScreen onBack={navigateToHome} />;
          case 'home':
          default:
            return <HomeScreen
              onConnect={handleConnect}
              onNavigateToHistory={navigateToHistory}
              onNavigateToGuide={navigateToGuide}
              onInstall={handleInstall}
              showInstallButton={!!installPromptEvent}
            />;
        }
    }
  };

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-gray-900 via-[#10152D] to-gray-900 text-white font-sans flex flex-col overflow-hidden md:max-w-md md:mx-auto md:h-[calc(100vh-4rem)] md:max-h-[850px] md:my-8 md:rounded-3xl md:shadow-2xl md:shadow-blue-500/10 md:border md:border-blue-900/50">
      <div key={`${connectionStatus}-${currentView}`} className="flex-1 flex flex-col animate-fade-in">
        {renderCurrentScreen()}
      </div>
      {toastMessage && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-gradient-to-r from-red-600 to-rose-500 text-white px-6 py-2 rounded-full shadow-lg shadow-red-500/30 text-sm z-50">
            {toastMessage}
        </div>
      )}
    </div>
  );
};

export default App;
