import { View, Text, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function ProfileScreen({ navigation }) {
    const { user, logout } = useAuth();

    const handleLogout = () => {
        Alert.alert(
            'Déconnexion',
            'Êtes-vous sûr de vouloir vous déconnecter ?',
            [
                { text: 'Annuler', style: 'cancel' },
                { text: 'Déconnexion', style: 'destructive', onPress: logout },
            ]
        );
    };

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <View style={[styles.header, user?.isAdmin && styles.headerAdmin]}>
                {user?.isAdmin && (
                    <TouchableOpacity 
                        style={styles.headerLogoutButton}
                        onPress={handleLogout}
                    >
                        <Text style={styles.headerLogoutText}>🚪</Text>
                    </TouchableOpacity>
                )}
                <View style={[styles.avatar, user?.isAdmin && styles.avatarAdmin]}>
                    <Text style={styles.avatarText}>
                        {user?.fullName?.charAt(0).toUpperCase()}
                    </Text>
                </View>
                <Text style={styles.name}>{user?.fullName}</Text>
                {user?.email && <Text style={styles.email}>{user.email}</Text>}
                {user?.username && <Text style={styles.username}>@{user.username}</Text>}
                {user?.isAdmin && (
                    <View style={styles.adminBadge}>
                        <Text style={styles.adminBadgeText}>👑 ADMINISTRATEUR</Text>
                    </View>
                )}
            </View>

            <View style={styles.infoSection}>
                <View style={styles.infoCard}>
                    <Text style={styles.infoLabel}>Nom complet</Text>
                    <Text style={styles.infoValue}>{user?.fullName}</Text>
                </View>

                {user?.email && (
                    <View style={styles.infoCard}>
                        <Text style={styles.infoLabel}>Email</Text>
                        <Text style={styles.infoValue}>{user.email}</Text>
                    </View>
                )}

                {user?.username && (
                    <View style={styles.infoCard}>
                        <Text style={styles.infoLabel}>Identifiant</Text>
                        <Text style={styles.infoValue}>{user.username}</Text>
                    </View>
                )}

                {user?.phone && (
                    <View style={styles.infoCard}>
                        <Text style={styles.infoLabel}>Téléphone</Text>
                        <Text style={styles.infoValue}>{user.phone}</Text>
                    </View>
                )}

                <View style={styles.infoCard}>
                    <Text style={styles.infoLabel}>Membre depuis</Text>
                    <Text style={styles.infoValue}>
                        {new Date(user?.createdAt).toLocaleDateString('fr-FR')}
                    </Text>
                </View>
            </View>

            {user?.isAdmin && (
                <View style={styles.adminSection}>
                    <Text style={styles.sectionTitle}>⚡ Accès Administrateur</Text>
                    <TouchableOpacity 
                        style={styles.adminButton} 
                        onPress={() => navigation.navigate('Admin')}
                    >
                        <Text style={styles.adminIcon}>🔧</Text>
                        <View style={styles.adminButtonContent}>
                            <Text style={styles.adminButtonTitle}>Tableau de bord Admin</Text>
                            <Text style={styles.adminButtonSubtitle}>Gérer la boutique</Text>
                        </View>
                        <Text style={styles.adminButtonArrow}>›</Text>
                    </TouchableOpacity>
                </View>
            )}

            <TouchableOpacity 
                style={styles.editButton} 
                onPress={() => navigation.navigate('EditProfile')}
            >
                <Text style={styles.editButtonText}>Modifier mon profil</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                <Text style={styles.logoutButtonText}>🚪 Se déconnecter</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        backgroundColor: '#4A90E2',
        padding: 32,
        alignItems: 'center',
        position: 'relative',
    },
    headerAdmin: {
        backgroundColor: '#FF6B35',
    },
    headerLogoutButton: {
        position: 'absolute',
        top: 40,
        right: 20,
        width: 44,
        height: 44,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
    headerLogoutText: {
        fontSize: 24,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatarAdmin: {
        borderWidth: 3,
        borderColor: '#FFD700',
    },
    adminBadge: {
        backgroundColor: 'rgba(255, 215, 0, 0.3)',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        marginTop: 12,
        borderWidth: 2,
        borderColor: '#FFD700',
    },
    adminBadgeText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: 'bold',
    },
    avatarText: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#4A90E2',
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 4,
    },
    email: {
        fontSize: 16,
        color: 'rgba(255, 255, 255, 0.9)',
    },
    username: {
        fontSize: 16,
        color: 'rgba(255, 255, 255, 0.9)',
    },
    infoSection: {
        padding: 16,
    },
    infoCard: {
        backgroundColor: 'white',
        padding: 16,
        borderRadius: 8,
        marginBottom: 12,
    },
    infoLabel: {
        fontSize: 12,
        color: '#666',
        marginBottom: 4,
    },
    infoValue: {
        fontSize: 16,
        color: '#333',
        fontWeight: '600',
    },
    adminSection: {
        margin: 16,
        marginBottom: 8,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 12,
    },
    adminButton: {
        backgroundColor: '#FF6B35',
        padding: 20,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#FF6B35',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    adminIcon: {
        fontSize: 32,
        marginRight: 16,
    },
    adminButtonContent: {
        flex: 1,
    },
    adminButtonTitle: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    adminButtonSubtitle: {
        color: 'rgba(255, 255, 255, 0.9)',
        fontSize: 14,
    },
    adminButtonArrow: {
        color: 'white',
        fontSize: 28,
        fontWeight: 'bold',
    },
    editButton: {
        backgroundColor: '#4A90E2',
        marginHorizontal: 16,
        marginBottom: 8,
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    editButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    logoutButton: {
        backgroundColor: '#ff4444',
        marginHorizontal: 16,
        marginTop: 8,
        marginBottom: 32,
        padding: 18,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: '#ff4444',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    logoutButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
