"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useEvents } from "@/context/events-context";
import { useAuth } from "@/context/auth-context";
import { CATEGORIES, Category, EventStatus, EventModule } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

export function CreateEventForm() {
    const router = useRouter();
    const { addEvent } = useEvents();
    const { user } = useAuth();
    const [isSuccess, setIsSuccess] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        date: "",
        location: "",
        category: "Technical" as Category,
        status: "Published" as EventStatus,
        modules: [] as EventModule[],
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800",
    });

    const toggleModule = (module: EventModule) => {
        setFormData(prev => ({
            ...prev,
            modules: prev.modules.includes(module)
                ? prev.modules.filter(m => m !== module)
                : [...prev.modules, module]
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Category-based image mapping for variety
        const categoryImages: Record<string, string> = {
            Technical: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800",
            Cultural: "https://images.unsplash.com/photo-1514525253361-bee8a187449a?auto=format&fit=crop&q=80&w=800",
            Sports: "https://images.unsplash.com/photo-1461896756913-c82ee49b2824?auto=format&fit=crop&q=80&w=800",
            Workshop: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800",
        };

        const newEvent = {
            id: Math.random().toString(36).substr(2, 9),
            ...formData,
            image: categoryImages[formData.category] || formData.image,
            rsvps: 0,
            organizerId: user?.email || "unknown@hawkins.edu"
        };

        await addEvent(newEvent);
        setIsSuccess(true);

        // Brief delay for the user to see the success state
        setTimeout(() => {
            router.push("/");
        }, 1500);
    };

    return (
        <Card className="w-full max-w-2xl mx-auto shadow-2xl border-none glass-panel">
            <CardHeader className="text-center">
                <CardTitle className="text-4xl font-black stranger-text text-white">PROPOSE AN ENGAGEMENT</CardTitle>
                <CardDescription className="text-red-400 font-bold uppercase tracking-wider">
                    Manifest a new portal of interaction on campus.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-red-500">
                            Objective Title
                        </label>
                        <Input
                            required
                            placeholder="e.g. THE HACKATHON RITUAL"
                            value={formData.title}
                            onChange={(e) =>
                                setFormData({ ...formData, title: e.target.value })
                            }
                            className="bg-white/5 border-white/10 text-white font-bold h-12"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-red-500">
                            Intelligence / Brief
                        </label>
                        <Input
                            required
                            placeholder="Briefly describe the manifestation..."
                            value={formData.description}
                            onChange={(e) =>
                                setFormData({ ...formData, description: e.target.value })
                            }
                            className="bg-white/5 border-white/10 text-white font-bold h-12"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-red-500">Time Manifestation</label>
                            <Input
                                required
                                type="datetime-local"
                                value={formData.date}
                                onChange={(e) =>
                                    setFormData({ ...formData, date: e.target.value })
                                }
                                className="bg-white/5 border-white/10 text-white font-bold h-12"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-red-500">Coordinate Point</label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-4 h-4 w-4 text-red-600" />
                                <Input
                                    required
                                    className="pl-9 bg-white/5 border-white/10 text-white font-bold h-12"
                                    placeholder="e.g. SECTOR 7"
                                    value={formData.location}
                                    onChange={(e) =>
                                        setFormData({ ...formData, location: e.target.value })
                                    }
                                />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-red-500">Classification</label>
                            <div className="flex flex-wrap gap-2">
                                {CATEGORIES.filter(c => c !== "All").map((category) => (
                                    <Badge
                                        key={category}
                                        variant={formData.category === category ? "default" : "outline"}
                                        className={cn(
                                            "cursor-pointer px-3 py-2 font-bold transition-all text-[10px]",
                                            formData.category === category
                                                ? "bg-red-600 text-white border-red-600 glow-primary"
                                                : "bg-white/5 border-white/10 text-slate-400"
                                        )}
                                        onClick={() => setFormData({ ...formData, category })}
                                    >
                                        {category}
                                    </Badge>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-red-500">Manifestation Status</label>
                            <div className="flex flex-wrap gap-2">
                                {["Draft", "Published", "Ongoing", "Archived"].map((s) => (
                                    <Badge
                                        key={s}
                                        variant={formData.status === s ? "default" : "outline"}
                                        className={cn(
                                            "cursor-pointer px-3 py-2 font-bold transition-all text-[10px]",
                                            formData.status === s
                                                ? "bg-white text-black border-white"
                                                : "bg-white/5 border-white/10 text-slate-400"
                                        )}
                                        onClick={() => setFormData({ ...formData, status: s as EventStatus })}
                                    >
                                        {s}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4 pt-2">
                        <label className="text-xs font-black uppercase tracking-widest text-red-500">Pluggable Intelligence (Modules)</label>
                        <div className="flex flex-wrap gap-3">
                            {(["Registration", "Schedule", "QR_CheckIn", "Leaderboard", "Voting"] as EventModule[]).map((module) => (
                                <div
                                    key={module}
                                    onClick={() => toggleModule(module)}
                                    className={cn(
                                        "flex-1 min-w-[120px] p-4 rounded-xl border transition-all cursor-pointer text-center",
                                        formData.modules.includes(module)
                                            ? "bg-red-600/20 border-red-600 text-white glow-primary"
                                            : "bg-white/5 border-white/10 text-slate-500 grayscale opacity-60"
                                    )}
                                >
                                    <span className="text-[10px] font-black uppercase tracking-widest">{module.replace('_', ' ')}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <Button
                        type="submit"
                        className="w-full h-14 btn-primary-glow text-lg uppercase tracking-widest mt-4"
                        disabled={isSuccess}
                    >
                        {isSuccess ? "MANIFESTATION COMPLETE ✓" : "ACTIVATE PORTAL"}
                    </Button>
                    {isSuccess && (
                        <p className="text-center text-sm text-red-500 font-bold animate-pulse tracking-widest">
                            TRANSITIONING TO THE MAIN FEED...
                        </p>
                    )}
                </form>
            </CardContent>
        </Card>
    );
}
