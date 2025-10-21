import React from 'react';
import { UserCircleIcon, CheckIcon, XIcon } from './icons';

interface ConnectionRequestModalProps {
  partnerId: string;
  onAccept: () => void;
  onDecline: () => void;
}

const ConnectionRequestModal: React.FC<ConnectionRequestModalProps> = ({ partnerId, onAccept, onDecline }) => {
  return (
    <div className="absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center p-4 z-40">
      <div className="w-full max-w-sm bg-gray-800/50 backdrop-blur-lg border border-white/10 rounded-2xl shadow-xl flex flex-col items-center p-6 text-center animate-fade-in">
        <div className="p-4 bg-blue-500/20 rounded-full mb-4 text-blue-300 animate-pulse-glow">
            <UserCircleIcon />
        </div>
        <h2 className="text-xl font-bold mb-2">Connection Request</h2>
        <p className="text-gray-300 mb-6">
          The device with ID{' '}
          <span className="font-mono text-white bg-white/10 px-2 py-1 rounded">{partnerId}</span>{' '}
          wants to connect.
        </p>

        <div className="w-full flex space-x-4">
          <button
            onClick={onDecline}
            className="flex-1 bg-white/10 text-white px-6 py-3 rounded-lg font-semibold transition-colors hover:bg-white/20 flex items-center justify-center space-x-2"
          >
            <XIcon />
            <span>Decline</span>
          </button>
          <button
            onClick={onAccept}
            className="flex-1 bg-gradient-to-r from-green-500 to-teal-500 text-white px-6 py-3 rounded-lg font-semibold transform transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-green-500/40 flex items-center justify-center space-x-2"
          >
            <CheckIcon />
            <span>Accept</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConnectionRequestModal;