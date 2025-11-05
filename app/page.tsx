'use client';

import { DocumentProvider } from './contexts/DocumentContext';
import DraftHeader from './components/ui/DraftHeader';
import Document from './components/ui/Document';
import { useRef } from 'react';

export default function Home() {
  const documentRef = useRef<{ undo: () => void; redo: () => void } | null>(null);

  const handleUndo = () => {
    documentRef.current?.undo();
  };

  const handleRedo = () => {
    documentRef.current?.redo();
  };

  return (
    <DocumentProvider>
      <div className="flex items-center justify-center">
        <main className="w-full mt-[45px] mx-[5px]">
          <div className='flex items-center justify-between h-[44px] border border-solid rounded-t-lg border-[#EAEAEC] bg-white'>
            <DraftHeader onUndo={handleUndo} onRedo={handleRedo} />
          </div>
          <div className='flex justify-center border border-solid h-[calc(100vh-45px-44px)] border-[#EAEAEC]'>
            <div className='max-w-[900px] w-full h-full'>
              <Document ref={documentRef} />
            </div>
          </div>
        </main>
      </div>
    </DocumentProvider>
  );
}
