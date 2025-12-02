# 🔧 Guide Admin

## Comment rendre un utilisateur Admin

### Méthode 1 : Avec le script Node.js

```bash
cd backend
node scripts/makeAdmin.js
```

Cela affichera tous les utilisateurs. Ensuite :

```bash
node scripts/makeAdmin.js ton@email.com
```

### Méthode 2 : Directement dans PostgreSQL

```bash
psql -U postgres -d ecommerce_db
```

Puis :

```sql
-- Voir tous les utilisateurs
SELECT id, full_name, email, username, is_admin FROM users;

-- Rendre un utilisateur admin
UPDATE users SET is_admin = TRUE WHERE email = 'ton@email.com';

-- Vérifier
SELECT full_name, email, is_admin FROM users WHERE email = 'ton@email.com';

-- Quitter
\q
```

### Méthode 3 : Via l'API (pour tester)

```bash
# Créer un utilisateur admin directement
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Admin Test",
    "email": "admin@test.com",
    "password": "admin123"
  }'

# Puis le rendre admin
psql -U postgres -d ecommerce_db -c "UPDATE users SET is_admin = TRUE WHERE email = 'admin@test.com';"
```

## Accéder à l'interface Admin

1. Connecte-toi avec un compte admin
2. Va dans l'onglet **Profil** (👤)
3. Tu verras le bouton **"🔧 Administration"** en orange
4. Clique dessus pour accéder au dashboard

## Fonctionnalités Admin

- 📊 Dashboard avec statistiques
- 📦 Gérer les produits (CRUD)
- 🛒 Gérer les commandes
- 💬 Discuter avec les clients
- 📈 Voir les revenus totaux
