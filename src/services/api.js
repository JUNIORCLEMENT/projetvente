import AsyncStorage from '@react-native-async-storage/async-storage';

// Utilise l'adresse IP de ton ordinateur au lieu de localhost
const API_URL = 'http://192.168.1.135:3000/api';

// Fonction helper pour les requêtes
const request = async (endpoint, options = {}) => {
  try {
    const token = await AsyncStorage.getItem('token');
    
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    console.log(`Requête vers: ${API_URL}${endpoint}`);
    
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    // Vérifier si la réponse est du JSON
    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      const text = await response.text();
      console.error('Réponse non-JSON:', text.substring(0, 200));
      throw new Error('Le serveur ne répond pas correctement. Vérifiez que le backend est démarré.');
    }

    const data = await response.json();
    console.log('Réponse API:', data);

    if (!response.ok) {
      throw new Error(data.error || 'Une erreur est survenue');
    }

    return data;
  } catch (error) {
    console.error('Erreur requête API:', error);
    
    // Messages d'erreur plus clairs
    if (error.message.includes('Network request failed')) {
      throw new Error('Impossible de contacter le serveur. Vérifiez votre connexion et que le backend est démarré.');
    }
    
    if (error.message.includes('JSON Parse error')) {
      throw new Error('Le serveur ne répond pas correctement. Vérifiez que le backend est démarré sur http://192.168.1.135:3000');
    }
    
    throw error;
  }
};

// API Auth
export const authAPI = {
  register: (userData) => request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),

  login: (credentials) => request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),

  loginWithApple: (appleData) => request('/auth/apple', {
    method: 'POST',
    body: JSON.stringify(appleData),
  }),

  loginWithGoogle: (googleData) => request('/auth/google', {
    method: 'POST',
    body: JSON.stringify(googleData),
  }),
};

// API Products
export const productsAPI = {
  getAll: () => request('/products'),
  getById: (id) => request(`/products/${id}`),
};

// API Admin
export const adminAPI = {
  // Produits
  createProduct: (productData) => request('/admin/products', {
    method: 'POST',
    body: JSON.stringify(productData),
  }),

  updateProduct: (id, productData) => request(`/admin/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(productData),
  }),

  deleteProduct: (id) => request(`/admin/products/${id}`, {
    method: 'DELETE',
  }),

  // Upload image
  uploadImage: async (imageUri) => {
    try {
      const token = await AsyncStorage.getItem('token');
      
      const formData = new FormData();
      formData.append('image', {
        uri: imageUri,
        type: 'image/jpeg',
        name: 'product.jpg',
      });

      const response = await fetch(`${API_URL}/admin/upload`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Erreur upload');
      }

      return data.imageUrl;
    } catch (error) {
      console.error('Erreur upload image:', error);
      throw error;
    }
  },

  // Commandes
  getAllOrders: () => request('/admin/orders'),
  
  updateOrderStatus: (orderId, status) => request(`/orders/${orderId}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  }),

  // Utilisateurs
  getAllUsers: () => request('/admin/users'),
  
  toggleUserAdmin: (userId, isAdmin) => request(`/admin/users/${userId}/admin`, {
    method: 'PATCH',
    body: JSON.stringify({ isAdmin }),
  }),

  deleteUser: (userId) => request(`/admin/users/${userId}`, {
    method: 'DELETE',
  }),

  // Stats
  getStats: () => request('/admin/stats'),
};

// API Orders
export const ordersAPI = {
  create: (orderData) => request('/orders', {
    method: 'POST',
    body: JSON.stringify(orderData),
  }),

  getAll: () => request('/orders'),
};
