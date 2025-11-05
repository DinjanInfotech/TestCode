'use client';

import { DocumentProvider } from './contexts/DocumentContext';
import DraftHeader from './components/ui/DraftHeader';
import Document from './components/ui/Document';
import { useRef, useState } from 'react';

export default function Home() {
  const documentRef = useRef<{ undo: () => void; redo: () => void; canUndo: () => boolean; canRedo: () => boolean } | null>(null);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  const handleUndo = () => {
    documentRef.current?.undo();
    // Update state after undo
    setTimeout(() => {
      setCanUndo(documentRef.current?.canUndo() ?? false);
      setCanRedo(documentRef.current?.canRedo() ?? false);
    }, 10);
  };

  const handleRedo = () => {
    documentRef.current?.redo();
    // Update state after redo
    setTimeout(() => {
      setCanUndo(documentRef.current?.canUndo() ?? false);
      setCanRedo(documentRef.current?.canRedo() ?? false);
    }, 10);
  };

  const handleUndoRedoStateChange = (canUndoState: boolean, canRedoState: boolean) => {
    setCanUndo(canUndoState);
    setCanRedo(canRedoState);
  };

  return (
    <DocumentProvider>
      <div className="flex items-center justify-center">
        <main className="w-full mt-[45px] mx-[5px]">
          <div className='flex items-center justify-between h-[44px] border border-solid rounded-t-lg border-[#EAEAEC] bg-white'>
            <DraftHeader onUndo={handleUndo} onRedo={handleRedo} canUndo={canUndo} canRedo={canRedo} />
          </div>
          <div className='flex justify-center border border-solid h-[calc(100vh-45px-44px)] border-[#EAEAEC]'>
            <div className='max-w-[900px] w-full h-full'>
              <Document ref={documentRef} onUndoRedoStateChange={handleUndoRedoStateChange} />
            </div>
          </div>
        </main>
      </div>
    </DocumentProvider>
  );
}
