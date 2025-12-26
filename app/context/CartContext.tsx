'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CartItem } from '../types';

interface CartContextType {
    cart: CartItem[];
    addToCart: (item: CartItem) => void;
    removeFromCart: (productId: string, variantName: string) => void;
    updateQuantity: (productId: string, variantName: string, quantity: number) => void;
    clearCart: () => void;
    totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [cart, setCart] = useState<CartItem[]>([]);

    // Load from localStorage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem('frozen-food-cart');
        if (savedCart) {
            try {
                setCart(JSON.parse(savedCart));
            } catch (e) {
                console.error('Failed to parse cart', e);
            }
        }
    }, []);

    // Save to localStorage on change
    useEffect(() => {
        localStorage.setItem('frozen-food-cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (item: CartItem) => {
        setCart((prev) => {
            const existingIndex = prev.findIndex(
                (i) => i.productId === item.productId && i.variantName === item.variantName
            );
            if (existingIndex > -1) {
                const newCart = [...prev];
                newCart[existingIndex].quantity += item.quantity;
                return newCart;
            }
            return [...prev, item];
        });
    };

    const removeFromCart = (productId: string, variantName: string) => {
        setCart((prev) => prev.filter((i) => !(i.productId === productId && i.variantName === variantName)));
    };

    const updateQuantity = (productId: string, variantName: string, quantity: number) => {
        if (quantity < 1) {
            removeFromCart(productId, variantName);
            return;
        }
        setCart((prev) =>
            prev.map((i) =>
                i.productId === productId && i.variantName === variantName ? { ...i, quantity } : i
            )
        );
    };

    const clearCart = () => setCart([]);

    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, totalPrice }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
