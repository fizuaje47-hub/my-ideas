import React from 'react';
import { ArrowLeftIcon } from './icons';

interface UserGuideScreenProps {
  onBack: () => void;
}

const GuideSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="mb-6">
    <h2 className="text-xl font-bold text-blue-300 mb-3 border-b-2 border-blue-500/30 pb-2">{title}</h2>
    <div className="space-y-3 text-gray-300 leading-relaxed">
      {children}
    </div>
  </div>
);

const UserGuideScreen: React.FC<UserGuideScreenProps> = ({ onBack }) => {
  return (
    <div className="flex flex-col h-full p-4">
      <header className="flex items-center mb-6">
        <button onClick={onBack} className="text-gray-300 hover:text-white mr-4 p-2 rounded-full -ml-2">
          <ArrowLeftIcon />
        </button>
        <h1 className="text-xl font-bold">User Guide</h1>
      </header>

      <main className="flex-1 overflow-y-auto pr-2 -mr-2 space-y-4">
        <GuideSection title="Welcome to AndroViewer!">
          <p>This guide will walk you through the basic features of the app, from sharing your credentials to controlling a remote device.</p>
        </GuideSection>

        <GuideSection title="Allowing Remote Control">
          <p>To let someone connect to your device, you need to share your credentials with them:</p>
          <ul className="list-disc list-inside space-y-2 pl-2">
            <li><strong>Your ID:</strong> This is your unique identifier. Your partner will enter this to connect to you.</li>
            <li><strong>Your Password:</strong> A temporary password for this session. You can generate a new one at any time by tapping the refresh icon.</li>
          </ul>
          <p>Simply tap on the ID or Password to copy it to your clipboard.</p>
        </GuideSection>

        <GuideSection title="Controlling a Remote Device">
          <p>To connect to another device:</p>
          <ol className="list-decimal list-inside space-y-2 pl-2">
            <li>Enter your partner's ID into the "Enter Partner ID" field.</li>
            <li>Tap the connect button (the arrow icon).</li>
            <li>Your partner will receive a connection request. Once they accept, the session will begin.</li>
          </ol>
        </GuideSection>

        <GuideSection title="During a Remote Session">
          <p>Once connected, you can see the remote device's screen. A control bar at the bottom gives you access to several actions:</p>
          <ul className="list-disc list-inside space-y-2 pl-2">
            <li><strong>Disconnect:</strong> End the remote session.</li>
            <li><strong>Voice Call:</strong> Start a voice conversation with your partner.</li>
            <li><strong>Chat:</strong> Open a text chat window.</li>
            <li><strong>Actions:</strong> Access more tools like File Transfer, Screen Recording, and more.</li>
          </ul>
        {/* FIX: Corrected typo in closing tag from 'guidesection' to 'GuideSection' */}
        </GuideSection>

        <GuideSection title="Session History">
          <p>You can view a list of your past remote sessions by tapping the history icon on the top-right of the main screen. This helps you keep track of your connections.</p>
        </GuideSection>
      </main>
    </div>
  );
};

export default UserGuideScreen;
