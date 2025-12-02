# 🛍️ APPLICATION E-COMMERCE - REACT NATIVE

Application mobile de e-commerce avec gestion admin complète.

---

## 🚀 DÉMARRAGE RAPIDE

### ⚠️ IMPORTANT : Démarrer le Backend d'abord !

**Option 1 : Double-clic (Windows)**
```
Double-clic sur : demarrer-backend.bat
```

**Option 2 : Terminal**
```bash
cd backend
npm run dev
```

**Tu devrais voir :**
```
🚀 Serveur démarré sur http://localhost:3000
```

✅ **Le backend est prêt !**

---

### 📱 Démarrer l'Application Mobile

**Dans un autre terminal :**
```bash
npm start
```

**Puis scanne le QR code avec Expo Go**

---

## 📋 FONCTIONNALITÉS

### 👤 CÔTÉ CLIENT
- ✅ Inscription / Connexion
- ✅ Parcourir les produits
- ✅ Ajouter au panier
- ✅ Passer des commandes
- ✅ Voir ses commandes avec détails
- ✅ Discuter avec le vendeur
- ✅ Suivre le statut des commandes

### 👑 CÔTÉ ADMIN
- ✅ Dashboard avec statistiques
- ✅ Gérer les produits (ajouter, modifier, supprimer)
- ✅ Upload d'images
- ✅ Voir toutes les commandes
- ✅ Valider les commandes (Expédier → Livrer)
- ✅ Discuter avec les clients
- ✅ Voir tous les clients
- ✅ Supprimer des comptes clients
- ✅ Rechargement automatique en temps réel

---

## 🔐 COMPTES DE TEST

### Admin
```
Email: admin@boutique.com
Mot de passe: admin123
```

### Client
```
Créez votre propre compte via l'inscription
```

---

## 💰 DEVISE

L'application utilise le **Franc CFA (FCFA)** comme devise.

---

## 🎨 INTERFACE

### Navigation Client
```
🏠 Accueil | 🛒 Panier | 📦 Commandes | 👤 Profil
```

### Navigation Admin
```
📦 Produits | 🛒 Commandes | 👥 Clients | 👤 Profil
```

---

## 🔧 CONFIGURATION

### 1. Backend

**Fichier : `backend/.env`**
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ecommerce_db
DB_USER=postgres
DB_PASSWORD=VotreMotDePasse
PORT=3000
JWT_SECRET=votre_secret_jwt
```

### 2. Frontend

**Fichier : `src/services/api.js`**
```javascript
const API_URL = 'http://VOTRE_IP:3000/api';
```

**Trouver votre IP :**
```bash
# Windows
ipconfig

# Mac/Linux
ifconfig
```

---

## 📦 INSTALLATION

### Prérequis
- Node.js (v14+)
- PostgreSQL (v12+)
- Expo CLI
- Expo Go (sur mobile)

### Installation Backend
```bash
cd backend
npm install
npm run setup  # Créer les tables
npm run dev    # Démarrer le serveur
```

### Installation Frontend
```bash
npm install
npm start
```

---

## 🗄️ BASE DE DONNÉES

### Créer la base de données
```sql
CREATE DATABASE ecommerce_db;
```

### Créer les tables
```bash
cd backend
npm run setup
```

---

## 📱 TESTER L'APPLICATION

### Test 1 : Backend fonctionne
```
http://localhost:3000
```
Devrait afficher : `{"message":"🚀 API E-commerce fonctionne !"}`

### Test 2 : Connexion Client
1. Ouvre l'app
2. Inscris-toi
3. Ajoute des produits au panier
4. Passe une commande

### Test 3 : Connexion Admin
1. Connecte-toi avec `admin@boutique.com`
2. Va dans "Produits" → Ajoute un produit
3. Va dans "Commandes" → Vois toutes les commandes
4. Discute avec un client

---

## 🔄 RECHARGEMENT EN TEMPS RÉEL

### Client
- Commandes rechargées à chaque ouverture
- Pull to refresh disponible

### Admin
- Commandes rechargées toutes les 5 secondes
- Bouton refresh manuel (🔄)
- Pull to refresh disponible

### Chat
- Messages rechargés toutes les 3 secondes
- Indicateur "En ligne"

---

## ❌ RÉSOLUTION DE PROBLÈMES

### Erreur : "Le serveur ne répond pas correctement"
**Solution :** Démarre le backend
```bash
cd backend
npm run dev
```

### Erreur : "Network request failed"
**Solution :** Vérifie l'adresse IP dans `src/services/api.js`

### Erreur : "Connection refused"
**Solution :** Vérifie que PostgreSQL est démarré

---

## 📚 DOCUMENTATION

- [Guide de démarrage](GUIDE_DEMARRAGE.md)
- [Démarrer le backend](DEMARRER_BACKEND.md)

---

## 🛠️ TECHNOLOGIES

### Frontend
- React Native
- Expo
- React Navigation
- AsyncStorage

### Backend
- Node.js
- Express
- PostgreSQL
- JWT
- Multer (upload)

---

## 📞 SUPPORT

Si tu rencontres des problèmes :

1. Vérifie que le backend est démarré
2. Vérifie l'adresse IP
3. Vérifie PostgreSQL
4. Regarde les logs du backend

---

## ✅ CHECKLIST AVANT DE TESTER

- [ ] PostgreSQL démarré
- [ ] Backend démarré (`npm run dev`)
- [ ] IP correcte dans `src/services/api.js`
- [ ] Même réseau WiFi
- [ ] App React Native démarrée

---

**Bon développement ! 🎉**
