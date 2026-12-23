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
        </div>
    )
}