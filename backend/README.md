# Backend E-commerce API

Backend Node.js + Express + PostgreSQL pour l'application e-commerce.

## 📋 Prérequis

- Node.js (v14 ou supérieur)
- PostgreSQL (v12 ou supérieur)
- npm ou yarn

## 🚀 Installation

### 1. Installer PostgreSQL

**Windows :**
- Téléchargez PostgreSQL depuis https://www.postgresql.org/download/windows/
- Installez-le et notez le mot de passe que vous définissez pour l'utilisateur `postgres`

**Vérifier l'installation :**
```bash
psql --version
```

### 2. Créer la base de données

Ouvrez le terminal PostgreSQL (psql) :
```bash
psql -U postgres
```

Créez la base de données :
```sql
CREATE DATABASE ecommerce_db;
\q
```

### 3. Configurer les variables d'environnement

Modifiez le fichier `.env` avec vos informations :
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ecommerce_db
DB_USER=postgres
DB_PASSWORD=votre_mot_de_passe_postgresql
PORT=3000
JWT_SECRET=changez_ce_secret_en_production
```

### 4. Installer les dépendances

```bash
npm install
```

### 5. Créer les tables et insérer les données de test

```bash
npm run setup
```

### 6. Démarrer le serveur

**Mode développement (avec auto-reload) :**
```bash
npm run dev
```

**Mode production :**
```bash
npm start
```

Le serveur démarre sur http://localhost:3000

## 📡 API Endpoints

### Authentification

**Inscription**
```
POST /api/auth/register
Body: {
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+33612345678"
}
```

**Connexion**
```
POST /api/auth/login
Body: {
  "identifier": "john@example.com",
  "password": "password123"
}
```

### Produits

**Liste des produits**
```
GET /api/products
```

**Détails d'un produit**
```
GET /api/products/:id
```

### Commandes (nécessite authentification)

**Créer une commande**
```
POST /api/orders
Headers: { "Authorization": "Bearer TOKEN" }
Body: {
  "items": [
    { "id": 1, "quantity": 2, "price": 29.99 }
  ],
  "total": 59.98
}
```

**Liste des commandes**
```
GET /api/orders
Headers: { "Authorization": "Bearer TOKEN" }
```

## 🗄️ Structure de la base de données

### Table `users`
- id, full_name, email, username, password, phone, provider, created_at

### Table `products`
- id, name, description, price, category, image, stock, created_at

### Table `orders`
- id, user_id, total, status, created_at

### Table `order_items`
- id, order_id, product_id, quantity, price

## 🔧 Commandes utiles

```bash
# Démarrer en mode dev
npm run dev

# Réinitialiser la base de données
npm run setup

# Voir les logs PostgreSQL
# Windows: Vérifiez dans les Services Windows
```

## 📝 Prochaines étapes

1. Connecter le frontend React Native à cette API
2. Ajouter l'authentification Apple/Google
3. Ajouter la gestion des images (upload)
4. Ajouter les paiements (Stripe)
