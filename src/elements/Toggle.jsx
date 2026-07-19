import React from 'react'

const Toggle = ({ checked, onChange = () => {}, className = "" }) => {
  return (
    <label className={`relative inline-flex items-center cursor-pointer ${className}`}>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only peer"
      />
      <div
        className="w-[34px] h-[20px] rounded-full transition-colors duration-200
        bg-checkbox-bg peer-checked:bg-btn-bg-primary"
      />
      <div
        className="absolute left-[2px] w-4 h-4 rounded-full bg-checkbox-circle shadow-sm
        transition-transform duration-200 ease-in-out
        peer-checked:translate-x-[14px]"
      />
    </label>
  );
};

export default React.memo(Toggle)