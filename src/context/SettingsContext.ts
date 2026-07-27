import { createContext } from "react";
import type {Dispatch, SetStateAction } from "react"
export interface SettingsContextType {
    onSettings: () => void
    darkMode: boolean | null
    setDarkMode: Dispatch<SetStateAction<boolean | null>>
    focusTime: number
    shortBreakTime: number
    longBreakTime: number
    setFocusTime: Dispatch<SetStateAction<number>>
    setShortBreakTime: Dispatch<SetStateAction<number>>
    setLongBreakTime: Dispatch<SetStateAction<number>>
    pomodorosUntilLongBreak: number
    setPomodorosUntilLongBreak: Dispatch<SetStateAction<number>>
    isNotif: boolean
    setIsNotif: Dispatch<SetStateAction<boolean>>
    isAutoResume: boolean
    setIsAutoResume: Dispatch<SetStateAction<boolean>>
  }
export const SettingsContext = createContext<SettingsContextType | undefined>(undefined);