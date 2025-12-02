import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View, ActivityIndicator } from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import CartScreen from '../screens/CartScreen';
import OrdersScreen from '../screens/OrdersScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import ProfileScreen from '../screens/ProfileScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import AdminScreen from '../screens/AdminScreen';
import ManageProductsScreen from '../screens/ManageProductsScreen';
import ManageOrdersScreen from '../screens/ManageOrdersScreen';
import ManageUsersScreen from '../screens/ManageUsersScreen';
import AddProductScreen from '../screens/AddProductScreen';
import OrderChatScreen from '../screens/OrderChatScreen';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Boutique' }}
      />
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{ title: 'Détails' }}
      />
    </Stack.Navigator>
  );
}

function OrdersStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="OrdersList"
        component={OrdersScreen}
        options={{ title: 'Mes Commandes' }}
      />
      <Stack.Screen
        name="OrderChat"
        component={OrderChatScreen}
        options={{ title: 'Discussion' }}
      />
    </Stack.Navigator>
  );
}

function ProfileStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ProfileMain"
        component={ProfileScreen}
        options={{ title: 'Mon Profil' }}
      />
      <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
        options={{ title: 'Modifier le profil' }}
      />
      <Stack.Screen
        name="Admin"
        component={AdminScreen}
        options={{ title: 'Administration' }}
      />
      <Stack.Screen
        name="ManageProducts"
        component={ManageProductsScreen}
        options={{ title: 'Gérer les produits' }}
      />
      <Stack.Screen
        name="ManageOrders"
        component={ManageOrdersScreen}
        options={{ title: 'Gérer les commandes' }}
      />
      <Stack.Screen
        name="ManageUsers"
        component={ManageUsersScreen}
        options={{ title: 'Gérer les utilisateurs' }}
      />
      <Stack.Screen
        name="AddProduct"
        component={AddProductScreen}
        options={{ title: 'Ajouter un produit' }}
      />
      <Stack.Screen
        name="EditProduct"
        component={AddProductScreen}
        options={{ title: 'Modifier le produit' }}
      />
      <Stack.Screen
        name="OrderChat"
        component={OrderChatScreen}
        options={{ title: 'Discussion' }}
      />
    </Stack.Navigator>
  );
}

// Navigation pour les UTILISATEURS normaux
function UserTabNavigator() {
  const { cartItems } = useCart();
  const { totalUnread } = useNotifications();
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#4A90E2',
        tabBarInactiveTintColor: '#666',
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={{
          headerShown: false,
          tabBarLabel: 'Accueil',
          tabBarIcon: () => <Text>🏠</Text>,
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          title: 'Panier',
          tabBarLabel: 'Panier',
          tabBarIcon: () => <Text>🛒</Text>,
          ...(cartCount > 0 && { tabBarBadge: cartCount }),
        }}
      />
      <Tab.Screen
        name="Orders"
        component={OrdersStack}
        options={{
          headerShown: false,
          tabBarLabel: 'Commandes',
          tabBarIcon: () => <Text>📦</Text>,
          ...(totalUnread > 0 && { tabBarBadge: totalUnread }),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStack}
        options={{
          headerShown: false,
          tabBarLabel: 'Profil',
          tabBarIcon: () => <Text>👤</Text>,
        }}
      />
    </Tab.Navigator>
  );
}

// Stack pour la gestion des produits admin
function AdminProductsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ManageProductsList"
        component={ManageProductsScreen}
        options={{ title: 'Mes Produits' }}
      />
      <Stack.Screen
        name="AddProduct"
        component={AddProductScreen}
        options={{ title: 'Ajouter un produit' }}
      />
      <Stack.Screen
        name="EditProduct"
        component={AddProductScreen}
        options={{ title: 'Modifier le produit' }}
      />
    </Stack.Navigator>
  );
}

// Stack pour les commandes admin
function AdminOrdersStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ManageOrdersList"
        component={ManageOrdersScreen}
        options={{ title: 'Toutes les Commandes' }}
      />
      <Stack.Screen
        name="OrderChat"
        component={OrderChatScreen}
        options={{ title: 'Discussion Client' }}
      />
    </Stack.Navigator>
  );
}

// Navigation pour les ADMINS
function AdminTabNavigator() {
  const { totalUnread } = useNotifications();

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#FF6B35',
        tabBarInactiveTintColor: '#666',
      }}
    >
      <Tab.Screen
        name="ProductsTab"
        component={AdminProductsStack}
        options={{
          headerShown: false,
          tabBarLabel: 'Produits',
          tabBarIcon: () => <Text>📦</Text>,
        }}
      />
      <Tab.Screen
        name="OrdersTab"
        component={AdminOrdersStack}
        options={{
          headerShown: false,
          tabBarLabel: 'Commandes',
          tabBarIcon: () => <Text>🛒</Text>,
          ...(totalUnread > 0 && { tabBarBadge: totalUnread }),
        }}
      />
      <Tab.Screen
        name="UsersTab"
        component={ManageUsersScreen}
        options={{
          title: 'Utilisateurs',
          tabBarLabel: 'Clients',
          tabBarIcon: () => <Text>👥</Text>,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStack}
        options={{
          headerShown: false,
          tabBarLabel: 'Profil',
          tabBarIcon: () => <Text>👤</Text>,
        }}
      />
    </Tab.Navigator>
  );
}

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
}

// Composant de chargement
const LoadingScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <ActivityIndicator size="large" />
  </View>
);

export default function AppNavigator() {
  const { user, isAuthenticated, isLoading } = useAuth();
  
  // Afficher un écran de chargement pendant la vérification de l'authentification
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  // S'assurer que isAuthenticated est bien un booléen
  const isUserAuthenticated = Boolean(isAuthenticated);

  // Choisir la navigation selon le rôle
  const getNavigator = () => {
    if (!isUserAuthenticated) return <AuthStack />;
    return user?.isAdmin ? <AdminTabNavigator /> : <UserTabNavigator />;
  };

  return (
    <NavigationContainer>
      {getNavigator()}
    </NavigationContainer>
  );
}
