import React, { useState } from 'react';
import { 
  PhoneOffIcon, 
  MessageSquareIcon, 
  MoreVerticalIcon, 
  LockIcon, 
  PowerIcon as PowerActionIcon,
  ChevronUpIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MicIcon,
  VideoIcon,
  FileIcon,
  ClipboardIcon
} from './icons';
import ChatWindow from './ChatWindow';
import FileTransferWindow from './FileTransferWindow';

interface RemoteScreenProps {
  partnerId: string;
  onDisconnect: () => void;
}

// Fix: Added props to pass partnerId and display it.
interface RemoteScreenPlaceholderProps {
  partnerId: string;
}

const RemoteScreenPlaceholder: React.FC<RemoteScreenPlaceholderProps> = ({ partnerId }) => (
    <div className="w-full h-full object-cover bg-[#0A0C1F] flex items-center justify-center">
         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <radialGradient id="grad1" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                    <stop offset="0%" style={{stopColor: 'rgba(59, 130, 246, 0.1)', stopOpacity: 1}} />
                    <stop offset="100%" style={{stopColor: 'rgba(59, 130, 246, 0)', stopOpacity: 1}} />
                </radialGradient>
                <pattern id="pattern-grid" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="1" cy="1" r="1" fill="#1E293B" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#pattern-grid)" />
            <rect width="100%" height="100%" fill="url(#grad1)" />
        </svg>
        <div className="absolute text-center text-gray-600">
            <p className="font-mono text-lg">REMOTE DISPLAY</p>
            {/* Fix: Replaced undefined `name` variable with `partnerId` prop. */}
            <p className="text-sm">Mirroring screen from {partnerId}</p>
        </div>
    </div>
);


const RemoteScreen: React.FC<RemoteScreenProps> = ({ partnerId, onDisconnect }) => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [showActions, setShowActions] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isFileTransferOpen, setIsFileTransferOpen] = useState(false);

  const toggleChat = () => setIsChatOpen(!isChatOpen);
  const toggleActions = () => setShowActions(!showActions);

  const handleAction = (action: string) => {
    alert(`Simulating action: ${action}`);
    setShowActions(false);
  };
  
  const handleStartRecording = () => {
    setIsRecording(!isRecording);
    setShowActions(false);
  }

  return (
    <div className="relative flex-1 flex flex-col bg-black">
      <header className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/70 to-transparent p-3 flex justify-center items-center z-10 text-center">
        {isRecording && (
          <div className="absolute left-4 flex items-center">
            <span 
              className="text-sm text-red-400 font-bold animate-pulse" 
              style={{ textShadow: '0 0 8px #f56565' }}
            >
              ● REC
            </span>
          </div>
        )}
        <p className="text-sm font-semibold">Connected to {partnerId}</p>
      </header>

      <main className="flex-1 w-full h-full overflow-hidden">
        {/* Fix: Passed `partnerId` to the placeholder component. */}
        <RemoteScreenPlaceholder partnerId={partnerId} />
      </main>

      {/* Remote Controls Placeholder */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 p-4 bg-black/30 rounded-2xl backdrop-blur-sm pointer-events-none opacity-75 z-10">
        <div className="grid grid-cols-3 gap-2 w-24 h-24">
            <div className="col-start-2 flex items-center justify-center bg-white/10 rounded-md">
                <ChevronUpIcon />
            </div>
            <div className="flex items-center justify-center bg-white/10 rounded-md">
                <ChevronLeftIcon />
            </div>
            <div className="flex items-center justify-center bg-black/20 rounded-full">
                <div className="w-3 h-3 bg-white/20 rounded-full"></div>
            </div>
            <div className="flex items-center justify-center bg-white/10 rounded-md">
                <ChevronRightIcon />
            </div>
            <div className="col-start-2 flex items-center justify-center bg-white/10 rounded-md">
                <ChevronDownIcon />
            </div>
        </div>
        <p className="text-center text-xs text-gray-400 mt-2">Controls Placeholder</p>
      </div>

      {isChatOpen && <ChatWindow onClose={toggleChat} />}
      {isFileTransferOpen && <FileTransferWindow onClose={() => setIsFileTransferOpen(false)} />}


      <footer className="absolute bottom-0 left-0 right-0 bg-black/20 backdrop-blur-lg p-3 z-20 border-t border-white/10">
        <div className="flex justify-around items-center">
          <button onClick={onDisconnect} className="flex flex-col items-center text-red-400 hover:text-red-300 w-20 text-center p-2 rounded-lg transition-colors hover:bg-red-500/10">
            <PhoneOffIcon />
            <span className="text-xs mt-1">Disconnect</span>
          </button>
          <button onClick={() => alert('Simulating voice call...')} className="flex flex-col items-center text-blue-400 hover:text-blue-300 w-20 text-center p-2 rounded-lg transition-colors hover:bg-blue-500/10">
            <MicIcon />
            <span className="text-xs mt-1">Voice Call</span>
          </button>
          <button onClick={toggleChat} className="flex flex-col items-center text-blue-400 hover:text-blue-300 w-20 text-center p-2 rounded-lg transition-colors hover:bg-blue-500/10">
            <MessageSquareIcon />
            <span className="text-xs mt-1">Chat</span>
          </button>
          <div className="relative">
            <button onClick={toggleActions} className="flex flex-col items-center text-gray-300 hover:text-white w-20 text-center p-2 rounded-lg transition-colors hover:bg-white/10">
              <MoreVerticalIcon />
              <span className="text-xs mt-1">Actions</span>
            </button>
            {showActions && (
              <div className="absolute bottom-full mb-2 w-56 bg-gray-800/80 backdrop-blur-md rounded-lg shadow-lg py-2 right-[-50px] border border-white/10">
                 <button onClick={handleStartRecording} className="w-full text-left px-4 py-2 text-sm text-gray-200 hover:bg-blue-500/10 flex items-center space-x-3">
                  <VideoIcon />
                  <span>{isRecording ? 'Stop Recording' : 'Start Recording'}</span>
                </button>
                <button onClick={() => { setIsFileTransferOpen(true); setShowActions(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-200 hover:bg-blue-500/10 flex items-center space-x-3">
                  <FileIcon />
                  <span>File Transfer</span>
                </button>
                 <button onClick={() => handleAction('Sync Clipboard')} className="w-full text-left px-4 py-2 text-sm text-gray-200 hover:bg-blue-500/10 flex items-center space-x-3">
                  <ClipboardIcon />
                  <span>Sync Clipboard</span>
                </button>
                <div className="border-t border-white/10 my-1"></div>
                <button onClick={() => handleAction('Lock Screen')} className="w-full text-left px-4 py-2 text-sm text-gray-200 hover:bg-blue-500/10 flex items-center space-x-3">
                  <LockIcon />
                  <span>Lock Screen</span>
                </button>
                 <button onClick={() => handleAction('Restart Device')} className="w-full text-left px-4 py-2 text-sm text-gray-200 hover:bg-blue-500/10 flex items-center space-x-3">
                  <PowerActionIcon />
                  <span>Restart Device</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RemoteScreen;