import { X, Trash2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export function CartDrawer() {
    const {
        isDrawerOpen,
        closeDrawer,
        cartItems,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItems,
        subtotal,
    } = useCart()

    if (!isDrawerOpen) {
        return null;
    }
    return (
        <div className='fixed inset-0 z-50 flex justify-end'>
            <div className='fixed inset-0 bg-black/50' onClick={closeDrawer} />
                <div className='relative z-10 w-full max-w-md bg-surface h-full p-6 flex flex-col justify-between'>
                    <h2>Your Cart ({totalItems})</h2>
                    <button onClick={closeDrawer}><X /></button>
                    <div className='flex-1 overflow-y-auto'>
                        {cartItems.length === 0 ? <p>Your cart is empty.</p> : cartItems.map((item) => {
                            return (
                                <div key={item.id}>
                                    <p>{item.name}</p>
                                    <p>${item.price.toFixed(2)}</p>
                                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                    <button onClick={() => removeFromCart(item.id)}><Trash2 /></button>
                                </div>
                            )
                            
                        })}
                    </div>
                    <div>
                        <p>Subtotal: ${subtotal.toFixed(2)}</p>
                        <button onClick={clearCart}>Clear Cart</button>
                        <button>Checkout</button>
                    </div>
                </div>
        </div>
    )
};