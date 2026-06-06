// src/routes/gastos.js
const express    = require('express');
const router     = express.Router();
const ctrl       = require('../controllers/gastosController');

// Resumo mensal (deve vir antes de /:id)
router.get('/resumo', ctrl.resumoMensal);

// CRUD de gastos
router.get('/',       ctrl.listar);
router.get('/:id',    ctrl.buscarPorId);
router.post('/',      ctrl.criar);
router.put('/:id',    ctrl.atualizar);
router.delete('/:id', ctrl.excluir);

module.exports = router;
