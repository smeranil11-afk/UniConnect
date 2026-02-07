"use client";

import { useTheme } from "@/context/theme-context";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Paintbrush, RotateCcw, Save } from "lucide-react";

export function ThemeEditor() {
    const themeContext = useTheme();
    if (!themeContext) return null;

    const { theme, updateTheme } = themeContext;

    const handleChange = (key: string, value: string) => {
        updateTheme({ [key]: value });
    };

    return (
        <Card className="glass-panel">
            <CardHeader className="flex flex-row items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-red-600/10 rounded-xl flex items-center justify-center border border-red-600/20">
                        <Paintbrush className="h-5 w-5 text-red-500" />
                    </div>
                    <CardTitle className="text-xl font-black text-white stranger-text">RESONANCE TUNER</CardTitle>
                </div>
                <Button variant="ghost" className="text-[10px] font-black uppercase text-slate-500 hover:text-white" onClick={() => updateTheme({ primary: "#dc2626", background: "#050000" })}>
                    <RotateCcw className="h-3 w-3 mr-2" /> Reset Void
                </Button>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-red-500">Primary Resonance</label>
                        <div className="flex gap-3">
                            <Input
                                type="color"
                                value={theme.primary}
                                onChange={(e) => handleChange("primary", e.target.value)}
                                className="h-10 w-20 bg-white/5 border-white/10"
                            />
                            <Input
                                type="text"
                                value={theme.primary}
                                onChange={(e) => handleChange("primary", e.target.value)}
                                className="h-10 bg-white/5 border-white/10 text-white font-bold text-xs"
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-red-500">Background Depth</label>
                        <div className="flex gap-3">
                            <Input
                                type="color"
                                value={theme.background}
                                onChange={(e) => handleChange("background", e.target.value)}
                                className="h-10 w-20 bg-white/5 border-white/10"
                            />
                            <Input
                                type="text"
                                value={theme.background}
                                onChange={(e) => handleChange("background", e.target.value)}
                                className="h-10 bg-white/5 border-white/10 text-white font-bold text-xs"
                            />
                        </div>
                    </div>
                </div>

                <div className="p-4 rounded-xl border border-white/5 bg-white/5 space-y-3">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Real-time Manifestation Preview</p>
                    <div className="flex gap-3">
                        <div style={{ backgroundColor: theme.primary }} className="h-8 w-full rounded-lg shadow-lg" />
                        <div style={{ backgroundColor: theme.background }} className="h-8 w-full rounded-lg border border-white/10 shadow-lg" />
                    </div>
                </div>

                <Button className="w-full btn-primary-glow font-black uppercase tracking-widest text-xs h-12">
                    <Save className="h-4 w-4 mr-2" /> Harmonize All Microsites
                </Button>
            </CardContent>
        </Card>
    );
}
