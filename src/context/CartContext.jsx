import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';

export const DELIVERY_CITIES = [
  { id: 'erbil', fee: 3000 },
  { id: 'sulaymaniyah', fee: 5000 },
  { id: 'duhok', fee: 5000 },
];

export const PAYMENT_METHODS = ['fib', 'fastpay', 'cod'];
export const CONTACT_WAYS = ['whatsapp', 'viber'];
export const ORDER_STATUS_STEPS = ['confirmed', 'preparing', 'out_for_delivery', 'delivered'];

const ORDERS_STORAGE_KEY = 'vera_luxury_orders';
const ORDER_SEQ_STORAGE_KEY = 'vera_luxury_order_seq';

export function getOrderStatus(createdAt) {
  const elapsedMs = Date.now() - new Date(createdAt).getTime();
  const minutes = elapsedMs / 60000;
  if (minutes < 10) return 'confirmed';
  if (minutes < 60) return 'preparing';
  if (minutes < 1440) return 'out_for_delivery';
  return 'delivered';
}

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState('erbil');
  const [selectedPayment, setSelectedPayment] = useState('fib');

  const [orderSequence, setOrderSequence] = useState(() => {
    try {
      const saved = Number(window.localStorage.getItem(ORDER_SEQ_STORAGE_KEY));
      if (Number.isFinite(saved) && saved >= 902) return saved;
    } catch {
      // Ignore storage access restrictions
    }
    return 902;
  });

  const [orders, setOrders] = useState(() => {
    try {
      const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage parse errors
    }
    return [];
  });

  const [orderTicket, setOrderTicket] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage write errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDER_SEQ_STORAGE_KEY, String(orderSequence));
    } catch {
      // Ignore storage write errors
    }
  }, [orderSequence]);

  const openCart = () => {
    setIsOrdersOpen(false);
    setIsOpen(true);
  };

  const closeCart = () => setIsOpen(false);

  const openOrders = () => {
    setIsOpen(false);
    setIsOrdersOpen(true);
  };

  const closeOrders = () => setIsOrdersOpen(false);

  const addToCart = (product, { color, size, quantity = 1 } = {}) => {
    const chosenColor = color || product.colors[0];
    const chosenSize = size || product.sizes[0];
    const key = `${product.id}__${chosenColor}__${chosenSize}`;

    setOrderTicket(null);
    setItems((prev) => {
      const existing = prev.find((entry) => entry.key === key);
      if (existing) {
        return prev.map((entry) =>
          entry.key === key
            ? { ...entry, quantity: entry.quantity + quantity }
            : entry
        );
      }
      return [
        ...prev,
        {
          key,
          product,
          color: chosenColor,
          size: chosenSize,
          quantity,
        },
      ];
    });
  };

  const updateQuantity = (key, delta) => {
    setItems((prev) =>
      prev
        .map((entry) =>
          entry.key === key
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const removeItem = (key) => {
    setItems((prev) => prev.filter((entry) => entry.key !== key));
  };

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  const deliveryFee = useMemo(() => {
    if (items.length === 0) return 0;
    const cityObj = DELIVERY_CITIES.find((c) => c.id === selectedCity);
    return cityObj ? cityObj.fee : 3000;
  }, [items.length, selectedCity]);

  const grandTotal = subtotal + deliveryFee;

  const confirmOrder = (customerDetails = {}) => {
    if (items.length === 0) return;
    const ticketId = `#VR-${orderSequence}`;
    const newRecord = {
      ticketId,
      city: selectedCity,
      payment: selectedPayment,
      customer: {
        fullName: (customerDetails.fullName || '').trim(),
        phone: (customerDetails.phone || '').trim(),
        address: (customerDetails.address || '').trim(),
        contactWay: customerDetails.contactWay || 'whatsapp',
      },
      items: items.map((entry) => ({
        key: entry.key,
        productId: entry.product.id,
        name: entry.product.name,
        image: entry.product.image,
        price: entry.product.price,
        color: entry.color,
        size: entry.size,
        quantity: entry.quantity,
      })),
      subtotal,
      deliveryFee,
      grandTotal,
      createdAt: new Date().toISOString(),
    };

    setOrders((prev) => [newRecord, ...prev]);
    setOrderTicket(newRecord);
    setOrderSequence((n) => n + 1);
    setItems([]);
  };

  const dismissTicket = () => {
    setOrderTicket(null);
    setIsOpen(false);
  };

  const reorderFromOrder = (order) => {
    if (!order || !Array.isArray(order.items)) return;
    order.items.forEach((savedItem) => {
      const product = PRODUCTS.find((p) => p.id === savedItem.productId);
      if (product) {
        addToCart(product, {
          color: savedItem.color,
          size: savedItem.size,
          quantity: savedItem.quantity,
        });
      }
    });
    if (order.city) setSelectedCity(order.city);
    if (order.payment) setSelectedPayment(order.payment);
    setIsOrdersOpen(false);
    setIsOpen(true);
  };

  const value = {
    items,
    isOpen,
    openCart,
    closeCart,
    isOrdersOpen,
    openOrders,
    closeOrders,
    orders,
    addToCart,
    updateQuantity,
    removeItem,
    selectedCity,
    setSelectedCity,
    selectedPayment,
    setSelectedPayment,
    itemCount,
    subtotal,
    deliveryFee,
    grandTotal,
    orderTicket,
    confirmOrder,
    dismissTicket,
    reorderFromOrder,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
