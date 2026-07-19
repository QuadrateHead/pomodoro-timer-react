import React from 'react'
import Icons from '../elements/Icons'
import { memo } from 'react'
const Chip = ({timerState}) => {
  return (
    <div className='flex items-center gap-2 px-4 py-2 
    bg-chip-secondary border-chip-primary border-2 border-solid rounded-full'>
      <Icons className="w-8 h-8 flex items-center justify-center text-chip-primary" icon={timerState === "focus" ? "brain" : "coffee"}></Icons>
      <p className='text-chip-primary medium leading-none capitalize'>{timerState.replace('-', ' ')}</p>
    </div>
  )
}

export default memo(Chip)