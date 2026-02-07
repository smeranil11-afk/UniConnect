"use client";

import { useEvents } from "@/context/events-context";
import { useParams, useRouter } from "next/navigation";
import { RegistrationModule } from "@/components/event-modules/registration";
import { VotingModule } from "@/components/event-modules/voting";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, MapPin, Users, ArrowLeft, Globe, Share2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export default function EventDetailPage() {
    const { id } = useParams();
    const { events, loading } = useEvents();
    const router = useRouter();

    const event = events.find(e => e.id === id);

    if (loading) return (
        <div className="flex items-center justify-center min-h-[80vh]">
            <div className="h-20 w-20 border-t-4 border-red-600 rounded-full animate-spin"></div>
        </div>
    );

    if (!event) return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] space-y-4">
            <h1 className="text-4xl font-black text-white stranger-text">MANIFESTATION LOST</h1>
            <p className="text-slate-400">The event you are seeking has vanished into the Upside Down.</p>
            <Button onClick={() => router.push("/")} className="btn-primary-glow font-black uppercase tracking-widest">Return to Safety</Button>
        </div>
    );

    const formattedDate = new Date(event.date).toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
    });

    return (
        <div className="max-w-6xl mx-auto px-4 py-12 space-y-12">
            <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={() => router.push("/")}
                className="flex items-center gap-2 text-red-500 font-black uppercase tracking-widest text-xs hover:text-red-400 transition-colors"
            >
                <ArrowLeft className="h-4 w-4" /> Exit Portal
            </motion.button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Visual Manifestation Layer */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="lg:col-span-2 space-y-8"
                >
                    <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/5 shadow-2xl">
                        <img src={event.image} alt={event.title} className="object-cover w-full h-full brightness-75 transition-all duration-700 hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                        <div className="absolute bottom-8 left-8 right-8 space-y-2">
                            <Badge className="bg-red-600 text-white border-none font-black uppercase tracking-widest text-[10px]">
                                {event.category}
                            </Badge>
                            <h1 className="text-5xl font-black text-white stranger-text leading-tight">{event.title}</h1>
                        </div>
                    </div>

                    <div className="glass-panel p-8 space-y-6">
                        <div className="flex flex-wrap gap-6">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 bg-red-600/10 rounded-xl flex items-center justify-center">
                                    <CalendarDays className="h-5 w-5 text-red-500" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-red-400/60 uppercase tracking-widest">Time Ritual</p>
                                    <p className="text-sm font-bold text-white uppercase tracking-tighter">{formattedDate}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 bg-red-600/10 rounded-xl flex items-center justify-center">
                                    <MapPin className="h-5 w-5 text-red-500" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-red-400/60 uppercase tracking-widest">Location Sector</p>
                                    <p className="text-sm font-bold text-white uppercase tracking-tighter">{event.location}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 bg-red-600/10 rounded-xl flex items-center justify-center">
                                    <Users className="h-5 w-5 text-red-500" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-red-400/60 uppercase tracking-widest">Manifestation Density</p>
                                    <p className="text-sm font-bold text-white uppercase tracking-tighter">{event.rsvps} Investigators</p>
                                </div>
                            </div>
                        </div>

                        <div className="h-px bg-white/5 w-full" />

                        <div className="space-y-4">
                            <h2 className="text-xs font-black text-red-500 uppercase tracking-[0.3em]">Institutional Intelligence</h2>
                            <p className="text-slate-300 leading-relaxed font-medium">
                                {event.description}
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Intelligence Modules Layer */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-6"
                >
                    <div className="glass-panel p-6 space-y-4">
                        <h2 className="text-xs font-black text-red-500 uppercase tracking-widest">Portal Operations</h2>
                        <div className="space-y-3">
                            <Button className="w-full h-12 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-black uppercase tracking-widest text-[10px]">
                                <Share2 className="h-4 w-4 mr-2 text-red-500" /> Broadcast Portal
                            </Button>
                            <Button className="w-full h-12 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-black uppercase tracking-widest text-[10px]">
                                <Globe className="h-4 w-4 mr-2 text-red-500" /> Sync to Device
                            </Button>
                        </div>
                    </div>

                    <AnimatePresence>
                        {event.modules.includes("Registration") && (
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                                <RegistrationModule eventTitle={event.title} />
                            </motion.div>
                        )}
                        {event.modules.includes("Voting") && (
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                                <VotingModule />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="p-6 rounded-3xl border border-red-600/20 bg-red-600/5 backdrop-blur-sm">
                        <p className="text-[10px] font-black text-red-400 uppercase tracking-[0.2em] mb-2">Institutional Identification</p>
                        <p className="text-[10px] text-slate-500 font-bold leading-relaxed">
                            Organized by: <span className="text-slate-300 underline">{event.organizerId}</span><br />
                            ID: <span className="text-slate-300">{event.id}</span><br />
                            Status: <span className="text-red-500">{event.status}</span>
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
