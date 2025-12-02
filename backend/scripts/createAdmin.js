const pool = require('../config/database');
const bcrypt = require('bcryptjs');

const createAdmin = async () => {
  try {
    const email = 'admin@boutique.com';
    const password = 'admin123';
    const fullName = 'Administrateur';

    // Vérifier si l'admin existe déjà
    const existing = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    
    if (existing.rows.length > 0) {
      console.log('⚠️  Cet admin existe déjà. Mise à jour...');
      await pool.query('UPDATE users SET is_admin = TRUE WHERE email = $1', [email]);
      console.log('✅ Admin mis à jour !');
    } else {
      // Créer le nouvel admin
      const hashedPassword = await bcrypt.hash(password, 10);
      
      await pool.query(
        `INSERT INTO users (full_name, email, password, is_admin) 
         VALUES ($1, $2, $3, TRUE)`,
        [fullName, email, hashedPassword]
      );
      
      console.log('\n✅ Admin créé avec succès !');
    }

    console.log('\n📋 Identifiants Admin:');
    console.log('Email    : admin@boutique.com');
    console.log('Password : admin123');
    console.log('\n💡 Connecte-toi avec ces identifiants sur l\'app\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error);
    process.exit(1);
  }
};

createAdmin();
