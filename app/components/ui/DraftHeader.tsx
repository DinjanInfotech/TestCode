'use client';

import { useState } from 'react'
import { useDocument } from '@/app/contexts/DocumentContext'
import ArrowMinimize from './icons/ArrowMinimize'
import ThreeDotHorizontal from './icons/ThreeDotHorizontal'
import PinYellow from './icons/PinYellow'
import PinGray from './icons/PinGray'
import Undo from './icons/Undo'
import Redo from './icons/Redo'

interface DraftHeaderProps {
  onUndo?: () => void
  onRedo?: () => void
  canUndo?: boolean
  canRedo?: boolean
}

const DraftHeader: React.FC<DraftHeaderProps> = ({ onUndo, onRedo, canUndo = false, canRedo = false }) => {
  const [isPinned, setIsPinned] = useState(false)
  const { title } = useDocument()

  const handlePinClick = () => {
    setIsPinned(!isPinned)
  }

  return (
    <>
        <div className='flex items-center justify-between w-full'>
          <div className='flex items-center gap-[16px] pl-[10px] pr-[20px]'>
            <button 
              onClick={onUndo} 
              disabled={!canUndo}
              className={`cursor-pointer hover:opacity-70 ${!canUndo ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <Undo color={canUndo ? '#292556' : '#E5E5E5'} />
            </button>
            <button 
              onClick={onRedo} 
              disabled={!canRedo}
              className={`cursor-pointer hover:opacity-70 ${!canRedo ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <Redo color={canRedo ? '#292556' : '#E5E5E5'} />
            </button>
          </div>
          <div className='flex items-center flex-1'>
            {title || 'Untitled Doc'}
          </div>
          <div className='flex items-center gap-[11px] pr-[10px]'>
            <button className='cursor-pointer hover:opacity-70'>
              <ThreeDotHorizontal />
            </button>
            <div 
              onClick={handlePinClick} 
              className='cursor-pointer hover:opacity-70 w-[34px] h-[34px] flex items-center justify-center'
            >
              {isPinned ? <PinYellow size={34} /> : <PinGray size={24} />}
            </div>
            <button className='cursor-pointer hover:opacity-70'>
              <ArrowMinimize />
            </button>
          </div>
        </div>
    </>
  )
}

export default DraftHeader
