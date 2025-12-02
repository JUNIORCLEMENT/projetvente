import { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useAuth } from '../context/AuthContext';
import PhoneInput from 'react-native-phone-number-input';
import * as AppleAuthentication from 'expo-apple-authentication';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authAPI } from '../services/api';

export default function RegisterScreen({ navigation }) {
  const [registrationType, setRegistrationType] = useState('email');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phoneValue, setPhoneValue] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const phoneInput = useRef(null);
  const { register, loginWithProvider } = useAuth();

  // Connexion avec Apple
  const handleAppleSignIn = async () => {
    try {
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });

      // Envoyer au backend
      try {
        const response = await authAPI.loginWithApple({
          identityToken: credential.user,
          fullName: credential.fullName
            ? `${credential.fullName.givenName || ''} ${credential.fullName.familyName || ''}`.trim()
            : 'Utilisateur Apple',
          email: credential.email,
        });

        // Sauvegarder le token
        await AsyncStorage.setItem('token', response.token);
        await AsyncStorage.setItem('user', JSON.stringify(response.user));

        // Créer l'utilisateur localement
        const userData = {
          id: response.user.id,
          fullName: response.user.fullName,
          email: response.user.email,
          username: response.user.username,
          phone: response.user.phone,
          createdAt: new Date().toISOString(),
        };

        register(userData);
        Alert.alert('Succès', 'Connexion Apple réussie !');
      } catch (apiError) {
        console.error('Erreur API:', apiError);
        Alert.alert('Erreur', 'Vérifiez que le backend est démarré sur http://192.168.1.135:3000');
      }
    } catch (error) {
      if (error.code === 'ERR_CANCELED') {
        return;
      }
      console.error('Erreur Apple:', error);
      Alert.alert('Erreur', 'Impossible de se connecter avec Apple');
    }
  };

  // Connexion avec Google (simulée pour l'instant)
  const handleGoogleSignIn = async () => {
    Alert.alert(
      'Google Sign-In',
      'La connexion Google nécessite une configuration supplémentaire avec Google Cloud Console. Voulez-vous continuer avec l\'inscription classique ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Inscription classique', onPress: () => { } }
      ]
    );
  };

  const handleRegister = async () => {
    if (!fullName || !password || !confirmPassword) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires');
      return;
    }

    if (registrationType === 'email' && !email) {
      Alert.alert('Erreur', 'Veuillez entrer votre email');
      return;
    }

    if (registrationType === 'username' && !username) {
      Alert.alert('Erreur', 'Veuillez entrer un identifiant');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Erreur', 'Le mot de passe doit contenir au moins 6 caractères');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Erreur', 'Les mots de passe ne correspondent pas');
      return;
    }

    if (registrationType === 'email' && !email.includes('@')) {
      Alert.alert('Erreur', 'Email invalide');
      return;
    }

    const userData = {
      fullName,
      email: registrationType === 'email' ? email : '',
      username: registrationType === 'username' ? username : '',
      password,
      phone: phoneValue,
    };

    // Appeler l'API backend
    const result = await register(userData);
    
    if (result.success) {
      Alert.alert('Succès', 'Compte créé avec succès !');
      // L'utilisateur est déjà connecté automatiquement
    } else {
      Alert.alert('Erreur', result.error || 'Cet email ou identifiant existe déjà');
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>✨</Text>
          </View>
          <Text style={styles.title}>Créer un compte</Text>
          <Text style={styles.subtitle}>Rejoignez notre communauté</Text>
        </View>

        {Platform.OS === 'ios' && (
          <View style={styles.quickSignupContainer}>
            <AppleAuthentication.AppleAuthenticationButton
              buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_UP}
              buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.BLACK}
              cornerRadius={12}
              style={styles.appleButton}
              onPress={handleAppleSignIn}
            />
          </View>
        )}

        <TouchableOpacity
          style={styles.googleButton}
          onPress={handleGoogleSignIn}
        >
          <Text style={styles.googleButtonIcon}>🔵</Text>
          <Text style={styles.googleButtonText}>Continuer avec Google</Text>
        </TouchableOpacity>

        <View style={styles.dividerContainer}>
          <View style={styles.divider} />
          <Text style={styles.dividerText}>OU</Text>
          <View style={styles.divider} />
        </View>

        <View style={styles.typeSelector}>
          <TouchableOpacity
            style={[styles.typeButton, registrationType === 'email' && styles.typeButtonActive]}
            onPress={() => setRegistrationType('email')}
          >
            <Text style={styles.typeIcon}>📧</Text>
            <Text style={[styles.typeButtonText, registrationType === 'email' && styles.typeButtonTextActive]}>
              Email
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.typeButton, registrationType === 'username' && styles.typeButtonActive]}
            onPress={() => setRegistrationType('username')}
          >
            <Text style={styles.typeIcon}>👤</Text>
            <Text style={[styles.typeButtonText, registrationType === 'username' && styles.typeButtonTextActive]}>
              Identifiant
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nom complet *</Text>
            <View style={styles.inputWrapper}>
              <Text style={styles.inputIcon}>👨</Text>
              <TextInput
                style={styles.input}
                placeholder="Votre nom complet"
                value={fullName}
                onChangeText={setFullName}
                placeholderTextColor="#999"
              />
            </View>
          </View>

          {registrationType === 'email' ? (
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email *</Text>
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
          ) : (
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Identifiant *</Text>
              <View style={styles.inputWrapper}>
                <Text style={styles.inputIcon}>@</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Votre identifiant"
                  value={username}
                  onChangeText={setUsername}
                  placeholderTextColor="#999"
                />
              </View>
            </View>
          )}

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Téléphone (optionnel)</Text>
            <PhoneInput
              ref={phoneInput}
              defaultValue={phoneValue}
              defaultCode="FR"
              layout="first"
              onChangeFormattedText={(text) => setPhoneValue(text)}
              containerStyle={styles.phoneContainer}
              textContainerStyle={styles.phoneTextContainer}
              textInputStyle={styles.phoneInput}
              codeTextStyle={styles.phoneCode}
              flagButtonStyle={styles.flagButton}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Mot de passe *</Text>
            <View style={styles.inputWrapper}>
              <Text style={styles.inputIcon}>🔒</Text>
              <TextInput
                style={styles.input}
                placeholder="Min. 6 caractères"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                placeholderTextColor="#999"
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Text style={styles.eyeIcon}>{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Confirmer le mot de passe *</Text>
            <View style={styles.inputWrapper}>
              <Text style={styles.inputIcon}>🔒</Text>
              <TextInput
                style={styles.input}
                placeholder="Confirmez votre mot de passe"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showConfirmPassword}
                placeholderTextColor="#999"
              />
              <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                <Text style={styles.eyeIcon}>{showConfirmPassword ? '👁️' : '👁️‍🗨️'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
            <Text style={styles.registerButtonText}>S'inscrire</Text>
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Déjà un compte ? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.footerLink}>Se connecter</Text>
            </TouchableOpacity>
          </View>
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
    paddingTop: 50,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#F0F7FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  icon: {
    fontSize: 35,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    color: '#666',
  },
  quickSignupContainer: {
    marginBottom: 12,
  },
  appleButton: {
    width: '100%',
    height: 50,
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8F9FA',
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    marginBottom: 20,
  },
  googleButtonIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  googleButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#E8E8E8',
  },
  dividerText: {
    paddingHorizontal: 16,
    fontSize: 13,
    color: '#999',
    fontWeight: '500',
  },
  typeSelector: {
    flexDirection: 'row',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 4,
    marginBottom: 24,
  },
  typeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 10,
  },
  typeButtonActive: {
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  typeIcon: {
    fontSize: 18,
    marginRight: 6,
  },
  typeButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#666',
  },
  typeButtonTextActive: {
    color: '#4A90E2',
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
  eyeIcon: {
    fontSize: 20,
  },
  phoneContainer: {
    width: '100%',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  phoneTextContainer: {
    backgroundColor: 'transparent',
    paddingVertical: 0,
  },
  phoneInput: {
    fontSize: 15,
    color: '#333',
    height: 50,
  },
  phoneCode: {
    fontSize: 15,
    color: '#333',
  },
  flagButton: {
    width: 80,
  },
  registerButton: {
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
  registerButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    fontSize: 15,
    color: '#666',
  },
  footerLink: {
    fontSize: 15,
    color: '#4A90E2',
    fontWeight: 'bold',
  },
});
