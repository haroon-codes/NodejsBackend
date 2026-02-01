"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useState } from "react";
import { ReactNode } from "react";
import { Theme, ThemeContext } from "@/context/themeContext";
import { ThemeDispatchContext } from "@/context/ThemeDispatch";
import { AuthContext } from "@/auth/AuthContext";
import { AuthProvider } from "@/auth/AuthProvider";

interface ProvidersProps {
  children: ReactNode;
}
export default function Providers({ children }: ProvidersProps) {
  const [queryClient] = useState(() => new QueryClient());

  const [theme, setTheme] = useState<Theme>("dark");

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeContext.Provider value={theme}>
        <ThemeDispatchContext.Provider value={setTheme}>
          <AuthProvider>{children}</AuthProvider>
        </ThemeDispatchContext.Provider>
      </ThemeContext.Provider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
