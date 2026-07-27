import React from "react";
import { memo } from "react";
const Button = ({ type, children, onClick = null }) => {
  return (
    <button 
    className={`${type === "primary" ? "bg-btn-bg-primary text-btn-text-primary" : "bg-btn-bg-secondary text-btn-text-secondary"}  py-8 px-12 rounded-4xl cursor-pointer`} 
      onClick={onClick}>
        {children}
    </button>
  );
};

export default memo(Button);
