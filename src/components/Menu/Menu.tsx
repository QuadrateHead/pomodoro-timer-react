import React from 'react'
import Icons from '../../elements/Icons.tsx'
import styles from "./Menu.module.scss"

interface MenuProps {
   onSettings: () => void
}

const Menu = ({onSettings}: MenuProps) => {
  const firstButton = "ctrl";
  const secondButton = ["s" , "p", "c"]
  return (
    <div className={`bg-bg-primary py-2 w-62.5 ${styles.menu}`}>
      <div className={styles.menuItem}>
         <div className={styles.text}>
            <Icons className={styles.icon} icon="chartbar" />
            <p className={`regular ${styles.name}`}>Statistics</p>
         </div>
         
         <div className={`small text-text-primary ${styles.shortcut}`}>
            <div className={`${styles.button}`}>{firstButton}</div>
            <p className={styles.plus}>+</p>
            <p className={`${styles.button}`}>{secondButton[0]}</p>
         </div>
      </div>
      <button onClick={onSettings} className={styles.menuItem}>
         <div className={styles.text}>
            <Icons className={styles.icon} icon="settings" />
            <p className={`regular ${styles.name}`}>Preferences</p>
         </div>
         <div className={`small text-text-primary ${styles.shortcut}`}>
            <p className={`${styles.button}`}>{firstButton}</p>
            <p className={styles.plus}>+</p>
            <p className={`${styles.button}`}>{secondButton[1]}</p>
         </div>
      </button>
      <div className={styles.menuItem}>
         <div className={styles.text}>
            <Icons className={styles.icon} icon="shortcut" />
            <p className={`regular ${styles.name}`}>Shortcuts</p>
         </div>
         <div className={`small text-text-primary ${styles.shortcut}`}>
            <p className={`${styles.button}`}>{firstButton}</p>
            <p className={styles.plus}>+</p>
            <p className={`${styles.button}`}>{secondButton[2]}</p>
         </div>
      </div>
    </div>
  )
}

export default React.memo(Menu)