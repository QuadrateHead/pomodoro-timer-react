import { useState, useEffect } from "react";
import type { Dispatch, SetStateAction } from "react";
import { getStorageItem, setStorageItem } from "../utils/localStorage.js";

export function useLocalStorage<T>(key:string, defaultValue: T): [T, Dispatch<SetStateAction<T>>] {
   const [value, setValue] = useState<T>(getStorageItem(key, defaultValue));

   useEffect(() => {
      setStorageItem(key, value);
   }, [value, setValue]);

   return [value, setValue];
}
