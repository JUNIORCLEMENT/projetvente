import { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ordersAPI } from '../services/api';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  // Charger le panier au démarrage
  useEffect(() => {
    loadCart();
    loadOrders();
  }, []);

  // Sauvegarder le panier à chaque modification
  useEffect(() => {
    saveCart();
  }, [cartItems]);

  const loadCart = async () => {
    try {
      const savedCart = await AsyncStorage.getItem('cart');
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
    } catch (error) {
      console.error('Erreur chargement panier:', error);
    }
  };

  const saveCart = async () => {
    try {
      await AsyncStorage.setItem('cart', JSON.stringify(cartItems));
    } catch (error) {
      console.error('Erreur sauvegarde panier:', error);
    }
  };

  const loadOrders = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      if (token) {
        const fetchedOrders = await ordersAPI.getAll();
        setOrders(fetchedOrders);
      }
    } catch (error) {
      console.error('Erreur chargement commandes:', error);
    }
  };

  const addToCart = (product) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCartItems(cartItems.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCartItems(cartItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      ));
    }
  };

  const getTotal = () => {
    return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const placeOrder = async () => {
    try {
      setLoading(true);
      
      const orderData = {
        items: cartItems.map(item => ({
          id: item.id,
          quantity: item.quantity,
          price: item.price,
          name: item.name,
        })),
        total: getTotal(),
      };

      const response = await ordersAPI.create(orderData);
      
      // Ajouter la commande à la liste locale
      const newOrder = {
        ...response.order,
        items: cartItems,
      };
      
      setOrders([newOrder, ...orders]);
      clearCart();
      
      return { success: true, order: newOrder };
    } catch (error) {
      console.error('Erreur création commande:', error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      orders,
      loading,
      addToCart,
      removeFromCart,
      updateQuantity,
      getTotal,
      clearCart,
      placeOrder,
      loadOrders,
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
