import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { CartItem } from '../types/cart';
import type { Product } from '../types/product';

interface CartContextType {
    cartItems: CartItem[];
    addToCart: (item: Product) => void;
    removeFromCart: (itemId: string) => void;
    clearCart: () => void;
    isDrawerOpen: boolean;
    openDrawer: () => void;
    closeDrawer: () => void;
    toggleDrawer: () => void;
    updateQuantity: (itemId: string, quantity: number) => void;
    totalItems: number;
    subtotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
        const [cartItems, setCartItems] = useState<CartItem[]>(() => {
            try {
                const savedCart = localStorage.getItem('geekpeek_cart');
                return savedCart ? JSON.parse(savedCart) : [];
            } catch {
                return [];
            }
        });
            
        const [isDrawerOpen, setIsDrawerOpen] = useState(false);

        useEffect(() => {
            localStorage.setItem('geekpeek_cart', JSON.stringify(cartItems));
        }, [cartItems]);

        const toggleDrawer = () => {
            setIsDrawerOpen((prev) => !prev)
        }

        const openDrawer = () => {
            setIsDrawerOpen(true);
        }

        const closeDrawer = () => {
            setIsDrawerOpen(false);
        }

        const addToCart = (item: Product) => {
            setCartItems((prev) => {
                const existingItem = prev.find((i) => i.id === item.id);
                if (existingItem) {
                    return prev.map((i) => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
                } else {
                    return [...prev, { ...item, quantity: 1 }];
                }
            })
            setIsDrawerOpen(true);
        }

        const removeFromCart = (itemId: string) => {
            setCartItems((prev) => prev.filter((item) => item.id !== itemId));
        }

        const updateQuantity = (itemId: string, quantity: number) => {
            if (quantity < 1) {
                removeFromCart(itemId);
            } else {
                setCartItems((prev) => prev.map((item) => item.id === itemId ? { ...item, quantity } : item));
            }
        }

        const clearCart = () => {
                setCartItems([]);
            }
            const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
            const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

        return (
            <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, isDrawerOpen, openDrawer, closeDrawer, toggleDrawer, updateQuantity, totalItems, subtotal }}>
                {children}
            </CartContext.Provider>
        );
}

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}