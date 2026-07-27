import React from 'react'

const NumberStepper = ({ value, onChange = () => {}, min = 1, max = 60 }) => {
  const increment = () => onChange(Math.min(value + 1, max));
  const decrement = () => onChange(Math.max(value - 1, min));

  return (
    <div
      className="h-[40px] flex items-center
      rounded-[8px] border border-input-border bg-transparent"
    >
      <div className="flex items-center justify-center border-r border-input-border text-text-primary regular
      h-full w-[66px]">{value}</div>

      <div className="flex flex-col h-full">
        <button
          type="button"
          onClick={increment}
          disabled={value >= max}
          className="flex items-center justify-center w-[30px] h-1/2 text-text-primary
          border-l border-b border-input-border text-text-primary cursor-pointer disabled:opacity-30"
          aria-label="Increase"
        >
         <svg width="11" height="8" viewBox="0 0 11 8" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.19617 0L10.3923 7.5H1.4782e-05L5.19617 0Z" fill="currentColor" />
         </svg>
        </button>
        <button
          type="button"
          onClick={decrement}
          disabled={value <= min}
          className="flex items-center justify-center w-[30px] h-1/2 text-text-primary
          border-l border-input-border text-text-primary cursor-pointer disabled:opacity-30"
          aria-label="Decrease"
        >
            <svg width="11" height="8" viewBox="0 0 11 8" fill="none" xmlns="http://www.w3.org/2000/svg">
               <path d="M5.19617 7.5L1.59145e-05 -9.78799e-07L10.3923 -7.02746e-08L5.19617 7.5Z" fill="currentColor" />
            </svg>
        </button>
      </div>
    </div>
  );
};

export default React.memo(NumberStepper)