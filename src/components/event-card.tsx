"use client";

import { useState } from "react";
import { Event } from "@/lib/data";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CalendarDays, MapPin, Users, Trash2, Edit3, Save, X } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

import { useAuth } from "@/context/auth-context";
import { useEvents } from "@/context/events-context";

import Link from "next/link";
import Image from "next/image";
import { Input } from "@/components/ui/input";

interface EventCardProps {
    event: Event;
}

export function EventCard({ event }: EventCardProps) {
    const { user } = useAuth();
    const { deleteEvent, updateEvent } = useEvents();

    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState({ ...event });
    const [rsvps, setRsvps] = useState(event.rsvps);
    const [hasRsvped, setHasRsvped] = useState(false);

    const isOrganizer = user?.role === "organizer";

    const handleRsvp = () => {
        if (isOrganizer) return;
        if (hasRsvped) {
            setRsvps((prev) => prev - 1);
            setHasRsvped(false);
        } else {
            setRsvps((prev) => prev + 1);
            setHasRsvped(true);
        }
    };

    const handleUpdate = async () => {
        await updateEvent(editData);
        setIsEditing(false);
    };

    const formattedDate = new Date(event.date).toLocaleDateString("en-US", {
        month: "short", day: "numeric", hour: "numeric", minute: "numeric",
    });

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="group"
        >
            <Card className="overflow-hidden border-none shadow-2xl transition-all duration-500 glass-panel group-hover:shadow-blue-500/10">
                <div className="relative h-56 w-full overflow-hidden bg-black/40 flex items-center justify-center">
                    <img
                        src={event.image || "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800"}
                        alt={event.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        onError={(e) => {
                            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800";
                        }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <Badge className="absolute top-4 right-4 bg-red-600 text-white shadow-lg border-none">
                        {event.category}
                    </Badge>

                    {isOrganizer && !isEditing && (
                        <div className="absolute top-4 left-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <Button size="icon" variant="secondary" className="h-8 w-8 rounded-full bg-black/50 text-white border-white/10" onClick={() => setIsEditing(true)}>
                                <Edit3 className="h-4 w-4" />
                            </Button>
                            <Button size="icon" variant="destructive" className="h-8 w-8 rounded-full bg-red-600 text-white" onClick={async () => await deleteEvent(event.id)}>
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    )}
                </div>

                <CardHeader className="p-6">
                    {isEditing ? (
                        <Input
                            value={editData.title}
                            onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                            className="text-lg font-bold bg-white/5 border-white/10 text-white"
                        />
                    ) : (
                        <h3 className="text-2xl font-bold tracking-tight text-white group-hover:text-red-500 transition-colors">
                            {event.title}
                        </h3>
                    )}

                    {isEditing ? (
                        <Input
                            value={editData.description}
                            onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                            className="mt-2 text-sm bg-white/5 border-white/10 text-white"
                        />
                    ) : (
                        <p className="text-sm text-slate-400 line-clamp-2 mt-2 leading-relaxed">
                            {event.description}
                        </p>
                    )}
                </CardHeader>

                <CardContent className="p-6 pt-0 space-y-4">
                    <div className="flex flex-wrap gap-2 pb-2">
                        <Badge variant="outline" className={cn(
                            "text-[10px] font-black uppercase tracking-widest border-red-600/30",
                            event.status === "Published" ? "text-green-500" : "text-red-500 animate-pulse"
                        )}>
                            ● {event.status}
                        </Badge>
                        {event.modules.map(module => (
                            <Badge key={module} variant="secondary" className="text-[10px] font-black bg-white/5 text-slate-400 border-none uppercase tracking-tighter">
                                {module.replace('_', ' ')}
                            </Badge>
                        ))}
                    </div>

                    <div className="flex items-center gap-3 text-sm font-medium text-slate-300">
                        <CalendarDays className="h-4 w-4 text-red-500" />
                        {isEditing ? (
                            <Input type="datetime-local" value={editData.date} onChange={(e) => setEditData({ ...editData, date: e.target.value })} className="h-8 text-xs bg-white/5 border-white/10" />
                        ) : (
                            <span>{formattedDate}</span>
                        )}
                    </div>
                    <div className="flex items-center gap-3 text-sm font-medium text-slate-300">
                        <MapPin className="h-4 w-4 text-red-500" />
                        {isEditing ? (
                            <Input value={editData.location} onChange={(e) => setEditData({ ...editData, location: e.target.value })} className="h-8 text-xs bg-white/5 border-white/10" />
                        ) : (
                            <span>{event.location}</span>
                        )}
                    </div>
                    {!isEditing && (
                        <div className="flex items-center gap-3 text-sm font-medium text-slate-300">
                            <Users className="h-4 w-4 text-red-500" />
                            <span className="text-slate-300"><span className="text-red-500 font-bold">{rsvps}</span> participants</span>
                        </div>
                    )}
                </CardContent>

                <CardFooter className="p-6 pt-0">
                    {isEditing ? (
                        <div className="flex gap-2 w-full">
                            <Button className="flex-1 gap-2 btn-primary-glow" onClick={handleUpdate}>
                                <Save className="h-4 w-4" /> Save
                            </Button>
                            <Button variant="outline" size="icon" className="border-white/10 text-white hover:bg-white/5" onClick={() => setIsEditing(false)}>
                                <X className="h-4 w-4" />
                            </Button>
                        </div>
                    ) : (
                        <Link href={`/events/${event.id}`} className="w-full">
                            <Button
                                className="w-full h-11 btn-primary-glow font-black uppercase tracking-widest text-[10px]"
                            >
                                ENTER PORTAL
                            </Button>
                        </Link>
                    )}
                </CardFooter>
            </Card>
        </motion.div>
    );
}
