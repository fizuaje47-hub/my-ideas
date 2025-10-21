
import React, { useState, useRef, useEffect } from 'react';
import { XIcon, SendIcon } from './icons';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'partner';
}

interface ChatWindowProps {
  onClose: () => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Hello! How can I help you?", sender: 'partner' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      const newUserMessage: Message = {
        id: Date.now(),
        text: inputValue,
        sender: 'user'
      };
      setMessages(prev => [...prev, newUserMessage]);
      setInputValue('');

      setTimeout(() => {
        const partnerReply: Message = {
          id: Date.now() + 1,
          text: "I've received your message. Let me check on that.",
          sender: 'partner'
        };
        setMessages(prev => [...prev, partnerReply]);
      }, 1000);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  }

  return (
    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-30">
      <div className="w-full max-w-sm h-3/4 bg-gray-800 rounded-2xl shadow-xl flex flex-col">
        <header className="flex items-center justify-between p-3 border-b border-gray-700">
          <h3 className="font-semibold text-lg">Chat</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <XIcon />
          </button>
        </header>

        <main className="flex-1 p-4 overflow-y-auto space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs px-4 py-2 rounded-2xl ${msg.sender === 'user' ? 'bg-blue-600 rounded-br-lg' : 'bg-gray-700 rounded-bl-lg'}`}>
                <p className="text-sm">{msg.text}</p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </main>

        <footer className="p-3 border-t border-gray-700">
          <div className="flex items-center bg-gray-700 rounded-full">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              className="flex-1 bg-transparent px-4 py-2 text-white placeholder-gray-400 focus:outline-none"
            />
            <button onClick={handleSendMessage} className="p-2 mr-1 text-blue-400 hover:text-blue-300 disabled:opacity-50" disabled={!inputValue.trim()}>
              <SendIcon />
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default ChatWindow;
