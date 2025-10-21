import React, { useState } from 'react';
import { XIcon, FileIcon, DownloadIcon } from './icons';

interface FileTransfer {
  id: number;
  name: string;
  size: string;
  status: 'sending' | 'receiving' | 'complete';
  progress: number;
}

interface FileTransferWindowProps {
  onClose: () => void;
}

const FileTransferWindow: React.FC<FileTransferWindowProps> = ({ onClose }) => {
  const [files, setFiles] = useState<FileTransfer[]>([
    { id: 1, name: 'screenshot-1.png', size: '1.2 MB', status: 'complete', progress: 100 },
    { id: 2, name: 'document.pdf', size: '5.6 MB', status: 'receiving', progress: 65 },
  ]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const newFile: FileTransfer = {
        id: Date.now(),
        name: file.name,
        size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
        status: 'sending',
        progress: 0,
      };
      setFiles(prev => [...prev, newFile]);
      
      // Simulate upload progress
      const interval = setInterval(() => {
        setFiles(currentFiles => currentFiles.map(f => {
          if (f.id === newFile.id && f.progress < 100) {
            const newProgress = f.progress + 10;
            if (newProgress >= 100) {
              clearInterval(interval);
              return { ...f, progress: 100, status: 'complete' };
            }
            return { ...f, progress: newProgress };
          }
          return f;
        }));
      }, 300);
    }
  };

  return (
    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-30">
      <div className="w-full max-w-sm h-3/4 bg-gray-800 rounded-2xl shadow-xl flex flex-col">
        <header className="flex items-center justify-between p-3 border-b border-gray-700">
          <h3 className="font-semibold text-lg">File Transfer</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <XIcon />
          </button>
        </header>

        <main className="flex-1 p-4 overflow-y-auto space-y-3">
          {files.map(file => (
            <div key={file.id} className="bg-gray-700 rounded-lg p-3">
              <div className="flex items-center">
                <FileIcon className="w-8 h-8 text-blue-400 mr-3 flex-shrink-0" />
                <div className="flex-grow min-w-0">
                  <p className="text-sm font-semibold truncate">{file.name}</p>
                  <p className="text-xs text-gray-400">{file.size} - {file.status === 'complete' ? 'Complete' : `Uploading...`}</p>
                </div>
                {file.status === 'complete' && (
                  <button className="text-gray-300 hover:text-white ml-2">
                    <DownloadIcon />
                  </button>
                )}
              </div>
              {file.status !== 'complete' && (
                <div className="w-full bg-gray-600 rounded-full h-1.5 mt-2">
                  <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${file.progress}%` }}></div>
                </div>
              )}
            </div>
          ))}
        </main>

        <footer className="p-3 border-t border-gray-700">
          <label htmlFor="file-upload" className="w-full text-center block bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold cursor-pointer hover:bg-blue-700 transition-colors">
            Send a File
          </label>
          <input id="file-upload" type="file" className="hidden" onChange={handleFileSelect} />
        </footer>
      </div>
    </div>
  );
};

export default FileTransferWindow;