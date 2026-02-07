export type Category = "All" | "Technical" | "Cultural" | "Sports" | "Workshop";
export type EventStatus = "Draft" | "Published" | "Ongoing" | "Archived";
export type EventModule = "Registration" | "Schedule" | "QR_CheckIn" | "Leaderboard" | "Voting";

export interface Event {
    id: string;
    title: string;
    description: string;
    date: string;
    location: string;
    category: Category;
    image: string;
    rsvps: number;
    status: EventStatus;
    modules: EventModule[];
    organizerId: string;
}

export const CATEGORIES: Category[] = [
    "All",
    "Technical",
    "Cultural",
    "Sports",
    "Workshop",
];

export const EVENTS_MOCK: Event[] = [
    {
        "id": "1",
        "title": "AI & Robotics Summit",
        "description": "Join us for a deep dive into the future of autonomous systems and neural manifestations.",
        "date": "2024-10-15T10:00:00",
        "location": "Main Auditorium",
        "category": "Technical",
        "image": "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800",
        "rsvps": 120,
        "status": "Published",
        "modules": ["Registration", "Schedule"],
        "organizerId": "hopper@hawkins.edu"
    },
    {
        "id": "2",
        "title": "Stranger Beats Music Fest",
        "description": "80s synth-wave and visceral rhythms in the heart of the university.",
        "date": "2024-11-12T18:00:00",
        "location": "University Ground",
        "category": "Cultural",
        "image": "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800",
        "rsvps": 450,
        "status": "Published",
        "modules": ["Schedule", "Voting"],
        "organizerId": "hopper@hawkins.edu"
    },
    {
        "id": "3",
        "title": "Inter-Dep Cricket Final",
        "description": "CS vs. Mech - The ultimate showdown of physical and mental manifestation.",
        "date": "2024-05-20T14:00:00",
        "location": "Sports Complex",
        "category": "Sports",
        "image": "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=800",
        "rsvps": 85,
        "status": "Published",
        "modules": ["Leaderboard"],
        "organizerId": "hopper@hawkins.edu"
    },
    {
        "id": "4",
        "title": "Mind Flayer Design System",
        "description": "Learn to draft premium obsidian-glass interfaces with visual resonance.",
        "date": "2024-06-18T16:00:00",
        "location": "Lab 302",
        "category": "Workshop",
        "image": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
        "rsvps": 60,
        "status": "Published",
        "modules": ["Registration"],
        "organizerId": "hopper@hawkins.edu"
    },
    {
        "id": "5",
        "title": "The Upside Down Hackathon",
        "description": "48 hours of intense manifestation. Code through the night to build the next institutional protocol.",
        "date": "2024-12-05T09:00:00",
        "location": "Innovation Hub",
        "category": "Technical",
        "image": "https://images.unsplash.com/photo-1550439062-609e1530227c?auto=format&fit=crop&q=80&w=800",
        "rsvps": 200,
        "status": "Published",
        "modules": ["Registration", "Leaderboard"],
        "organizerId": "hopper@hawkins.edu"
    },
    {
        "id": "6",
        "title": "Neon Night Bazaar",
        "description": "An evening of bioluminescent artifacts, underground music, and visual resonance.",
        "date": "2024-12-20T19:00:00",
        "location": "The Quad",
        "category": "Cultural",
        "image": "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&q=80&w=800",
        "rsvps": 800,
        "status": "Published",
        "modules": ["Schedule", "Voting"],
        "organizerId": "hopper@hawkins.edu"
    },
    {
        "id": "7",
        "title": "Dimensional Tennis Open",
        "description": "Fast-paced resonance matching on the institutional courts. High energy required.",
        "date": "2025-01-10T08:00:00",
        "location": "Tennis Courts",
        "category": "Sports",
        "image": "https://images.unsplash.com/photo-1595435066359-6295f1906757?auto=format&fit=crop&q=80&w=800",
        "rsvps": 45,
        "status": "Published",
        "modules": ["Leaderboard"],
        "organizerId": "hopper@hawkins.edu"
    },
    {
        "id": "8",
        "title": "Retro-Synthesis Workshop",
        "description": "Deconstructing 80s hardware to understand modern manifestation techniques.",
        "date": "2025-01-25T14:00:00",
        "location": "Engineering Lab B",
        "category": "Workshop",
        "image": "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=800",
        "rsvps": 30,
        "status": "Published",
        "modules": ["Registration", "Schedule"],
        "organizerId": "hopper@hawkins.edu"
    },
    {
        "id": "9",
        "title": "Quantum Chess Tournament",
        "description": "Strategic manifestations where every move exists in a superposition until observed.",
        "date": "2025-02-15T10:00:00",
        "location": "Library Annex",
        "category": "Technical",
        "image": "https://images.unsplash.com/photo-1528819622765-d6bbf137f84d?auto=format&fit=crop&q=80&w=800",
        "rsvps": 64,
        "status": "Published",
        "modules": ["Leaderboard", "Registration"],
        "organizerId": "hopper@hawkins.edu"
    },
    {
        "id": "10",
        "title": "Modular Architecture Class",
        "description": "Building scalable manifestations using the blueprint of the Institutional Void.",
        "date": "2025-03-01T11:00:00",
        "location": "Architecture Hall",
        "category": "Technical",
        "image": "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&q=80&w=800",
        "rsvps": 55,
        "status": "Published",
        "modules": ["Registration"],
        "organizerId": "hopper@hawkins.edu"
    },
    {
        "id": "11",
        "title": "Cybernetic Security Lab",
        "description": "Learn to defend against high-level digital manifestations in our immersive security ritual.",
        "date": "2025-03-15T10:00:00",
        "location": "Virtual Reality Wing",
        "category": "Technical",
        "image": "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800",
        "rsvps": 88,
        "status": "Published",
        "modules": ["Registration", "Schedule"],
        "organizerId": "hopper@hawkins.edu"
    },
    {
        "id": "12",
        "title": "Neural Link Symposium",
        "description": "Exploring the boundary between human consciousness and artificial manifestations.",
        "date": "2025-03-25T14:00:00",
        "location": "Ethics Auditorium",
        "category": "Technical",
        "image": "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800",
        "rsvps": 150,
        "status": "Published",
        "modules": ["Schedule"],
        "organizerId": "hopper@hawkins.edu"
    },
    {
        "id": "13",
        "title": "Synth-Wave Gala",
        "description": "A night of high-resonance music and bioluminescent fashion in the Hawkins Ballroom.",
        "date": "2025-04-05T20:00:00",
        "location": "Hawkins Grand Ballroom",
        "category": "Cultural",
        "image": "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800",
        "rsvps": 500,
        "status": "Published",
        "modules": ["Voting", "Schedule"],
        "organizerId": "hopper@hawkins.edu"
    },
    {
        "id": "14",
        "title": "Obsidian Poetry Slam",
        "description": "Visceral rhythms and dark verses echoing through the Institutional Void.",
        "date": "2025-04-12T19:00:00",
        "location": "The Cellar",
        "category": "Cultural",
        "image": "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800",
        "rsvps": 120,
        "status": "Published",
        "modules": ["Voting"],
        "organizerId": "hopper@hawkins.edu"
    },
    {
        "id": "15",
        "title": "Midnight E-Sports Finals",
        "description": "The ultimate manifestation of digital skill. Witness the crowning of the institutional champion.",
        "date": "2025-04-20T22:00:00",
        "location": "Cyber Arena",
        "category": "Sports",
        "image": "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
        "rsvps": 350,
        "status": "Published",
        "modules": ["Leaderboard", "Registration"],
        "organizerId": "hopper@hawkins.edu"
    },
    {
        "id": "16",
        "title": "Gravity Basketball League",
        "description": "High-intensity athletics meeting futuristic manifestations on the neon courts.",
        "date": "2025-05-02T16:00:00",
        "location": "Outdoor Arena 1",
        "category": "Sports",
        "image": "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=800",
        "rsvps": 200,
        "status": "Published",
        "modules": ["Schedule", "Leaderboard"],
        "organizerId": "hopper@hawkins.edu"
    },
    {
        "id": "17",
        "title": "Bioluminescent Bio-Hacking",
        "description": "A hands-on workshop manifestations with living glow-cultures and organic circuits.",
        "date": "2025-05-15T11:00:00",
        "location": "Bio-Lab 4",
        "category": "Workshop",
        "image": "https://images.unsplash.com/photo-1532187863486-abf51ad990c0?auto=format&fit=crop&q=80&w=800",
        "rsvps": 25,
        "status": "Published",
        "modules": ["Registration"],
        "organizerId": "hopper@hawkins.edu"
    },
    {
        "id": "18",
        "title": "Glassmorphic UI Design",
        "description": "Crafting the visual resonance of the future using premium transparency and light shaders.",
        "date": "2025-05-25T13:00:00",
        "location": "Design Studio C",
        "category": "Workshop",
        "image": "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=800",
        "rsvps": 40,
        "status": "Published",
        "modules": ["Registration", "Schedule"],
        "organizerId": "hopper@hawkins.edu"
    },
    {
        "id": "19",
        "title": "Underground Film Festival",
        "description": "A curated collection of visual manifestations from the cinematic fringes.",
        "date": "2025-06-05T18:00:00",
        "location": "Indie Theater",
        "category": "Cultural",
        "image": "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=800",
        "rsvps": 180,
        "status": "Published",
        "modules": ["Voting", "Schedule"],
        "organizerId": "hopper@hawkins.edu"
    },
    {
        "id": "20",
        "title": "Hyper-Speed Track Meet",
        "description": "Pushing the limits of physical manifestation on the kinetic-energy track.",
        "date": "2025-06-15T08:00:00",
        "location": "Stadium Wing B",
        "category": "Sports",
        "image": "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=800",
        "rsvps": 100,
        "status": "Published",
        "modules": ["Leaderboard"],
        "organizerId": "hopper@hawkins.edu"
    }
];
