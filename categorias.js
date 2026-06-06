// src/routes/categorias.js
const express = require('express');
const router  = express.Router();
const db      = require('../config/database');

// GET /categorias - lista todas as categorias
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM categorias ORDER BY nome');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao buscar categorias', detalhe: err.message });
  }
});

module.exports = router;
