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
}

const DraftHeader: React.FC<DraftHeaderProps> = ({ onUndo, onRedo }) => {
  const [isPinned, setIsPinned] = useState(false)
  const { title } = useDocument()

  const handlePinClick = () => {
    setIsPinned(!isPinned)
  }

  return (
    <>
        <div className='flex items-center justify-between w-full'>
            <div className='flex items-center gap-[16px] pl-[10px] pr-[20px]'>
              <button onClick={onUndo} className='cursor-pointer hover:opacity-70'>
                <Undo />
              </button>
              <button onClick={onRedo} className='cursor-pointer hover:opacity-70'>
                <Redo />
              </button>
            </div>
            <div className='flex items-center flex-1 justify-center'>
              {title || 'Untitled Doc'}
            </div>
          <div className='flex items-center gap-[16px] pr-[10px]'>
            <button className='cursor-pointer hover:opacity-70'>
              <ThreeDotHorizontal />
            </button>
            <div onClick={handlePinClick} className='cursor-pointer hover:opacity-70'>
              {isPinned ? <PinYellow /> : <PinGray />}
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
