import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import productsData  from '../data/products.json';
import type { Product } from '../types/product';
import { useCart } from '../context/CartContext';

export function ProductDetailPage() {
    const { id } = useParams();
    const product = (productsData as Product[]).find((p) => p.id === id);

    if(!product) {
        return (
            <div>
                <p>Product not found</p>
                <Link to="/shop">Back to Shop</Link>
            </div>
        )
    }

    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useCart();

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Link to="/shop">Back to Shop</Link>
            <img src={product.image} alt={product.name} />
            <h1>{product.name}</h1>
            <p>{product.category}</p>
            <p>${product.price.toFixed(2)}</p>
            <p>In stock: {product.stock}</p>
            <p>{product.description}</p>
            <div>
                <button onClick={() => setQuantity((q) => Math.max(1, q -1))}>-</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}>+</button>
                <button 
                disabled={product.stock === 0}
                onClick={() => {
                    for (let i = 0; i < quantity; i++) addToCart(product);
                }}
                >
                    Add to Cart
                </button>
            </div>
        </div>
    )
}