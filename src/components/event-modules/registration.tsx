"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Loader2, CheckCircle2 } from "lucide-react";

import { useAuth } from "@/context/auth-context";
import { useParams } from "next/navigation";

export function RegistrationModule({ eventTitle }: { eventTitle: string }) {
    const { user } = useAuth();
    const { id: eventId } = useParams();
    const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
    const [error, setError] = useState<string | null>(null);

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");
        setError(null);

        try {
            // Simulate local registration
            await new Promise(resolve => setTimeout(resolve, 800));

            const registration = {
                id: Math.random().toString(36).substring(7),
                eventId,
                userEmail: user?.email,
                userName: user?.name,
                regNo: user?.regNo,
                timestamp: new Date().toISOString()
            };

            const existing = JSON.parse(localStorage.getItem("unipulse_participations") || "[]");
            localStorage.setItem("unipulse_participations", JSON.stringify([...existing, registration]));

            setStatus("success");
        } catch (err: any) {
            setError("Manifestation failed. The Void is unstable.");
            setStatus("idle");
        }
    };

    if (status === "success") {
        return (
            <Card className="glass-panel border-green-500/30 bg-green-500/5">
                <CardContent className="pt-6 text-center space-y-4">
                    <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto animate-bounce" />
                    <h3 className="text-xl font-bold text-white uppercase tracking-widest">MANIFESTATION SECURED</h3>
                    <p className="text-sm text-slate-400">Your presence for "{eventTitle}" has been archived in the Institutional Void.</p>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="glass-panel">
            <CardHeader>
                <CardTitle className="text-lg font-black tracking-widest text-white uppercase stranger-text text-sm">
                    Registration Portal
                </CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleRegister} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-red-400/60 ml-1">Telepathic Email</label>
                        <Input
                            required
                            type="email"
                            placeholder="investigator@hawkins.edu"
                            className="bg-white/5 border-white/10 text-white font-bold h-10 text-xs"
                        />
                    </div>
                    <Button
                        type="submit"
                        disabled={status === "loading"}
                        className="w-full btn-primary-glow font-black uppercase tracking-widest text-xs h-10"
                    >
                        {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : "EXECUTE COMMITMENT"}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
