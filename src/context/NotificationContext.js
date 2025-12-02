import { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [unreadMessages, setUnreadMessages] = useState({});
  const [totalUnread, setTotalUnread] = useState(0);

  // Calculer le total de messages non lus
  useEffect(() => {
    const total = Object.values(unreadMessages).reduce((sum, count) => sum + count, 0);
    setTotalUnread(total);
  }, [unreadMessages]);

  // Ajouter un message non lu pour une commande
  const addUnreadMessage = (orderId) => {
    setUnreadMessages(prev => ({
      ...prev,
      [orderId]: (prev[orderId] || 0) + 1
    }));
  };

  // Marquer les messages d'une commande comme lus
  const markAsRead = (orderId) => {
    setUnreadMessages(prev => {
      const newUnread = { ...prev };
      delete newUnread[orderId];
      return newUnread;
    });
  };

  // Obtenir le nombre de messages non lus pour une commande
  const getUnreadCount = (orderId) => {
    return unreadMessages[orderId] || 0;
  };

  return (
    <NotificationContext.Provider value={{
      unreadMessages,
      totalUnread,
      addUnreadMessage,
      markAsRead,
      getUnreadCount,
    }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => useContext(NotificationContext);
