import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, KeyboardAvoidingView } from 'react-native';
import { useAuth } from '../context/AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function EditProfileScreen({ navigation }) {
    const { user, loginWithProvider } = useAuth();
    const [fullName, setFullName] = useState(user?.fullName || '');
    const [email, setEmail] = useState(user?.email || '');
    const [phone, setPhone] = useState(user?.phone || '');
    const [address, setAddress] = useState(user?.address || '');
    const [city, setCity] = useState(user?.city || '');
    const [postalCode, setPostalCode] = useState(user?.postalCode || '');

    const handleSave = async () => {
        if (!fullName) {
            Alert.alert('Erreur', 'Le nom est obligatoire');
            return;
        }

        try {
            const updatedUser = {
                ...user,
                fullName,
                email,
                phone,
                address,
                city,
                postalCode,
            };

            // Sauvegarder localement
            await AsyncStorage.setItem('user', JSON.stringify(updatedUser));

            // Mettre à jour le contexte
            await loginWithProvider(updatedUser);

            Alert.alert('Succès', 'Profil mis à jour avec succès', [
                { text: 'OK', onPress: () => navigation.goBack() }
            ]);
        } catch (error) {
            console.error('Erreur mise à jour profil:', error);
            Alert.alert('Erreur', 'Impossible de mettre à jour le profil');
        }
    };

    return (
        <KeyboardAvoidingView style={styles.container} behavior="padding">
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Text style={styles.title}>Modifier mon profil</Text>

                <View style={styles.form}>
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Nom complet *</Text>
                        <View style={styles.inputWrapper}>
                            <Text style={styles.inputIcon}>👤</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Votre nom complet"
                                value={fullName}
                                onChangeText={setFullName}
                                placeholderTextColor="#999"
                            />
                        </View>
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Email</Text>
                        <View style={styles.inputWrapper}>
                            <Text style={styles.inputIcon}>📧</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="votre@email.com"
                                value={email}
                                onChangeText={setEmail}
                                placeholderTextColor="#999"
                            />
                        </View>
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Téléphone</Text>
                        <View style={styles.inputWrapper}>
                            <Text style={styles.inputIcon}>📱</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="+33 6 12 34 56 78"
                                value={phone}
                                onChangeText={setPhone}
                                placeholderTextColor="#999"
                            />
                        </View>
                    </View>

                    <Text style={styles.sectionTitle}>Adresse de livraison</Text>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Adresse</Text>
                        <View style={styles.inputWrapper}>
                            <Text style={styles.inputIcon}>🏠</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Numéro et rue"
                                value={address}
                                onChangeText={setAddress}
                                placeholderTextColor="#999"
                            />
                        </View>
                    </View>

                    <View style={styles.row}>
                        <View style={[styles.inputGroup, styles.flex1]}>
                            <Text style={styles.label}>Code postal</Text>
                            <View style={styles.inputWrapper}>
                                <Text style={styles.inputIcon}>📮</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="75001"
                                    value={postalCode}
                                    onChangeText={setPostalCode}
                                    placeholderTextColor="#999"
                                />
                            </View>
                        </View>

                        <View style={[styles.inputGroup, styles.flex2]}>
                            <Text style={styles.label}>Ville</Text>
                            <View style={styles.inputWrapper}>
                                <Text style={styles.inputIcon}>🏙️</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Paris"
                                    value={city}
                                    onChangeText={setCity}
                                    placeholderTextColor="#999"
                                />
                            </View>
                        </View>
                    </View>

                    <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                        <Text style={styles.saveButtonText}>Enregistrer</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.cancelButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.cancelButtonText}>Annuler</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollContent: {
        flexGrow: 1,
        padding: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1a1a1a',
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 20,
        marginBottom: 16,
    },
    form: {
        width: '100%',
    },
    inputGroup: {
        marginBottom: 18,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        marginBottom: 8,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8F9FA',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E8E8E8',
        paddingHorizontal: 16,
    },
    inputIcon: {
        fontSize: 20,
        marginRight: 12,
    },
    input: {
        flex: 1,
        height: 50,
        fontSize: 15,
        color: '#333',
    },
    row: {
        flexDirection: 'row',
        gap: 12,
    },
    flex1: {
        flex: 1,
    },
    flex2: {
        flex: 2,
    },
    saveButton: {
        backgroundColor: '#4A90E2',
        height: 56,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
        shadowColor: '#4A90E2',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    saveButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    cancelButton: {
        backgroundColor: '#F8F9FA',
        height: 56,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 12,
        borderWidth: 1,
        borderColor: '#E8E8E8',
    },
    cancelButtonText: {
        color: '#666',
        fontSize: 18,
        fontWeight: '600',
    },
});
