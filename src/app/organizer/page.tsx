"use client";

import { useEffect } from "react";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { CreateEventForm } from "@/components/create-event-form";
import { ThemeEditor } from "@/components/theme-editor";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LayoutDashboard, Paintbrush, PlusCircle } from "lucide-react";

export default function OrganizerPage() {
    const { user } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!user || user.role !== "organizer") {
            router.push("/login");
        }
    }, [user, router]);

    if (!user || user.role !== "organizer") return null;

    return (
        <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
            <div className="space-y-4">
                <h1 className="text-6xl font-black text-white stranger-text leading-none tracking-tighter">
                    Operations Hub
                </h1>
                <p className="text-red-500 font-black uppercase tracking-[0.4em] text-xs">
                    Institutional Control & Manifestation Layer
                </p>
            </div>

            <Tabs defaultValue="create" className="space-y-8">
                <TabsList className="bg-white/5 border border-white/10 p-1 h-16 rounded-2xl">
                    <TabsTrigger value="create" className="rounded-xl px-8 data-[state=active]:bg-red-600 data-[state=active]:text-white font-black uppercase tracking-widest text-[10px]">
                        <PlusCircle className="h-4 w-4 mr-2" /> Manifest Portal
                    </TabsTrigger>
                    <TabsTrigger value="theme" className="rounded-xl px-8 data-[state=active]:bg-red-600 data-[state=active]:text-white font-black uppercase tracking-widest text-[10px]">
                        <Paintbrush className="h-4 w-4 mr-2" /> Resonance Tuner
                    </TabsTrigger>
                    <TabsTrigger value="analytics" className="rounded-xl px-8 data-[state=active]:bg-red-600 data-[state=active]:text-white font-black uppercase tracking-widest text-[10px]">
                        <LayoutDashboard className="h-4 w-4 mr-2" /> Engagement Archive
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="create" className="mt-0">
                    <CreateEventForm />
                </TabsContent>

                <TabsContent value="theme" className="mt-0">
                    <ThemeEditor />
                </TabsContent>

                <TabsContent value="analytics" className="mt-0">
                    <div className="glass-panel p-12 text-center space-y-4">
                        <div className="h-20 w-20 bg-red-600/10 rounded-full flex items-center justify-center mx-auto border border-red-600/20">
                            <LayoutDashboard className="h-10 w-10 text-red-500" />
                        </div>
                        <h3 className="text-2xl font-black text-white stranger-text">Archive Unavailable</h3>
                        <p className="text-slate-500 max-w-md mx-auto font-medium">Real-time engagement scoring and participant history tracking are currently being manifested in the next void cycle.</p>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
