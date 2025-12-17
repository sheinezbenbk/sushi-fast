import React, { createContext, useContext, useState, useEffect } from 'react';

const Detail = createContext();

export const useCart = () => {
    return useContext(Detail);
};

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const savedOrders = localStorage.getItem('orders');
        if (savedOrders) {
            setOrders(JSON.parse(savedOrders));
        }
    }, []);

    const saveOrders = (newOrders) => {
        localStorage.setItem('orders', JSON.stringify(newOrders));
        setOrders(newOrders);
    };

    const addToCart = (item) => {
        setCartItems(prev => {
            const existing = prev.find(cartItem => cartItem.id === item.id);
            if (existing) {
                return prev.map(cartItem =>
                    cartItem.id === item.id
                        ? { ...cartItem, quantity: cartItem.quantity + 1 }
                        : cartItem
                );
            } else {
                return [...prev, { ...item, quantity: 1 }];
            }
        });
    };

    const removeFromCart = (id) => {
        setCartItems(prev => prev.filter(item => item.id !== id));
    };

    const updateQuantity = (id, quantity) => {
        if (quantity <= 0) {
            removeFromCart(id);
        } else {
            setCartItems(prev => prev.map(item =>
                item.id === id ? { ...item, quantity } : item
            ));
        }
    };

    const getTotal = () => {
        return cartItems.reduce((total, item) => total + item.prix * item.quantity, 0);
    };

    const getItemCount = () => {
        return cartItems.reduce((count, item) => count + item.quantity, 0);
    };

    const placeOrder = () => {
        if (cartItems.length === 0) return null;
        const orderNumber = 'CMD-' + Date.now();
        const order = {
            id: orderNumber,
            items: [...cartItems],
            total: getTotal(),
            date: new Date().toISOString()
        };
        const newOrders = [...orders, order];
        saveOrders(newOrders);
        setCartItems([]);
        return orderNumber;
    };

    return (
        <Detail.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQuantity,
            getTotal,
            getItemCount,
            placeOrder,
            orders
        }}>
            {children}
        </Detail.Provider>
    );
};