'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface DocumentContextType {
  title: string;
  setTitle: (title: string) => void;
}

const DocumentContext = createContext<DocumentContextType | undefined>(undefined);

export const DocumentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [title, setTitle] = useState('Untitled Doc');

  return (
    <DocumentContext.Provider value={{ title, setTitle }}>
      {children}
    </DocumentContext.Provider>
  );
};

export const useDocument = () => {
  const context = useContext(DocumentContext);
  if (context === undefined) {
    throw new Error('useDocument must be used within a DocumentProvider');
  }
  return context;
};

