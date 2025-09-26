import { useContext } from "react";
import { ThemeContext } from "../contex/ThemeContex";

export const useTheme = () => useContext(ThemeContext)