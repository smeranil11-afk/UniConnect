"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/auth-context";
import { useEvents } from "@/context/events-context";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { User, Mail, Hash, Calendar, ArrowRight, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function ProfilePage() {
    const { user } = useAuth();
    const { events } = useEvents();
    const [registrations, setRegistrations] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            const data = JSON.parse(localStorage.getItem("unipulse_participations") || "[]");
            const userRegs = data.filter((p: any) => p.userEmail === user.email);
            setRegistrations(userRegs);
            setLoading(false);
        }
    }, [user]);

    if (!user) return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] space-y-4">
            <h1 className="text-4xl font-black text-white stranger-text">IDENTITY UNVERIFIED</h1>
            <p className="text-slate-400 font-medium">Please enter the portal gateway to view your manifest history.</p>
            <Link href="/login">
                <Button className="btn-primary-glow font-black uppercase tracking-widest h-12">Portal Gateway</Button>
            </Link>
        </div>
    );

    return (
        <div className="max-w-6xl mx-auto px-4 py-12 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Identity Layer */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                >
                    <Card className="glass-panel overflow-hidden">
                        <div className="h-32 bg-gradient-to-r from-red-900 to-black relative">
                            <div className="absolute -bottom-8 left-8">
                                <div className="h-20 w-20 bg-black rounded-2xl border-2 border-red-600 flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.4)]">
                                    <User className="h-10 w-10 text-red-500" />
                                </div>
                            </div>
                        </div>
                        <CardContent className="pt-12 pb-8 px-8 space-y-6">
                            <div className="space-y-1">
                                <h1 className="text-3xl font-black text-white stranger-text leading-tight">{user.name}</h1>
                                <p className="text-red-500 font-black uppercase tracking-widest text-[10px]">Active Investigator</p>
                            </div>

                            <div className="space-y-4 pt-4">
                                <div className="flex items-center gap-3 text-sm font-medium text-slate-300">
                                    <Mail className="h-4 w-4 text-red-500" />
                                    <span>{user.email}</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm font-medium text-slate-300">
                                    <Hash className="h-4 w-4 text-red-500" />
                                    <span>{user.regNo || "N/A"}</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm font-medium text-slate-300">
                                    <ShieldCheck className="h-4 w-4 text-red-500" />
                                    <span className="capitalize">{user.role}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Manifest History Layer */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="lg:col-span-2 space-y-8"
                >
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-black text-white stranger-text">Participation Archive</h2>
                        <Badge className="bg-red-600/20 text-red-500 border-red-600/30 px-3 py-1 font-bold text-[10px] uppercase">
                            {registrations.length} Manifestations
                        </Badge>
                    </div>

                    {loading ? (
                        <div className="grid grid-cols-1 gap-4">
                            {[1, 2].map(i => (
                                <div key={i} className="h-32 bg-white/5 rounded-3xl border border-white/5 animate-pulse" />
                            ))}
                        </div>
                    ) : registrations.length === 0 ? (
                        <Card className="glass-panel p-12 text-center space-y-4">
                            <Calendar className="h-12 w-12 text-slate-700 mx-auto" />
                            <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">No active commitments found in the void.</p>
                            <Link href="/">
                                <Button variant="outline" className="border-red-600/30 text-red-500 hover:bg-red-600/10 font-black uppercase tracking-widest text-[10px]">Explore Discovery Feed</Button>
                            </Link>
                        </Card>
                    ) : (
                        <div className="grid grid-cols-1 gap-4">
                            {registrations.map(reg => {
                                const event = events.find(e => e.id === reg.eventId);
                                return (
                                    <motion.div key={reg.id} whileHover={{ x: 10 }} className="transition-transform">
                                        <Card className="bg-white/5 border-white/10 hover:border-red-600/30 transition-all rounded-3xl group overflow-hidden">
                                            <div className="p-6 flex items-center justify-between">
                                                <div className="flex items-center gap-6">
                                                    <div className="h-16 w-16 rounded-2xl overflow-hidden border border-white/10">
                                                        <img src={event?.image} className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                                                    </div>
                                                    <div>
                                                        <h3 className="text-lg font-black text-white uppercase tracking-tighter">{event?.title || "Unknown Event"}</h3>
                                                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Archive ID: {reg.id.toUpperCase()}</p>
                                                    </div>
                                                </div>
                                                <Link href={`/events/${reg.eventId}`}>
                                                    <Button size="icon" variant="ghost" className="h-12 w-12 rounded-full text-slate-500 hover:text-red-500 hover:bg-red-600/10">
                                                        <ArrowRight className="h-5 w-5" />
                                                    </Button>
                                                </Link>
                                            </div>
                                        </Card>
                                    </motion.div>
                                );
                            })}
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
}
