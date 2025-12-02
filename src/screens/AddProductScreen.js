import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, KeyboardAvoidingView, Image, ActivityIndicator } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { adminAPI } from '../services/api';

export default function AddProductScreen({ navigation, route }) {
    const product = route.params?.product;
    const isEdit = !!product;

    const [name, setName] = useState(product?.name || '');
    const [description, setDescription] = useState(product?.description || '');
    const [price, setPrice] = useState(product?.price?.toString() || '');
    const [category, setCategory] = useState(product?.category || '');
    const [image, setImage] = useState(product?.image || '');
    const [stock, setStock] = useState(product?.stock?.toString() || '0');
    const [uploading, setUploading] = useState(false);
    const [saving, setSaving] = useState(false);

    const pickImage = async () => {
        try {
            const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

            if (status !== 'granted') {
                Alert.alert('Permission refusée', 'Nous avons besoin de votre permission pour accéder aux photos');
                return;
            }

            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ['images'],
                allowsEditing: true,
                aspect: [1, 1],
                quality: 0.8,
            });

            if (!result.canceled) {
                setUploading(true);
                try {
                    // Upload l'image vers le serveur
                    const imageUrl = await adminAPI.uploadImage(result.assets[0].uri);
                    setImage(imageUrl);
                    Alert.alert('Succès', 'Image uploadée avec succès');
                } catch (error) {
                    console.error('Erreur upload:', error);
                    Alert.alert('Erreur', 'Impossible d\'uploader l\'image');
                    // Utiliser l'image locale en cas d'erreur
                    setImage(result.assets[0].uri);
                } finally {
                    setUploading(false);
                }
            }
        } catch (error) {
            console.error('Erreur sélection image:', error);
            Alert.alert('Erreur', 'Impossible de sélectionner l\'image');
        }
    };

    const handleSave = async () => {
        if (!name || !price) {
            Alert.alert('Erreur', 'Nom et prix sont obligatoires');
            return;
        }

        try {
            setSaving(true);
            
            const productData = {
                name,
                description,
                price: parseFloat(price),
                category,
                image: image || 'https://via.placeholder.com/300x300/4A90E2/ffffff?text=Produit',
                stock: parseInt(stock) || 0,
            };

            if (isEdit) {
                await adminAPI.updateProduct(product.id, productData);
                Alert.alert('Succès', 'Produit modifié avec succès', [
                    { text: 'OK', onPress: () => navigation.goBack() }
                ]);
            } else {
                await adminAPI.createProduct(productData);
                Alert.alert('Succès', 'Produit ajouté avec succès', [
                    { text: 'OK', onPress: () => navigation.goBack() }
                ]);
            }
        } catch (error) {
            console.error('Erreur sauvegarde produit:', error);
            Alert.alert('Erreur', error.message || 'Impossible de sauvegarder le produit');
        } finally {
            setSaving(false);
        }
    };

    return (
        <KeyboardAvoidingView style={styles.container} behavior="padding">
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Text style={styles.title}>{isEdit ? 'Modifier' : 'Ajouter'} un produit</Text>

                <View style={styles.form}>
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Nom du produit *</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Ex: T-shirt Classique"
                            value={name}
                            onChangeText={setName}
                            placeholderTextColor="#999"
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Description</Text>
                        <TextInput
                            style={[styles.input, styles.textArea]}
                            placeholder="Description du produit"
                            value={description}
                            onChangeText={setDescription}
                            multiline
                            numberOfLines={4}
                            placeholderTextColor="#999"
                        />
                    </View>

                    <View style={styles.row}>
                        <View style={[styles.inputGroup, styles.flex1]}>
                            <Text style={styles.label}>Prix (FCFA) *</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="5000"
                                value={price}
                                onChangeText={setPrice}
                                keyboardType="decimal-pad"
                                placeholderTextColor="#999"
                            />
                        </View>

                        <View style={[styles.inputGroup, styles.flex1]}>
                            <Text style={styles.label}>Stock</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="10"
                                value={stock}
                                onChangeText={setStock}
                                keyboardType="number-pad"
                                placeholderTextColor="#999"
                            />
                        </View>
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Catégorie</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Ex: Vêtements"
                            value={category}
                            onChangeText={setCategory}
                            placeholderTextColor="#999"
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Image du produit</Text>
                        {image ? (
                            <View style={styles.imagePreview}>
                                <Image source={{ uri: image }} style={styles.previewImage} resizeMode="cover" />
                                <TouchableOpacity style={styles.changeImageButton} onPress={pickImage}>
                                    <Text style={styles.changeImageText}>Changer l'image</Text>
                                </TouchableOpacity>
                            </View>
                        ) : (
                            <TouchableOpacity style={styles.uploadButton} onPress={pickImage} disabled={uploading}>
                                <Text style={styles.uploadIcon}>📷</Text>
                                <Text style={styles.uploadText}>
                                    {uploading ? 'Upload en cours...' : 'Sélectionner une image'}
                                </Text>
                            </TouchableOpacity>
                        )}
                    </View>

                    <TouchableOpacity 
                        style={[styles.saveButton, (saving || uploading) && styles.saveButtonDisabled]} 
                        onPress={handleSave}
                        disabled={saving || uploading}
                    >
                        {saving ? (
                            <ActivityIndicator color="#fff" />
                        ) : (
                            <Text style={styles.saveButtonText}>
                                {isEdit ? 'Modifier' : 'Ajouter'}
                            </Text>
                        )}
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
    input: {
        backgroundColor: '#F8F9FA',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E8E8E8',
        paddingHorizontal: 16,
        height: 50,
        fontSize: 15,
        color: '#333',
    },
    textArea: {
        height: 100,
        paddingTop: 12,
        textAlignVertical: 'top',
    },
    row: {
        flexDirection: 'row',
        gap: 12,
    },
    flex1: {
        flex: 1,
    },
    uploadButton: {
        backgroundColor: '#F8F9FA',
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#E8E8E8',
        borderStyle: 'dashed',
        padding: 40,
        alignItems: 'center',
    },
    uploadIcon: {
        fontSize: 48,
        marginBottom: 12,
    },
    uploadText: {
        fontSize: 16,
        color: '#666',
        fontWeight: '600',
    },
    imagePreview: {
        alignItems: 'center',
    },
    previewImage: {
        width: '100%',
        height: 200,
        borderRadius: 12,
        marginBottom: 12,
    },
    changeImageButton: {
        backgroundColor: '#4A90E2',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 8,
    },
    changeImageText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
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
    saveButtonDisabled: {
        backgroundColor: '#ccc',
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
