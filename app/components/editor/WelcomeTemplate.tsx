'use client';

import React from 'react';
import { Button } from '../ui/Button';

interface WelcomeTemplateProps {
  onAskAI: () => void;
  onMakeResearch: () => void;
  onCreateTodo: () => void;
  onTemplateSelect: () => void;
  onImport: () => void;
}

export const WelcomeTemplate: React.FC<WelcomeTemplateProps> = ({
  onAskAI,
  onMakeResearch,
  onCreateTodo,
  onTemplateSelect,
  onImport,
}) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-6 py-12">
      <h1 className="text-4xl font-bold text-gray-900">Start Writing</h1>
      <div className="flex flex-wrap gap-3 justify-center max-w-2xl">
        <Button onClick={onAskAI} variant="outline">
          Ask AI
        </Button>
        <Button onClick={onMakeResearch} variant="outline">
          Make Research
        </Button>
        <Button onClick={onCreateTodo} variant="outline">
          Create To-Do List
        </Button>
        <Button onClick={onTemplateSelect} variant="outline">
          Templates
        </Button>
        <Button onClick={onImport} variant="outline">
          Import
        </Button>
      </div>
    </div>
  );
};
