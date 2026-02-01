import { createContext } from "react";

export const ThemeDispatchContext = createContext<
  ((t: "dark" | "light") => void) | null
>(null);
