const createTables = require('../config/createTables');
const pool = require('../config/database');

const setup = async () => {
  console.log('🔧 Configuration de la base de données...\n');

  try {
    // Créer les tables
    await createTables();

    // Insérer des produits de test
    const checkProducts = await pool.query('SELECT COUNT(*) FROM products');
    
    if (checkProducts.rows[0].count === '0') {
      console.log('📦 Insertion des produits de test...');
      
      await pool.query(`
        INSERT INTO products (name, description, price, category, image, stock) VALUES
        ('T-shirt Classique', 'T-shirt en coton de qualité supérieure, confortable et durable.', 29.99, 'Vêtements', 'https://via.placeholder.com/300x300/4A90E2/ffffff?text=T-shirt', 50),
        ('Jean Slim', 'Jean slim moderne avec coupe ajustée et tissu extensible.', 59.99, 'Vêtements', 'https://via.placeholder.com/300x300/7B68EE/ffffff?text=Jean', 30),
        ('Baskets Sport', 'Baskets légères et confortables pour le sport et le quotidien.', 89.99, 'Chaussures', 'https://via.placeholder.com/300x300/50C878/ffffff?text=Baskets', 40),
        ('Sac à Dos', 'Sac à dos spacieux avec compartiment pour ordinateur portable.', 49.99, 'Accessoires', 'https://via.placeholder.com/300x300/FF6347/ffffff?text=Sac', 25),
        ('Montre Élégante', 'Montre élégante avec bracelet en cuir véritable.', 129.99, 'Accessoires', 'https://via.placeholder.com/300x300/FFD700/ffffff?text=Montre', 15),
        ('Veste en Cuir', 'Veste en cuir authentique, style intemporel.', 199.99, 'Vêtements', 'https://via.placeholder.com/300x300/8B4513/ffffff?text=Veste', 10)
      `);
      
      console.log('✅ Produits de test insérés');
    }

    console.log('\n✅ Configuration terminée avec succès !');
    console.log('\n📝 Prochaines étapes :');
    console.log('1. Vérifiez le fichier .env avec vos identifiants PostgreSQL');
    console.log('2. Lancez le serveur : npm run dev');
    console.log('3. Testez l\'API : http://localhost:3000\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur lors de la configuration:', error);
    process.exit(1);
  }
};

setup();
