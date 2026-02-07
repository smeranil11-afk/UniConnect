"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface User {
    name: string;
    email: string;
    role: "student" | "organizer";
    regNo?: string;
}

interface AuthContextType {
    user: User | null;
    login: (credentials: { name?: string; email: string; password?: string; role: "student" | "organizer"; regNo?: string; isSignUp: boolean }) => Promise<void>;
    logout: () => void;
    isLoading: boolean;
    error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    // Persist login state
    useEffect(() => {
        const storedUser = localStorage.getItem("unipulse_currentUser");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const login = async (credentials: { name?: string; email: string; password?: string; role: "student" | "organizer"; regNo?: string; isSignUp: boolean }) => {
        setIsLoading(true);
        setError(null);
        try {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 500));

            let users = JSON.parse(localStorage.getItem("unipulse_users") || "[]");

            if (credentials.isSignUp) {
                if (users.find((u: any) => u.email === credentials.email)) {
                    throw new Error("Portal already manifest for this identity");
                }
                const newUser = {
                    name: credentials.name || "Unknown",
                    email: credentials.email,
                    password: credentials.password,
                    role: credentials.role,
                    regNo: credentials.regNo || ""
                };
                users.push(newUser);
                localStorage.setItem("unipulse_users", JSON.stringify(users));

                const { password: _, ...userWithoutPassword } = newUser;
                setUser(userWithoutPassword as User);
                localStorage.setItem("unipulse_currentUser", JSON.stringify(userWithoutPassword));
            } else {
                const foundUser = users.find((u: any) => u.email === credentials.email && u.password === credentials.password && u.role === credentials.role);

                // Fallback for demo: if it's the default organizer email, allow it
                if (!foundUser && credentials.email === "hopper@hawkins.edu") {
                    const demoUser = { name: "Jim Hopper", email: "hopper@hawkins.edu", role: "organizer" as const };
                    setUser(demoUser);
                    localStorage.setItem("unipulse_currentUser", JSON.stringify(demoUser));
                } else if (!foundUser) {
                    throw new Error("Identity verification failed. Entrance Denied.");
                } else {
                    const { password: _, ...userWithoutPassword } = foundUser;
                    setUser(userWithoutPassword as User);
                    localStorage.setItem("unipulse_currentUser", JSON.stringify(userWithoutPassword));
                }
            }

            if (credentials.role === "organizer" || (credentials.email === "hopper@hawkins.edu" && !credentials.role)) {
                router.push("/organizer");
            } else {
                router.push("/");
            }
        } catch (err: any) {
            setError(err.message);
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("unipulse_currentUser");
        router.push("/");
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isLoading, error }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
