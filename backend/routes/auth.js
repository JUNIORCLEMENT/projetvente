const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/database');

// Inscription
router.post('/register', async (req, res) => {
  try {
    const { fullName, email, username, password, phone } = req.body;

    // Validation
    if (!fullName || !password) {
      return res.status(400).json({ error: 'Nom et mot de passe requis' });
    }

    if (!email && !username) {
      return res.status(400).json({ error: 'Email ou identifiant requis' });
    }

    // Vérifier si l'utilisateur existe déjà
    const checkUser = await pool.query(
      'SELECT * FROM users WHERE email = $1 OR username = $2',
      [email || null, username || null]
    );

    if (checkUser.rows.length > 0) {
      return res.status(400).json({ error: 'Utilisateur déjà existant' });
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Créer l'utilisateur
    const result = await pool.query(
      `INSERT INTO users (full_name, email, username, password, phone) 
       VALUES ($1, $2, $3, $4, $5) 
       RETURNING id, full_name, email, username, phone, created_at`,
      [fullName, email || null, username || null, hashedPassword, phone || null]
    );

    const user = result.rows[0];

    // Générer le token JWT
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
      expiresIn: '7d',
    });

    res.status(201).json({
      message: 'Utilisateur créé avec succès',
      token,
      user: {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        username: user.username,
        phone: user.phone,
        isAdmin: user.is_admin || false,
      },
    });
  } catch (error) {
    console.error('Erreur inscription:', error);
    res.status(500).json({ error: 'Erreur lors de l\'inscription' });
  }
});

// Connexion
router.post('/login', async (req, res) => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({ error: 'Identifiant et mot de passe requis' });
    }

    // Chercher l'utilisateur
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1 OR username = $1',
      [identifier]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Identifiants incorrects' });
    }

    const user = result.rows[0];

    // Vérifier le mot de passe
    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(401).json({ error: 'Identifiants incorrects' });
    }

    // Générer le token JWT
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
      expiresIn: '7d',
    });

    res.json({
      message: 'Connexion réussie',
      token,
      user: {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        username: user.username,
        phone: user.phone,
        isAdmin: user.is_admin || false,
      },
    });
  } catch (error) {
    console.error('Erreur connexion:', error);
    res.status(500).json({ error: 'Erreur lors de la connexion' });
  }
});

// Connexion avec Apple
router.post('/apple', async (req, res) => {
  try {
    const { identityToken, fullName, email } = req.body;

    if (!identityToken) {
      return res.status(400).json({ error: 'Token Apple requis' });
    }

    // Vérifier si l'utilisateur existe déjà
    let result = await pool.query(
      'SELECT * FROM users WHERE apple_id = $1',
      [identityToken]
    );

    let user;

    if (result.rows.length === 0) {
      // Créer un nouvel utilisateur
      const randomPassword = await bcrypt.hash(Math.random().toString(36), 10);
      
      result = await pool.query(
        `INSERT INTO users (full_name, email, password, provider, apple_id) 
         VALUES ($1, $2, $3, $4, $5) 
         RETURNING id, full_name, email, username, phone, created_at`,
        [fullName || 'Utilisateur Apple', email, randomPassword, 'apple', identityToken]
      );
      user = result.rows[0];
    } else {
      user = result.rows[0];
    }

    // Générer le token JWT
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
      expiresIn: '7d',
    });

    res.json({
      message: 'Connexion Apple réussie',
      token,
      user: {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        username: user.username,
        phone: user.phone,
        isAdmin: user.is_admin || false,
      },
    });
  } catch (error) {
    console.error('Erreur connexion Apple:', error);
    res.status(500).json({ error: 'Erreur lors de la connexion Apple' });
  }
});

// Connexion avec Google
router.post('/google', async (req, res) => {
  try {
    const { idToken, email, name } = req.body;

    if (!idToken) {
      return res.status(400).json({ error: 'Token Google requis' });
    }

    // Vérifier si l'utilisateur existe déjà
    let result = await pool.query(
      'SELECT * FROM users WHERE google_id = $1 OR email = $2',
      [idToken, email]
    );

    let user;

    if (result.rows.length === 0) {
      // Créer un nouvel utilisateur
      const randomPassword = await bcrypt.hash(Math.random().toString(36), 10);
      
      result = await pool.query(
        `INSERT INTO users (full_name, email, password, provider, google_id) 
         VALUES ($1, $2, $3, $4, $5) 
         RETURNING id, full_name, email, username, phone, created_at`,
        [name || 'Utilisateur Google', email, randomPassword, 'google', idToken]
      );
      user = result.rows[0];
    } else {
      user = result.rows[0];
    }

    // Générer le token JWT
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
      expiresIn: '7d',
    });

    res.json({
      message: 'Connexion Google réussie',
      token,
      user: {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        username: user.username,
        phone: user.phone,
        isAdmin: user.is_admin || false,
      },
    });
  } catch (error) {
    console.error('Erreur connexion Google:', error);
    res.status(500).json({ error: 'Erreur lors de la connexion Google' });
  }
});

module.exports = router;
