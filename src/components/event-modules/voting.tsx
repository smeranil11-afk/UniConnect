"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { TrendingUp, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export function VotingModule({ options }: { options?: string[] }) {
    const defaultOptions = options || ["Option Alpha", "Option Beta", "Option Gamma"];
    const [voted, setVoted] = useState<string | null>(null);

    return (
        <Card className="glass-panel">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-black tracking-widest text-white uppercase stranger-text text-sm">
                    Strategic Selection
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent className="space-y-3">
                {defaultOptions.map(option => (
                    <motion.div
                        key={option}
                        whileTap={{ scale: 0.98 }}
                    >
                        <Button
                            onClick={() => setVoted(option)}
                            variant="ghost"
                            className={cn(
                                "w-full justify-between h-12 rounded-xl border font-black uppercase tracking-widest text-[10px] transition-all",
                                voted === option
                                    ? "bg-red-600/20 border-red-600 text-white shadow-[0_0_15px_rgba(220,38,38,0.3)]"
                                    : "bg-white/5 border-white/10 text-slate-400"
                            )}
                        >
                            {option}
                            {voted === option && <CheckCircle2 className="h-4 w-4 text-red-500" />}
                        </Button>
                    </motion.div>
                ))}
            </CardContent>
        </Card>
    );
}

// Utility to handle conditional classes if not imported
function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(" ");
}
