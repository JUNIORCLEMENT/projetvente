const pool = require('../config/database');

const makeAdmin = async () => {
  try {
    // Afficher tous les utilisateurs
    const users = await pool.query('SELECT id, full_name, email, username, is_admin FROM users');
    
    console.log('\n📋 Liste des utilisateurs:\n');
    users.rows.forEach(user => {
      console.log(`ID: ${user.id} | ${user.full_name} | ${user.email || user.username} | Admin: ${user.is_admin ? '✅' : '❌'}`);
    });

    // Demander quel utilisateur rendre admin
    console.log('\n💡 Pour rendre un utilisateur admin, exécutez:');
    console.log('node scripts/makeAdmin.js <email_ou_id>\n');

    // Si un argument est fourni
    const identifier = process.argv[2];
    if (identifier) {
      const result = await pool.query(
        'UPDATE users SET is_admin = TRUE WHERE email = $1 OR username = $1 OR id::text = $1 RETURNING *',
        [identifier]
      );

      if (result.rows.length > 0) {
        console.log(`✅ ${result.rows[0].full_name} est maintenant admin!`);
      } else {
        console.log('❌ Utilisateur non trouvé');
      }
    }

    process.exit(0);
  } catch (error) {
    console.error('Erreur:', error);
    process.exit(1);
  }
};

makeAdmin();
