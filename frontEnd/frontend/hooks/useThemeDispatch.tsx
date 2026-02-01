import { ThemeDispatchContext } from "@/context/ThemeDispatch";
import { useContext } from "react";

export const useThemeDispatch = () => {
  const dispatch = useContext(ThemeDispatchContext);
  if (!dispatch) {
    throw new Error("missing ThemeDispatch");
  }
  return dispatch;
};
