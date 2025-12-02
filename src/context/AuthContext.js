import { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Charger l'utilisateur au démarrage
  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const userData = await AsyncStorage.getItem('user');
      
      if (token && userData) {
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.error('Erreur chargement utilisateur:', error);
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      console.log('Tentative inscription avec:', userData);
      const response = await authAPI.register(userData);
      console.log('Réponse inscription:', response);
      
      // Sauvegarder le token et l'utilisateur
      await AsyncStorage.setItem('token', response.token);
      await AsyncStorage.setItem('user', JSON.stringify(response.user));
      
      setUser(response.user);
      return { success: true };
    } catch (error) {
      console.error('Erreur inscription complète:', error);
      return { success: false, error: error.message || 'Erreur lors de l\'inscription' };
    }
  };

  const login = async (identifier, password) => {
    try {
      const response = await authAPI.login({ identifier, password });
      
      console.log('Utilisateur connecté:', response.user);
      
      // Sauvegarder le token et l'utilisateur
      await AsyncStorage.setItem('token', response.token);
      await AsyncStorage.setItem('user', JSON.stringify(response.user));
      
      setUser(response.user);
      return { success: true };
    } catch (error) {
      console.error('Erreur connexion:', error);
      return { success: false, error: error.message };
    }
  };

  const loginWithProvider = async (userData) => {
    // Pour Apple et Google, on set directement l'utilisateur
    setUser(userData);
    return { success: true };
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('user');
      setUser(null);
    } catch (error) {
      console.error('Erreur déconnexion:', error);
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      register,
      login,
      loginWithProvider,
      logout,
      isAuthenticated: !!user,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
