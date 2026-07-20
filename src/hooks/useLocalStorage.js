import { useState, useEffect } from "react";
import { getStorageItem, setStorageItem } from "../utils/localStorage.js";

export const useLocalStorage = (key, defaultValue) => {
   const [value, setValue] = useState(getStorageItem(key, defaultValue));

   useEffect(() => {
      setStorageItem(key, value);
   }, [value, setValue]);

   return [value, setValue];
}
