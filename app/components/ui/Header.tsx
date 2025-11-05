import React from 'react'
import Bar from '@/app/components/ui/icons/Bar'
import ChevronDown from '@/app/components/ui/icons/ChevronDown'
import Button2 from './Button2'
import Pen from './icons/Pen'
import Board from './icons/board'
import MessageMiddle from '@/app/components/ui/icons/MessageMiddle'
import Sparkle from '@/app/components/ui/icons/Sparkle'
import Layout2 from '@/app/components/ui/icons/Layout2'


const Header = () => {
  return (
    <header className="bg-white absolute top-0 left-0 right-0 h-[44px] flex items-center justify-between">
        <div className="inline-flex items-center gap-1 pl-[9px]">
            <Bar />
            <div className="flex-none pl-[4px] py-2 flex items-center">
                <div className="text-sm w-69px h-20px text-[#363447] flex-none font-[<--font-inter>] tracking-[0.1px] pl-[10px] pr-[2px]"> Godfather</div>
                <ChevronDown />
                <div className="flex items-center gap-[4px]">
                    <Button2 variant="custom" size="cstm">
                        <div className="flex items-center gap-[8px]">
                            <Pen />
                            Draft
                        </div>
                    </Button2>
                    <Button2 variant="customBlack" size="cstm">
                        <div className="flex items-center gap-[8px]">
                            <Board />
                            Board
                        </div>
                    </Button2>
                </div>
            </div>
        </div>
        <div className="flex">
            <div className="flex items-center justify-end gap-[16px]">
                <div className="flex items-center">
                    <MessageMiddle />
                </div>
                <div className="flex items-center">
                    <Layout2 />
                </div>
                <div className="flex items-center pr-[15px]">
                    <Sparkle />
                </div>
            </div>
        </div>
    </header>
  )
}

export default Header

