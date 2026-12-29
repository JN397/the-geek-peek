import { useSearchParams } from "react-router-dom";
import eventsData from "../data/events.json";
import type { Event } from "../types/event";

const CATEGORIES = [
    { slug: 'all', label: 'ALL' },
    { slug: 'pokemon', label: 'Pokémon' },
    { slug: 'mtg', label: 'Magic: The Gathering' },
    { slug: 'one-piece', label: 'One Piece', value: 'One Piece' },
    { slug: 'tabletop', label: 'Tabletop & more' },
];

export function EventsPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const activeSlug = searchParams.get('category') || 'all';

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            
        </div>
    )
}