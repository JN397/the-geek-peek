import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import productsData from "../data/products.json";
import type { Product } from "../types/product";
import { ProductCard } from "../components/ui/ProductCard";

const CATEGORIES = [
    { slug: 'all', label: 'ALL', value: 'all' },
    { slug: 'pokemon', label: 'Pokémon', value: 'Pokémon' },
    { slug: 'mtg', label: 'Magic: The Gathering', value: 'Magic The Gathering' },
    { slug: 'one-piece', label: 'One Piece', value: 'One Piece' },
    { slug: 'tabletop', label: 'Tabletop & more', value: 'Tabletop & more' },
];

export function ShopPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [searchQuery, setSearchQuery] = useState('');
    const activeSlug = searchParams.get('category') || 'all';
    const selectedCategory = CATEGORIES.find((c) => c.slug === activeSlug) || CATEGORIES[0];
    const filteredProducts = (productsData as Product[]).filter((product) => {
        const matchesCategory = selectedCategory.value === 'all' || product.category === selectedCategory.value;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || product.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch
    })
    
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <p className="text-xs font-ui uppercase tracking-wider text-highlight">The Catalog</p>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-ink">Shop the catalog</h1>
            <p className="text-sm text-muted">Showing {filteredProducts.length} items</p>
            <div className="flex flex-wrap items-center gap-2">
                {CATEGORIES.map((cat) => (
                <button key={cat.slug} onClick={() => setSearchParams(cat.slug === 'all' ? {} : { category: cat.slug })}
                className={`px-4 py-2 rounded-full text-xs font-ui transition cursor-pointer ${cat.slug === selectedCategory.slug ? 'bg-mint text-mint-text font-semibold' : 'bg-surface border border-line text-muted hover:text-ink'}`}>
                    {cat.label}
                </button>
                ))}
            </div>
            <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} 
            className="w-full md:w-72 bg-surface border border-line rounded-xl px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-highlight transition" 
            placeholder="Search cards & items..." 
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
            </div>
        </div>
        
    )
}