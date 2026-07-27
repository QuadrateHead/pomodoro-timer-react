import React from 'react'
interface ToggleProps {
  checked: boolean
  onChange?: () => void
  className?: string
}
const Toggle = ({ checked, onChange = () => {}, className = "" }:ToggleProps) => {
  return (
    <label className={`relative inline-flex items-center cursor-pointer ${className}`}>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only peer"
      />
      <div
        className="w-8.5 h-5 rounded-full transition-colors duration-200
        bg-checkbox-bg peer-checked:bg-btn-bg-primary"
      />
      <div
        className="absolute left-0.5 w-4 h-4 rounded-full bg-checkbox-circle shadow-sm
        transition-transform duration-200 ease-in-out
        peer-checked:translate-x-3.5"
      />
    </label>
  );
};

export default React.memo(Toggle)