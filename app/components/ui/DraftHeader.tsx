'use client';

import { useState } from 'react'
import ArrowMinimize from './icons/ArrowMinimize'
import ThreeDotHorizontal from './icons/ThreeDotHorizontal'
import PinYellow from './icons/PinYellow'
import PinGray from './icons/PinGray'
import Undo from './icons/Undo'
import Redo from './icons/Redo'

const DraftHeader = () => {
  const [isPinned, setIsPinned] = useState(false);

  const handlePinClick = () => {
    setIsPinned(!isPinned);
  }

  return (
    <>
        <div className='flex items-center justify-between'>
            <div className='flex items-center gap-[16px] pl-[10px] pr-[20px]'>
              <Undo />
              <Redo />
            </div>
            <div className='flex items-center'>
              Untitled Doc
            </div>
          </div>
          <div className='flex items-center gap-[16px] pr-[10px]'>
            <ThreeDotHorizontal />
            <div onClick={handlePinClick}>
              {isPinned ? <PinYellow /> : <PinGray />}
            </div>
            <ArrowMinimize />
          </div>
    </>
  )
}

export default DraftHeader