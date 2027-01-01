import { useSearchParams } from "react-router-dom";
import eventsData from "../data/events.json";
import type { Event } from "../types/event";

const CATEGORIES = [
    { slug: 'all', label: 'ALL' },
    { slug: 'pokemon', label: 'Pokémon' },
    { slug: 'mtg', label: 'Magic: The Gathering' },
    { slug: 'one-piece', label: 'One Piece' },
    { slug: 'tabletop', label: 'Tabletop & more' },
];

export function EventsPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const activeSlug = searchParams.get('category') || 'all';
    const filteredEvents = (eventsData as Event[]).filter((event) => {
        if (activeSlug === 'all') {
            return true
        } else {
            return event.game === activeSlug
        }
    })

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1>This Week's Events</h1>
            <div className="flex flex-wrap items-center gap-2">
                {CATEGORIES.map((cat) => (
                <button key={cat.slug} onClick={() => setSearchParams(cat.slug === 'all' ? {} : { category: cat.slug })}
                className={`px-4 py-2 rounded-full text-xs font-ui transition cursor-pointer ${cat.slug === activeSlug ? 'bg-mint text-mint-text font-semibold' : 'bg-surface border border-line text-muted hover:text-ink'}`}>
                    {cat.label}
                </button>
                ))}
            </div>
            {filteredEvents.length === 0 ? (<p>No events scheduled for this category this week.</p>) : (<div>{filteredEvents.map((event) => (
                <div key={event.id}>
                    <h2>{event.title}</h2>
                    <p>{event.date} • {event.time}</p>
                    <p>{event.entryFee ? `$${event.entryFee} entry` : 'Free'}</p>
                    <p>{event.description}</p>
                    {event.registrationNote && <p>{event.registrationNote}</p>}
                </div>
            ))}</div>) }
        </div>
    )
}