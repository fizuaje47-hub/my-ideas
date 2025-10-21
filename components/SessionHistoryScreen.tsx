import React from 'react';
import { ArrowLeftIcon, ClockIcon, UserCircleIcon } from './icons';

// Mock data for session history
const mockSessions = [
  { id: '1', partnerId: '987654321', date: '2024-07-29', duration: '15 min' },
  { id: '2', partnerId: '123123123', date: '2024-07-28', duration: '45 min' },
  { id: '3', partnerId: '555444333', date: '2024-07-27', duration: '5 min' },
  { id: '4', partnerId: '888999000', date: '2024-07-25', duration: '1 hr 20 min' },
  { id: '5', partnerId: '111222333', date: '2024-07-24', duration: '22 min' },
];

interface SessionHistoryScreenProps {
  onBack: () => void;
}

const SessionHistoryScreen: React.FC<SessionHistoryScreenProps> = ({ onBack }) => {
  return (
    <div className="flex flex-col h-full p-4">
      <header className="flex items-center mb-6">
        <button onClick={onBack} className="text-gray-300 hover:text-white mr-4 p-2 rounded-full -ml-2">
          <ArrowLeftIcon />
        </button>
        <h1 className="text-xl font-bold">Session History</h1>
      </header>

      <main className="flex-1 overflow-y-auto pr-1 -mr-1">
        <div className="space-y-3">
          {mockSessions.length > 0 ? mockSessions.map(session => (
            <div key={session.id} className="bg-white/5 p-4 rounded-lg flex items-center border border-transparent hover:border-blue-500/30 hover:bg-white/10 transition-all duration-200 cursor-pointer">
              <div className="p-3 bg-gray-900/50 rounded-full mr-4 text-blue-400">
                <UserCircleIcon />
              </div>
              <div className="flex-grow">
                <p className="font-semibold font-mono tracking-wider">{session.partnerId}</p>
                <p className="text-sm text-gray-400">{session.date}</p>
              </div>
              <div className="text-right">
                <div className="flex items-center text-sm text-gray-400">
                  <ClockIcon className="w-4 h-4 mr-1.5" />
                  <span>{session.duration}</span>
                </div>
              </div>
            </div>
          )) : (
            <div className="text-center text-gray-500 pt-16">
                <p>No session history yet.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default SessionHistoryScreen;