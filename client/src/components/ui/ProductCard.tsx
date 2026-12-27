import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import type { Product } from "../../types/product";
import { useCart } from "../../context/CartContext";

interface ProductCardProps { product: Product; }

export const ProductCard = ({ product }:
    ProductCardProps) => {
        const { addToCart } = useCart();
        return <Link to={'/product/' + product.id} className="group bg-surface border border-line rounded-2xl overflow-hidden flex flex-col justify-between transition hover:-translate-y-1">
            <section>
                <div className="aspect-4/3 bg-surface-hover overflow-hidden relative">
                    <img src={product.image} alt={product.name}  className="w-full h-full object-contain p-3 group-hover:scale-105 transition duration-300"/>
                    <span className="absolute top-3 left-3 bg-lavender text-lavender-text text-xs font-ui font-semibold px-2.5 py-1 rounded-full">{product.category}</span>
                </div>
            </section>
            
            <section>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <h3 className="font-display font-bold text-base text-ink line-clamp-1">{product.name}</h3>
                    <p className="text-xs font-ui text-muted mt-1 line-clamp-2">{product.description}</p>
                    <div className="flex items-center justify-between pt-3 border-t border-line">
                        <span className="font-display font-bold text-lg text-ink">${product.price.toFixed(2)}</span>
                        <button type="button" 
                        disabled={product.stock === 0} 
                        className="bg-mint text-mint-text font-ui font-semibold text-xs px-3.5 py-2 rounded-lg hover:opacity-90 transition inline-flex items-center gap-1.5 cursor-pointer 
                        disabled:opacity-50 disabled:cursor-not-allowed" onClick={(e) => { e.preventDefault(); e.stopPropagation(); addToCart(product); }}>
                            <ShoppingBag className="w-3.5 h-3.5" /> {product.stock === 0 ? 'Sold out' : 'Add'}
                        </button>
                    </div>
                </div>
            </section>
        </Link>
    };