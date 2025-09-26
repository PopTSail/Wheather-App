import { useState } from "react"
import { ThemeContext } from "../contex/ThemeContex"
import { changeCssRootVariables } from "../model/ChangeCssRootVariables"
import { storage } from "../model/Storage"

export const ThemeProvider = ({ children, ...props }) => {
  const [theme, setTheme] = useState(storage.getItem('theme') || 'light')


  changeCssRootVariables(theme)

  function changeTheme(theme) {
    setTheme(theme)
    changeCssRootVariables(theme)
    storage.setItem('theme', theme)
  }
  
  return (
  <ThemeContext.Provider value={{
    theme,
    changeTheme,
    }}
    {...props}
  >
    {children}
  </ThemeContext.Provider>
)}