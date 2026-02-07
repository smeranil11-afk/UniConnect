"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface ThemeConfig {
    primary: string;
    background: string;
    accent: string;
    fontHeading: string;
    glowIntensity: string;
    glassOpacity: string;
}

interface ThemeContextType {
    theme: ThemeConfig;
    updateTheme: (newTheme: Partial<ThemeConfig>) => Promise<void>;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<ThemeConfig>({
        primary: "#dc2626",
        background: "#050000",
        accent: "#dc2626",
        fontHeading: "Stranger-Things",
        glowIntensity: "0.6",
        glassOpacity: "0.1"
    });

    useEffect(() => {
        const storedTheme = localStorage.getItem("unipulse_theme");
        if (storedTheme) {
            const data = JSON.parse(storedTheme);
            setTheme(data);
            applyTheme(data);
        } else {
            applyTheme(theme);
        }
    }, []);

    const applyTheme = (t: ThemeConfig) => {
        const root = document.documentElement;
        root.style.setProperty("--primary-resonance", t.primary);
        root.style.setProperty("--bg-void", t.background);
        root.style.setProperty("--accent-pulse", t.accent);
        root.style.setProperty("--glow-factor", t.glowIntensity);
        root.style.setProperty("--glass-shade", t.glassOpacity);
    };

    const updateTheme = async (newTheme: Partial<ThemeConfig>) => {
        const updated = { ...theme, ...newTheme };
        setTheme(updated);
        applyTheme(updated);
        localStorage.setItem("unipulse_theme", JSON.stringify(updated));
    };

    return (
        <ThemeContext.Provider value={{ theme, updateTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    return useContext(ThemeContext);
}
