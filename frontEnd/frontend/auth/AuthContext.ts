import { createContext } from "react";

type authContextType = {
  token: string | null;
  setToken: (token: string | null) => void;
};

export const AuthContext = createContext<authContextType | null>(null);
