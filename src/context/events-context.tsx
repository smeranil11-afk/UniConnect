"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Event, EVENTS_MOCK } from "@/lib/data";

interface EventsContextType {
    events: Event[];
    addEvent: (event: Event) => Promise<void>;
    deleteEvent: (id: string) => Promise<void>;
    updateEvent: (event: Event) => Promise<void>;
    loading: boolean;
}

const EventsContext = createContext<EventsContextType | undefined>(undefined);

export function EventsProvider({ children }: { children: React.ReactNode }) {
    const [events, setEvents] = useState<Event[]>(EVENTS_MOCK);
    const [loading, setLoading] = useState(true);

    // Initial load from localStorage
    useEffect(() => {
        const storedEventsRaw = localStorage.getItem("unipulse_events");
        let finalEvents = EVENTS_MOCK;

        if (storedEventsRaw) {
            const storedEvents: Event[] = JSON.parse(storedEventsRaw);

            // Merge logic: Use mock data for events that exist in both (to get updated images/titles)
            // but keep events that ONLY exist in storage (user-added events).
            const storageOnlyEvents = storedEvents.filter(s => !EVENTS_MOCK.find(mock => mock.id === s.id));
            finalEvents = [...EVENTS_MOCK, ...storageOnlyEvents];
        }

        setEvents(finalEvents);
        localStorage.setItem("unipulse_events", JSON.stringify(finalEvents));
        setLoading(false);
    }, []);

    const addEvent = async (event: Event) => {
        setEvents((prev) => {
            const updated = [event, ...prev.filter(e => e.id !== event.id)];
            localStorage.setItem("unipulse_events", JSON.stringify(updated));
            return updated;
        });
    };

    const deleteEvent = async (id: string) => {
        setEvents((prev) => {
            const updated = prev.filter((e) => e.id !== id);
            localStorage.setItem("unipulse_events", JSON.stringify(updated));
            return updated;
        });
    };

    const updateEvent = async (updatedEvent: Event) => {
        await addEvent(updatedEvent);
    };

    return (
        <EventsContext.Provider value={{ events, addEvent, deleteEvent, updateEvent, loading }}>
            {children}
        </EventsContext.Provider>
    );
}

export function useEvents() {
    const context = useContext(EventsContext);
    if (context === undefined) {
        throw new Error("useEvents must be used within an EventsProvider");
    }
    return context;
}
