'use client'

import React, { useState } from 'react'
import Sparkle from './icons/Sparkle'
import Search from './icons/Search'
import CheckSquare from './icons/CheckSquare'
import ServiceBell from './icons/ServiceBell'
import Download from './icons/Download'

const Document = () => {
    const [title, setTitle] = useState('Untitled Doc')
    const [description, setDescription] = useState('')

    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTitle(e.target.value)
    }

    const handleDescriptionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setDescription(e.target.value)
    }

    const handleAskAI = () => {
        alert('Ask AI');
    };

    const handleMakeResearch = () => {
        alert('Make research');
    };

    return (
        <div className='flex flex-col h-full'>
            <div className='w-[854px] h-[102px] px-[23px] mt-[30px]'>
                <input type="text" name='title' className='w-full font-inter focus:outline-none pl-[72px] mb-[30px] text-[#363447] h-[48px] font-bold text-[28px]' value={title} onChange={handleTitleChange} />
                <input type="text" name='description' className='w-full font-inter focus:outline-none pl-[72px] h-[24px] text-[#363447] font-normal text-[16px]' value={description} onChange={handleDescriptionChange} placeholder="Write, or '/' for commands" />
            </div>
            <div className='w-[854px] h-[274px] px-[23px] mt-[30px]'>
                <div className='px-[64px]'>
                    <div className='px-[8px]'>
                        <p className='w-[180px] h-[12px] font-inter font-medium text-[16px] leading-[20px] text-[#C8C8D0]'>AI Prompts & Shortcuts</p>
                        <div className='pt-[12px] gap-[4px]'>
                            <div className='flex items-center gap-[12px] h-[36px] w-[280px] cursor-pointer' onClick={handleAskAI}> <Sparkle /> <p className='w-full font-inter font-medium text-[14px] leading-[20px] text-[#363447]'>Ask AI</p></div>
                            <div className='flex items-center gap-[12px] h-[36px] w-[280px] cursor-pointer' onClick={handleMakeResearch}> <Search /> <p className='w-full font-inter font-medium text-[14px] leading-[20px] text-[#363447]'>Make Research</p></div>
                            <div className='flex items-center gap-[12px] h-[36px] w-[280px] cursor-pointer'> <CheckSquare /> <p className='w-full font-inter font-medium text-[14px] leading-[20px] text-[#363447]'>Create To-Do List</p></div>
                        </div>
                    </div>
                    <div className='px-[8px] pt-[24px]'>
                        <p className='w-[110px] h-[12px] font-inter font-medium text-[16px] leading-[20px] text-[#C8C8D0]'>Other Options</p>
                        <div className='pt-[12px] gap-[4px]'>
                            <div className='flex items-center gap-[12px] h-[36px] w-[280px] cursor-pointer'> <ServiceBell /> <p className='w-full font-inter font-medium text-[14px] leading-[20px] text-[#363447]'>Templates</p></div>
                            <div className='flex items-center gap-[12px] h-[36px] w-[280px] cursor-pointer'> <Download /> <p className='w-full font-inter font-medium text-[14px] leading-[20px] text-[#363447]'>Import</p></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Document
