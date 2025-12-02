const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const authMiddleware = require('../middleware/auth');

// Envoyer un message
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { orderId, message } = req.body;
    const userId = req.userId;

    if (!orderId || !message) {
      return res.status(400).json({ error: 'Commande et message requis' });
    }

    // Vérifier si l'utilisateur a accès à cette commande
    const orderCheck = await pool.query(
      'SELECT * FROM orders WHERE id = $1 AND user_id = $2',
      [orderId, userId]
    );

    // Vérifier si l'utilisateur est admin
    const userCheck = await pool.query(
      'SELECT is_admin FROM users WHERE id = $1',
      [userId]
    );

    const isAdmin = userCheck.rows[0]?.is_admin || false;

    if (orderCheck.rows.length === 0 && !isAdmin) {
      return res.status(403).json({ error: 'Accès refusé' });
    }

    const result = await pool.query(
      'INSERT INTO messages (order_id, user_id, message, is_admin) VALUES ($1, $2, $3, $4) RETURNING *',
      [orderId, userId, message, isAdmin]
    );

    res.status(201).json({
      message: 'Message envoyé',
      data: result.rows[0],
    });
  } catch (error) {
    console.error('Erreur envoi message:', error);
    res.status(500).json({ error: 'Erreur lors de l\'envoi du message' });
  }
});

// Récupérer les messages d'une commande
router.get('/:orderId', authMiddleware, async (req, res) => {
  try {
    const { orderId } = req.params;
    const userId = req.userId;

    // Vérifier l'accès
    const orderCheck = await pool.query(
      'SELECT * FROM orders WHERE id = $1 AND user_id = $2',
      [orderId, userId]
    );

    const userCheck = await pool.query(
      'SELECT is_admin FROM users WHERE id = $1',
      [userId]
    );

    const isAdmin = userCheck.rows[0]?.is_admin || false;

    if (orderCheck.rows.length === 0 && !isAdmin) {
      return res.status(403).json({ error: 'Accès refusé' });
    }

    const result = await pool.query(
      `SELECT m.*, u.full_name 
       FROM messages m
       LEFT JOIN users u ON m.user_id = u.id
       WHERE m.order_id = $1
       ORDER BY m.created_at ASC`,
      [orderId]
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Erreur récupération messages:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des messages' });
  }
});

module.exports = router;
