"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Category } from "@/lib/data";
import { Event } from "@/lib/data";
import { FilterBar } from "@/components/filter-bar";
import { EventCard } from "@/components/event-card";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useEvents } from "@/context/events-context";
import { useAuth } from "@/context/auth-context";

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    show: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } }
};

export function StudentDashboard() {
    const [selectedCategory, setSelectedCategory] = useState<Category>("All");
    const { events, loading } = useEvents();
    const { user } = useAuth();
    const router = useRouter();
    const eventsSectionRef = useRef<HTMLDivElement>(null);

    const filteredEvents =
        selectedCategory === "All"
            ? events
            : events.filter((event) => event.category === selectedCategory);

    const handleGetStarted = () => {
        if (!user) {
            router.push("/login");
        } else {
            eventsSectionRef.current?.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="container py-24 space-y-24"
        >
            <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-8 hero-glow">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="badge-premium"
                >
                    Unified Campus Experience
                </motion.div>

                <h1 className="text-6xl font-black tracking-tighter sm:text-7xl lg:text-9xl text-white stranger-text">
                    THE VOID <br />
                    DISCOVERY
                </h1>

                <p className="text-xl text-red-500 font-bold max-w-2xl mx-auto uppercase tracking-widest leading-relaxed">
                    Explore the supernatural pulse of campus events.
                </p>

                <div className="flex items-center gap-4 pt-4">
                    <Button
                        onClick={handleGetStarted}
                        className="btn-primary-glow h-14 px-10 rounded-xl font-bold text-lg uppercase tracking-widest"
                    >
                        {user ? "Explore Now" : "Get Started now"}
                    </Button>
                </div>
            </div>

            <div ref={eventsSectionRef} className="space-y-12 scroll-mt-24">
                <div className="flex items-center justify-between border-b border-white/5 pb-8">
                    <h2 className="text-2xl font-bold text-white tracking-tight">Active Events</h2>
                    <FilterBar
                        selectedCategory={selectedCategory}
                        onSelectCategory={setSelectedCategory}
                    />
                </div>

                <motion.div
                    layout
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    <AnimatePresence mode="popLayout">
                        {loading ? (
                            // Supernatural Loading Skeleton
                            [...Array(6)].map((_, i) => (
                                <div key={i} className="h-[400px] rounded-3xl bg-white/5 animate-pulse border border-white/5" />
                            ))
                        ) : (
                            filteredEvents.map((event) => (
                                <motion.div
                                    key={event.id}
                                    layout
                                    variants={itemVariants}
                                    initial="hidden"
                                    animate="show"
                                    exit="exit"
                                >
                                    <EventCard event={event} />
                                </motion.div>
                            ))
                        )}
                    </AnimatePresence>
                </motion.div>

                {filteredEvents.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-20 bg-card/30 rounded-3xl border-2 border-dashed border-muted-foreground/20 backdrop-blur-sm"
                    >
                        <p className="text-2xl font-bold mb-2">No events found</p>
                        <p className="text-muted-foreground mb-6">
                            There are no {selectedCategory} events scheduled at the moment.
                        </p>
                        <Button
                            variant="secondary"
                            onClick={() => setSelectedCategory("All")}
                            className="rounded-full px-8"
                        >
                            Show All Events
                        </Button>
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
}
