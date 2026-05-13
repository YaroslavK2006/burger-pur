import { useState, useEffect, useCallback } from 'react';
import { useNotification } from '../context/NotificationContext'; 

const useCart = () => {
  const { showNotification } = useNotification(); 

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cart')) || [];
    } catch {
      return [];
    }
  });

  const persistAndNotify = useCallback((nextCart) => {
    try {
      localStorage.setItem('cart', JSON.stringify(nextCart));
    } catch (e) {
      console.error('Failed to write cart to localStorage', e);
    }
    window.dispatchEvent(new Event('cartUpdated'));
  }, []);

  useEffect(() => {
    const handleStorage = () => {
      try {
        const updatedCart = JSON.parse(localStorage.getItem('cart')) || [];
        setCart(updatedCart);
      } catch {
        setCart([]);
      }
    };

    window.addEventListener('storage', handleStorage);      
    window.addEventListener('cartUpdated', handleStorage);  

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('cartUpdated', handleStorage);
    };
  }, []);

  const addToCart = (product) => {
    if (!product?.id_dishes) return;
    setCart(prev => {
      const updated = [...prev];
      const idx = updated.findIndex(item => item.id_dishes === product.id_dishes);

      if (idx >= 0) {
        updated[idx] = { ...updated[idx], quantity: (updated[idx].quantity || 0) + 1 };
      } else {
        updated.push({
          ...product,
          quantity: 1,
          price: product.price || 0
        });
      }

      persistAndNotify(updated);
      showNotification(`${product.name} добавлен в корзину`, 'success');
      return updated;
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => {
      const productToRemove = prev.find(item => item.id_dishes === productId);
      const updated = prev.filter(item => item.id_dishes !== productId);
      
      persistAndNotify(updated);
      if (productToRemove) {
        showNotification(`${productToRemove.name} удален из корзины`, 'info');
      }
      
      return updated;
    });
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    setCart(prev => {
      const updated = prev.map(item =>
        item.id_dishes === productId ? { ...item, quantity: newQuantity } : item
      );
      persistAndNotify(updated);
      return updated;
    });
  };

  const clearCart = () => {
    setCart([]);
    persistAndNotify([]);
    showNotification('Корзина очищена', 'info');
  };

  const updateCart = (newCart) => {
    setCart(newCart);
    persistAndNotify(newCart);
  };

  const cartCount = cart.reduce((total, item) => total + (Number(item.quantity) || 0), 0);

  const cartTotal = cart.reduce(
    (total, item) => total + (Number(item.price) || 0) * (Number(item.quantity) || 0),
    0
  ).toFixed(2);

  const getProductQuantity = (productId) => {
    const item = cart.find(item => item.id_dishes === productId);
    return item ? item.quantity : 0;
  };
  
  const refetch = () => {
    try {
      const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
      setCart(savedCart);
    } catch {
      setCart([]);
    }
  };

  return {
    cart,
    cartCount,
    cartTotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    updateCart,
    getProductQuantity,
    refetch
  };
};

export default useCart;