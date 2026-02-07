"use client";

import { useState } from "react";
import { useAuth } from "@/context/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Globe, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function LoginPage() {
    const { login, isLoading, error } = useAuth();
    const [isSignUp, setIsSignUp] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [regNo, setRegNo] = useState("");
    const [role, setRole] = useState<"student" | "organizer">("student");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await login({ name, email, password, role, regNo, isSignUp });
        } catch (err) {
            // Error is handled in context
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[80vh] px-4">
            <Card className="w-full max-w-md border-none shadow-2xl glass-panel">
                <CardHeader className="space-y-1 items-center text-center">
                    <div className="h-16 w-16 bg-red-600/10 rounded-full flex items-center justify-center mb-4 border border-red-600/20">
                        <Globe className="h-8 w-8 text-red-600 drop-shadow-[0_0_8px_rgba(220,38,38,0.6)]" />
                    </div>
                    <CardTitle className="text-3xl font-black tracking-tight text-white stranger-text">
                        {isSignUp ? "MANIFEST IDENTITY" : "IDENTITY VERIFICATION"}
                    </CardTitle>
                    <CardDescription className="text-red-400 font-bold uppercase tracking-widest text-[10px] pt-2">
                        {isSignUp
                            ? "Join the Hawkins resistance to track manifestations."
                            : "Enter your credentials to enter the void."}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="p-3 rounded-lg bg-red-600/20 border border-red-600/30 text-red-500 text-xs font-black uppercase tracking-widest text-center"
                            >
                                ⚠ {error}
                            </motion.div>
                        )}

                        <div className="grid grid-cols-2 gap-2 p-1 bg-white/5 rounded-xl border border-white/10">
                            <Button
                                type="button"
                                variant="ghost"
                                className={cn(
                                    "rounded-lg transition-all font-black uppercase tracking-widest text-[10px]",
                                    role === "student" ? "bg-red-600 text-white shadow-lg" : "text-slate-400"
                                )}
                                onClick={() => setRole("student")}
                            >
                                Student
                            </Button>
                            <Button
                                type="button"
                                variant="ghost"
                                className={cn(
                                    "rounded-lg transition-all font-black uppercase tracking-widest text-[10px]",
                                    role === "organizer" ? "bg-red-600 text-white shadow-lg" : "text-slate-400"
                                )}
                                onClick={() => setRole("organizer")}
                            >
                                Organizer
                            </Button>
                        </div>

                        {isSignUp && (
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-red-400/60 ml-1">Manifest Name</label>
                                    <Input
                                        placeholder="JIM HOPPER"
                                        required
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="bg-white/5 border-white/10 text-white font-bold h-12"
                                    />
                                </div>
                                {role === "student" && (
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-red-400/60 ml-1">Identification No.</label>
                                        <Input
                                            placeholder="REG-011"
                                            required
                                            value={regNo}
                                            onChange={(e) => setRegNo(e.target.value)}
                                            className="bg-white/5 border-white/10 text-white font-bold h-12"
                                        />
                                    </div>
                                )}
                            </div>
                        )}

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-red-400/60 ml-1">Telepathic Email</label>
                                <Input
                                    type="email"
                                    placeholder="investigator@hawkins.edu"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="bg-white/5 border-white/10 text-white font-bold h-12"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-red-400/60 ml-1">Access Cipher</label>
                                <Input
                                    type="password"
                                    placeholder="••••••••"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="bg-white/5 border-white/10 text-white font-bold h-12"
                                />
                            </div>
                        </div>

                        <Button
                            className="w-full h-14 btn-primary-glow font-black uppercase tracking-widest"
                            type="submit"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <Loader2 className="h-5 w-5 animate-spin" />
                            ) : (
                                isSignUp ? "MANIFEST ACCOUNT" : "ESTABLISH LINK"
                            )}
                        </Button>

                        <div className="text-center pt-2">
                            <button
                                type="button"
                                className="text-[10px] text-red-400 hover:text-red-300 font-black uppercase tracking-widest transition-colors"
                                onClick={() => setIsSignUp(!isSignUp)}
                            >
                                {isSignUp
                                    ? "Already established? Sign In"
                                    : "No identity found? Manifest one"}
                            </button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
