import { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, RefreshControl } from 'react-native';
import { adminAPI } from '../services/api';
import { useFocusEffect } from '@react-navigation/native';
import { useNotifications } from '../context/NotificationContext';

export default function ManageOrdersScreen({ navigation }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { getUnreadCount, markAsRead } = useNotifications();

  // Recharger les commandes à chaque fois que l'écran est affiché
  useFocusEffect(
    useCallback(() => {
      loadOrders();
      
      // Recharger automatiquement toutes les 5 secondes
      const interval = setInterval(loadOrders, 5000);
      return () => clearInterval(interval);
    }, [])
  );

  const loadOrders = async () => {
    try {
      if (!refreshing) setLoading(true);
      const data = await adminAPI.getAllOrders();
      setOrders(data);
    } catch (error) {
      console.error('Erreur chargement commandes:', error);
      if (!refreshing) {
        Alert.alert('Erreur', 'Impossible de charger les commandes');
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadOrders();
  };

  const updateStatus = async (orderId, newStatus) => {
    try {
      const updatedOrder = orders.find(o => o.id === orderId);
      
      await adminAPI.updateOrderStatus(orderId, newStatus);
      
      // Mettre à jour localement
      setOrders(orders.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      ));
      
      // Ouvrir automatiquement le chat après validation
      Alert.alert(
        'Succès', 
        'Statut mis à jour ! Voulez-vous discuter avec le client ?',
        [
          { text: 'Plus tard', style: 'cancel' },
          { 
            text: '💬 Discuter', 
            onPress: () => navigation.navigate('OrderChat', { order: { ...updatedOrder, status: newStatus } })
          }
        ]
      );
    } catch (error) {
      console.error('Erreur mise à jour statut:', error);
      Alert.alert('Erreur', error.message || 'Impossible de mettre à jour le statut');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'en_preparation': return '#FFA500';
      case 'expediee': return '#4A90E2';
      case 'livree': return '#50C878';
      case 'annulee': return '#ff4444';
      default: return '#999';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'en_preparation': return 'En préparation';
      case 'expediee': return 'Expédiée';
      case 'livree': return 'Livrée';
      case 'annulee': return 'Annulée';
      default: return status;
    }
  };

  const handleOpenChat = (order) => {
    markAsRead(order.id);
    navigation.navigate('OrderChat', { order });
  };

  const renderOrder = ({ item }) => {
    const unreadCount = getUnreadCount(item.id);
    
    return (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <View>
          <Text style={styles.orderId}>Commande #{item.id}</Text>
          <Text style={styles.userName}>{item.user_name}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
          <Text style={styles.statusText}>{getStatusText(item.status)}</Text>
        </View>
      </View>

      <View style={styles.orderItems}>
        {item.items?.map((product, index) => (
          <Text key={index} style={styles.orderItem}>
            {product.quantity}x {product.product_name}
          </Text>
        ))}
      </View>

      <View style={styles.orderFooter}>
        <Text style={styles.orderTotal}>
          {item.total ? parseFloat(item.total).toLocaleString('fr-FR') : '0'} FCFA
        </Text>
        
        <View style={styles.statusButtons}>
          <TouchableOpacity
            style={[styles.statusButton, { backgroundColor: '#9B59B6' }]}
            onPress={() => handleOpenChat(item)}
          >
            {unreadCount > 0 && (
              <View style={styles.notificationBadge}>
                <Text style={styles.notificationText}>{unreadCount}</Text>
              </View>
            )}
            <Text style={styles.statusButtonText}>💬</Text>
          </TouchableOpacity>
          
          {item.status === 'en_preparation' && (
            <TouchableOpacity
              style={[styles.statusButton, { backgroundColor: '#4A90E2' }]}
              onPress={() => updateStatus(item.id, 'expediee')}
            >
              <Text style={styles.statusButtonText}>Expédier</Text>
            </TouchableOpacity>
          )}
          {item.status === 'expediee' && (
            <TouchableOpacity
              style={[styles.statusButton, { backgroundColor: '#50C878' }]}
              onPress={() => updateStatus(item.id, 'livree')}
            >
              <Text style={styles.statusButtonText}>Livrer</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
    );
  };

  if (loading && !refreshing) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF6B35" />
        <Text style={styles.loadingText}>Chargement des commandes...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>🛒 Toutes les Commandes</Text>
          <Text style={styles.headerSubtitle}>{orders.length} commande(s)</Text>
        </View>
        <TouchableOpacity 
          style={styles.refreshButton}
          onPress={onRefresh}
        >
          <Text style={styles.refreshIcon}>🔄</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={orders}
        renderItem={renderOrder}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={onRefresh}
            colors={['#FF6B35']}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🛒</Text>
            <Text style={styles.emptyText}>Aucune commande</Text>
            <Text style={styles.emptySubtext}>Les commandes apparaîtront ici automatiquement</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  refreshButton: {
    width: 44,
    height: 44,
    backgroundColor: '#FF6B35',
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  refreshIcon: {
    fontSize: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  list: {
    padding: 16,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
  },
  orderCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  orderId: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  userName: {
    fontSize: 14,
    color: '#666',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  orderItems: {
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  orderItem: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderTotal: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4A90E2',
  },
  statusButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  statusButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    position: 'relative',
  },
  statusButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  notificationBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#ff4444',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
    zIndex: 10,
  },
  notificationText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },

});
