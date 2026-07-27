import { useEffect } from "react";

export const useKeyboardShortcut = (keys, callback, options = {}) => {
  const { preventDefault = true } = options;

  useEffect(() => {
    const handleKeyDown = (event) => {
      const isCtrlOrCmd = event.ctrlKey || event.metaKey;
      const pressedKey = event.key.toLowerCase();

      const matchesCtrl = keys.ctrl ? isCtrlOrCmd : true;
      const matchesShift = keys.shift ? event.shiftKey : true;
      const matchesKey = pressedKey === keys.key.toLowerCase();

      if (matchesCtrl && matchesShift && matchesKey) {
        if (preventDefault) event.preventDefault();
        callback(event);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [keys, callback, preventDefault]);
};