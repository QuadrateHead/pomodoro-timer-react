import React, { useContext} from 'react'
import { SettingsContext } from '../../context/SettingsContext.ts';
import Icons from '../../elements/Icons'
import Toggle from '../../elements/Toggle';
import NumberStepper from '../../elements/NumberStepper';
import styles from "./Preferences.module.scss"

const Preferences = () => {
   const context = useContext(SettingsContext)
   if (!context) throw new Error("Preferences must be used within SettingsContext.Provider");
   const {
      onSettings,
      darkMode,
      setDarkMode,
      focusTime,
      shortBreakTime,
      longBreakTime,
      setFocusTime,
      setShortBreakTime,
      setLongBreakTime,
      pomodorosUntilLongBreak,
      setPomodorosUntilLongBreak,
      isNotif,
      setIsNotif,
      isAutoResume,
      setIsAutoResume
   } = context;
  return (
   <>
      <div onClick={onSettings} className={styles.backdrop}></div>
      <div className={`bg-bg-primary pb-4 ${styles.settings}`}>
         <div className={`p-6 text-text-primary ${styles.header}`}>
            <h1 className={`h1 ${styles.heading}`}>Settings</h1>
            <button onClick={onSettings} className='flex items-center justify-center w-8.5 h-8.5'>
               <Icons className={`w-4.5 h-4.5`} icon="cross"></Icons>
            </button>
         </div>
         <div className={`px-6 ${styles.item}`}>
            <p className={`regular text-text-primary ${styles.name}`}>Dark mode</p>
            <Toggle
             checked={darkMode ?? false} onChange={() => setDarkMode(!darkMode)} />
         </div>
         <div className={`px-6 ${styles.item}`}>
            <p className={`regular text-text-primary ${styles.name}`}>Focus length</p>
            <NumberStepper value={focusTime} onChange={() => setFocusTime}/>
         </div>
         <div className={`px-6 ${styles.item}`}>
            <p className={`regular text-text-primary ${styles.name}`}>Pomodoros until long break</p>
            <NumberStepper value={pomodorosUntilLongBreak} onChange={() => setPomodorosUntilLongBreak}/>
         </div>
         <div className={`px-6 ${styles.item}`}>
            <p className={`regular text-text-primary ${styles.name}`}>Short break length</p>
            <NumberStepper value={shortBreakTime} onChange={() => setShortBreakTime}/>
         </div>
         <div className={`px-6 ${styles.item}`}>
            <p className={`regular text-text-primary ${styles.name}`}>Long break length</p>
            <NumberStepper value={longBreakTime} onChange={() => setLongBreakTime}/>
         </div>

         <div className={`px-6 ${styles.item}`}>
            <p className={`regular text-text-primary ${styles.name}`}>Auto resume timer</p>
            <Toggle checked={isAutoResume} onChange={() => setIsAutoResume(!isAutoResume)}/>
         </div>
         <div className={`px-6 ${styles.item}`}>
            <p className={`regular text-text-primary ${styles.name}`}>Sound</p>
            <Toggle checked={false} />
         </div>
         <div className={`px-6 ${styles.item}`}>
            <p className={`regular text-text-primary ${styles.name}`}>Notifications</p>
            <Toggle checked={isNotif} onChange={() => setIsNotif(!isNotif)}/>
         </div>
      </div>
   </>
    
  )
}

export default React.memo(Preferences)