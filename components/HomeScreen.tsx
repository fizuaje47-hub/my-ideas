import React, { useState, useEffect } from 'react';
import { generateRandomId, generateRandomPassword } from '../utils';
import { PowerIcon, UserCircleIcon, KeyIcon, RefreshIcon, ArrowRightIcon, HistoryIcon, QrCodeIcon, MoreVerticalIcon, HelpCircleIcon, DownloadIcon } from './icons';
import ConnectionRequestModal from './ConnectionRequestModal';

interface HomeScreenProps {
  onConnect: (id: string, password: string) => void;
  onNavigateToHistory: () => void;
  onNavigateToGuide: () => void;
  onInstall: () => void;
  showInstallButton: boolean;
}

const CredentialCard: React.FC<{
  label: string;
  value: string;
  icon: React.ReactNode;
  onRefresh?: () => void;
  onValueClick?: () => void;
  isCopied?: boolean;
}> = ({ label, value, icon, onRefresh, onValueClick, isCopied }) => (
  <div className={`bg-white/5 backdrop-blur-sm p-3 rounded-xl flex items-center transition-all duration-300 border border-white/10 hover:border-blue-500/50 hover:-translate-y-1 ${isCopied ? 'ring-2 ring-green-500' : ''}`}>
    <div className="mr-4 text-blue-400">{icon}</div>
    <div className="flex-grow">
      <p className="text-xs text-gray-400">{label}</p>
      <button onClick={onValueClick} className="text-left w-full group" aria-label={`Copy ${label}`}>
        {isCopied ? (
          <p className="text-lg font-mono tracking-wider text-green-400">Copied!</p>
        ) : (
          <p className="text-lg font-mono tracking-wider text-blue-300 group-hover:text-blue-200 transition-colors">{value}</p>
        )}
      </button>
    </div>
    {onRefresh && (
      <button onClick={onRefresh} className="text-gray-400 hover:text-white transition-colors p-2 -mr-2">
        <RefreshIcon />
      </button>
    )}
  </div>
);

const HomeScreen: React.FC<HomeScreenProps> = ({ onConnect, onNavigateToHistory, onNavigateToGuide, onInstall, showInstallButton }) => {
  const [yourId, setYourId] = useState('');
  const [yourPassword, setYourPassword] = useState('');
  const [partnerId, setPartnerId] = useState('');
  const [partnerPassword, setPartnerPassword] = useState('');
  const [copiedField, setCopiedField] = useState<'id' | 'password' | null>(null);
  const [showUnattendedMenu, setShowUnattendedMenu] = useState(false);
  const [showConnectionRequest, setShowConnectionRequest] = useState(false);

  useEffect(() => {
    setYourId(generateRandomId());
    setYourPassword(generateRandomPassword());
  }, []);

  const handleRefreshPassword = () => {
    setYourPassword(generateRandomPassword());
  };
  
  const handleCopyToClipboard = (text: string, field: 'id' | 'password') => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedField(field);
      setTimeout(() => {
        setCopiedField(null);
      }, 2000); // Reset after 2 seconds
    }).catch(err => {
      console.error('Failed to copy text: ', err);
    });
  };

  const handleConnectClick = () => {
      if (partnerId.trim() && partnerPassword.trim()) {
        setShowConnectionRequest(true);
      }
  }

  const handleAcceptConnection = () => {
    setShowConnectionRequest(false);
    onConnect(partnerId, partnerPassword);
  };

  const handleDeclineConnection = () => {
    setShowConnectionRequest(false);
  };

  return (
    <div className="flex flex-col h-full p-4">
      <header className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-3">
            <PowerIcon className="text-blue-500"/>
            <h1 className="text-xl font-bold">AndroViewer</h1>
        </div>
        <div className="flex items-center space-x-2">
            <p className="text-sm text-green-400 flex items-center font-semibold">
                <span className="relative flex h-3 w-3 mr-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                Online
            </p>
            {showInstallButton && (
              <button onClick={onInstall} className="text-gray-400 hover:text-white transition-colors p-1" aria-label="Install App" title="Install App">
                <DownloadIcon />
              </button>
            )}
            <button onClick={onNavigateToGuide} className="text-gray-400 hover:text-white transition-colors p-1">
                <HelpCircleIcon />
            </button>
            <button onClick={onNavigateToHistory} className="text-gray-400 hover:text-white transition-colors p-1">
                <HistoryIcon />
            </button>
        </div>
      </header>
      
      <main className="flex-grow flex flex-col justify-center space-y-8">
        <div className="space-y-4">
            <div className="flex justify-between items-center px-1">
                 <h2 className="text-lg font-semibold text-gray-200">Allow Remote Control</h2>
                 <div className="relative">
                    <button onClick={() => setShowUnattendedMenu(!showUnattendedMenu)} className="text-gray-400 hover:text-white">
                        <MoreVerticalIcon />
                    </button>
                    {showUnattendedMenu && (
                        <div className="absolute top-full mt-2 right-0 w-56 bg-gray-800 rounded-lg shadow-lg py-2 z-10 border border-white/10">
                        <button onClick={() => { alert('Feature: Enable Unattended Access'); setShowUnattendedMenu(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-200 hover:bg-blue-500/10">
                            Enable Unattended Access
                        </button>
                        </div>
                    )}
                 </div>
            </div>
          <CredentialCard 
            label="Your ID" 
            value={yourId} 
            icon={<UserCircleIcon />}
            onValueClick={() => handleCopyToClipboard(yourId, 'id')}
            isCopied={copiedField === 'id'}
          />
          <CredentialCard 
            label="Your Password" 
            value={yourPassword} 
            icon={<KeyIcon />} 
            onRefresh={handleRefreshPassword}
            onValueClick={() => handleCopyToClipboard(yourPassword, 'password')}
            isCopied={copiedField === 'password'}
          />
        </div>

        <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-200 px-1">Control Remote Device</h2>
            <div className="space-y-3">
                <div className="relative flex items-center">
                    <div className="absolute left-3.5 text-blue-400/60 pointer-events-none">
                        <UserCircleIcon />
                    </div>
                    <input
                        type="text"
                        value={partnerId}
                        onChange={(e) => setPartnerId(e.target.value)}
                        placeholder="Enter Partner ID"
                        className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-500 rounded-lg p-3 pl-12 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono transition-shadow duration-300 focus:shadow-lg focus:shadow-blue-500/40"
                    />
                </div>
                <div className="relative flex items-center">
                    <div className="absolute left-3.5 text-blue-400/60 pointer-events-none">
                        <KeyIcon />
                    </div>
                    <input
                        type="password"
                        value={partnerPassword}
                        onChange={(e) => setPartnerPassword(e.target.value)}
                        placeholder="Enter Password"
                        className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-500 rounded-lg p-3 pl-12 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono transition-shadow duration-300 focus:shadow-lg focus:shadow-blue-500/40"
                    />
                </div>
            </div>
             <button 
                onClick={handleConnectClick}
                disabled={!partnerId.trim() || !partnerPassword.trim()}
                className="w-full mt-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-5 py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 transform transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
                <span>Connect</span>
                <ArrowRightIcon/>
            </button>
        </div>
      </main>

      <footer className="text-center text-xs text-gray-600 pb-2">
        <p>AndroViewer MVP</p>
      </footer>

      {showConnectionRequest && (
        <ConnectionRequestModal
          partnerId={partnerId}
          onAccept={handleAcceptConnection}
          onDecline={handleDeclineConnection}
        />
      )}
    </div>
  );
};

export default HomeScreen;