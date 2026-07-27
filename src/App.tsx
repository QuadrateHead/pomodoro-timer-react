import { useCallback, useEffect, useMemo, useState } from "react"
import Icons from "./elements/Icons.tsx";
import Chip from "./components/Chip.tsx";
import Menu from "./components/Menu/Menu.tsx";
import Preferences from "./components/Preferences/Preferences.tsx";
import { useLocalStorage } from "./hooks/useLocalStorage.ts";
import {useKeyboardShortcut} from "./hooks/useKeyboardShortcut.ts"
import { SettingsContext } from "./context/SettingsContext.ts";
import type {SettingsContextType} from "./context/SettingsContext.ts"
function App() {
  const themes = ["focus" , "short-break" , "long-break"];
  const [currentThemeIndex, setCurrentThemeIndex] = useLocalStorage("currentThemeIndex", 0);

  const [isRunning, setIsRunning] = useLocalStorage("isRunning", false);

  const [darkMode, setDarkMode] = useLocalStorage<boolean | null>("darkMode", null);
  const [focusTime, setFocusTime] = useLocalStorage("focusTime", 25);
  const [shortBreakTime, setShortBreakTime] = useLocalStorage("shortBreakTime", 5);
  const [longBreakTime, setLongBreakTime] = useLocalStorage("longBreakTime", 25);
  const [completedPomodoros, setCompletedPomodoros] = useState(0);
  const [pomodorosUntilLongBreak, setPomodorosUntilLongBreak] = useLocalStorage("pomodorosUntilLongBreak", 4);
  const [isNotif, setIsNotif] = useLocalStorage("isNotif", false);
  const [isAutoResume, setIsAutoResume] = useLocalStorage("isAutoResume", false);

  const times = [focusTime, shortBreakTime, longBreakTime];
  const [secondsLeft, setSecondsLeft] = useLocalStorage("secondsLeft", focusTime * 60);

  const notifyTimerComplete = (message:string) => { //accept message
    if (!("Notification" in window)) return; //Check if the browser supports it

    if (Notification.permission === "granted") {
      new Notification("Pomodoro Timer", { body: message });
    } else if (Notification.permission !== "denied") {
      Notification.requestPermission().then((permission) => {
        if (permission === "granted") {
          new Notification("Pomodoro Timer", { body: message });
        }
      });
    }
  };
  const goToTheme = (themeName: string) => {
    const nextIndex = themes.indexOf(themeName);
    const nextTimeOpts = [focusTime, shortBreakTime, longBreakTime];
    const nextTimeValue = nextTimeOpts[nextIndex];
    setCurrentThemeIndex(nextIndex);
    setSecondsLeft(nextTimeValue * 60);
    
  };
  const onTimerComplete = (isCalled:boolean) => {
    const currentTheme = themes[currentThemeIndex];
    isNotif && !isCalled && notifyTimerComplete(`${currentTheme.replace("-"," ")} is finnished`);
    if(isAutoResume || isCalled){
      if (currentTheme === "focus") {
        const nextCompleted = completedPomodoros + 1;
        setCompletedPomodoros(nextCompleted);
        goToTheme(nextCompleted % pomodorosUntilLongBreak === 0 ? "long-break" : "short-break");
      } else {
        goToTheme("focus");
      }
    }
  };

  //Timer
  useEffect(()=> {
    let timerInterval: ReturnType<typeof setInterval> | undefined = undefined;
    if (isRunning && secondsLeft > 0){
      timerInterval = setInterval(() => {
        setSecondsLeft((prevSeconds:number) => prevSeconds - 1);
      }, 1000);
    } else if  (secondsLeft === 0){
        clearInterval(timerInterval);
        onTimerComplete(false);
    }
    return () => clearInterval(timerInterval);
  }, [isRunning, secondsLeft, currentThemeIndex, focusTime, shortBreakTime, longBreakTime]);

  useEffect(() => {
    if(!isRunning) {
      setSecondsLeft(times[currentThemeIndex] * 60);
    }
  }, [focusTime, shortBreakTime, longBreakTime]);
  //Dark mode handler
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    if (darkMode === null) {
      setDarkMode(mediaQuery.matches);
    };
    const handleChange = (e: MediaQueryListEvent) => {
      if (darkMode === null) {
        setDarkMode(e.matches);
      }
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [darkMode, setDarkMode]);
  //Dark mode application
  useEffect(() => {
    if (darkMode){
        document.body.classList.add("dark");
    } else{
        document.body.classList.remove("dark");
    }
    return () => document.body.classList.remove("dark");
  }, [darkMode])
  //ShortCut handler
  useKeyboardShortcut({ ctrl: true, key: "p" }, () => {
    onSettings();
  });

  useEffect(() => {
      const theme = themes[currentThemeIndex];
      const mode = darkMode ? "dark" : "light";
      const faviconPath = `./favicon-${theme}-${mode}.svg`;
      let link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
      if (!link) {
        link = document.createElement("link");
        link.rel = "icon";
        document.head.appendChild(link);
      }
      link.href = faviconPath;
  }, [currentThemeIndex, darkMode])

  const handleIconChange = useMemo(() => {
    return !isRunning ? "play" : "pause"
  }, [isRunning])

  const onNextTimerChange = () =>{
    onTimerComplete(true);
  }


  const [isMenuOpened, setIsMenuOpened] = useState(false);
  const handleMenu = () =>{
    isMenuOpened ? setIsMenuOpened(false) : setIsMenuOpened(true);
  }
  const [isSettingsOpened, setIsSettingsOpened] = useState(false);
  const onSettings = useCallback(() => {
      setIsSettingsOpened(prev => !prev);
  }, []);

  const settingContext: SettingsContextType = useMemo(() => ({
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
  }), [darkMode, focusTime, shortBreakTime, longBreakTime, pomodorosUntilLongBreak, isNotif, isAutoResume]);
  //document.body.classList.add("dark")
  return (
    <SettingsContext.Provider 
    value={settingContext}>
      <div className={`theme-${themes[currentThemeIndex]} flex flex-col items-center justify-center w-full h-dvh gap-8 bg-bg-primary`}>
          <Chip timerState={themes[currentThemeIndex]} />
          <div className={`${isRunning ? "timer--running" : "timer--paused"} text-text-primary`}><p>{`${Math.trunc(secondsLeft/60)}`.padStart(2, "0")}</p><p>{`${secondsLeft % 60}`.padStart(2, "0")}</p></div>
          <div className="flex items-center gap-2">
              <div className="bg-btn-bg-secondary relative text-btn-text-secondary p-6 rounded-3xl cursor-pointer" 
              onClick={handleMenu} >
                  <Icons className="w-8 h-8" icon="ellipsis" />
                  {isMenuOpened && <Menu onSettings={onSettings}></Menu>}
              </div>
              <button className="bg-btn-bg-primary text-btn-text-primary py-8 px-12 rounded-4xl cursor-pointer" 
                onClick={() => isRunning ? setIsRunning(false) : setIsRunning(true)}>
                  <Icons className="w-8 h-8" icon={handleIconChange} />
              </button>
              <button className="bg-btn-bg-secondary text-btn-text-secondary p-6 rounded-3xl cursor-pointer" 
                onClick={onNextTimerChange}>
                  <Icons className="w-8 h-8" icon="next" />
              </button>
          </div>
          {isSettingsOpened && <Preferences />}
        </div>
    </SettingsContext.Provider>
  )
}

export default App
