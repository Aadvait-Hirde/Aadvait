"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";
import { Toaster } from "sonner";

export default function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
    >
      {children}
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: "var(--bg-elevated)",
            color: "var(--fg)",
            border: "1px solid var(--border-strong)",
            fontSize: "13px",
            borderRadius: "8px",
            boxShadow: "var(--shadow-hairline)",
          },
        }}
      />
    </NextThemesProvider>
  );
}
