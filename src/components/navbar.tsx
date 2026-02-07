"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, PlusCircle, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";

import { motion } from "framer-motion";

export function Navbar() {
    const pathname = usePathname();
    const { user, logout } = useAuth();

    return (
        <nav className="glass-nav sticky top-0 z-50">
            <div className="container flex h-16 items-center justify-between">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-2 cursor-pointer group"
                >
                    <motion.div
                        whileHover={{ rotate: 180, scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    >
                        <Globe className="h-6 w-6 text-red-600 drop-shadow-[0_0_8px_rgba(220,38,38,0.6)]" />
                    </motion.div>
                    <span className="text-2xl font-black tracking-tighter text-white uppercase stranger-text">
                        UniConnect
                    </span>
                </motion.div>
                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-8">
                        <Link
                            href="/"
                            className={cn(
                                "text-sm font-black uppercase tracking-widest transition-all hover:text-white relative py-2",
                                pathname === "/" ? "text-white" : "text-slate-400"
                            )}
                        >
                            Discover
                        </Link>
                        {user?.role === "organizer" && (
                            <Link
                                href="/organizer"
                                className={cn(
                                    "text-sm font-black uppercase tracking-widest transition-all hover:text-white relative py-2",
                                    pathname === "/organizer"
                                        ? "text-white"
                                        : "text-slate-400"
                                )}
                            >
                                Operations
                            </Link>
                        )}
                        {user && (
                            <Link
                                href="/profile"
                                className={cn(
                                    "text-sm font-black uppercase tracking-widest transition-all hover:text-white relative py-2",
                                    pathname === "/profile"
                                        ? "text-white"
                                        : "text-slate-400"
                                )}
                            >
                                Profile
                            </Link>
                        )}
                    </div>
                    <div className="flex items-center gap-4">
                        {user ? (
                            <div className="flex items-center gap-4">
                                <span className="text-[10px] font-black uppercase tracking-widest text-red-500">
                                    {user.name}
                                </span>
                                <Button size="sm" variant="ghost" className="text-slate-400 hover:text-white hover:bg-white/5 font-black uppercase tracking-widest text-[10px]" onClick={logout}>
                                    Exit
                                </Button>
                            </div>
                        ) : (
                            <Link href="/login">
                                <Button size="sm" className="font-bold btn-primary-glow px-6">
                                    Sign In
                                </Button>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
