// src/controllers/gastosController.js
// Logica de negocio para os gastos (CRUD)

const db = require('../config/database');

// GET /gastos?usuario_id=1&mes=6&ano=2025&categoria_id=2
async function listar(req, res) {
  try {
    const { usuario_id, mes, ano, categoria_id } = req.query;

    if (!usuario_id) {
      return res.status(400).json({ erro: 'usuario_id e obrigatorio' });
    }

    let sql = `
      SELECT g.id, g.descricao, g.valor, g.data_gasto, g.criado_em,
             c.id AS categoria_id, c.nome AS categoria, c.cor_hex, c.icone
      FROM gastos g
      JOIN categorias c ON c.id = g.categoria_id
      WHERE g.usuario_id = ?
    `;
    const params = [usuario_id];

    if (mes && ano) {
      sql += ' AND MONTH(g.data_gasto) = ? AND YEAR(g.data_gasto) = ?';
      params.push(mes, ano);
    }
    if (categoria_id) {
      sql += ' AND g.categoria_id = ?';
      params.push(categoria_id);
    }

    sql += ' ORDER BY g.data_gasto DESC';

    const [rows] = await db.execute(sql, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao buscar gastos', detalhe: err.message });
  }
}

// GET /gastos/:id
async function buscarPorId(req, res) {
  try {
    const [rows] = await db.execute(
      `SELECT g.*, c.nome AS categoria, c.cor_hex, c.icone
       FROM gastos g JOIN categorias c ON c.id = g.categoria_id
       WHERE g.id = ?`,
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ erro: 'Gasto nao encontrado' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao buscar gasto', detalhe: err.message });
  }
}

// POST /gastos
async function criar(req, res) {
  try {
    const { usuario_id, categoria_id, descricao, valor, data_gasto } = req.body;

    if (!usuario_id || !categoria_id || !valor || !data_gasto) {
      return res.status(400).json({ erro: 'Campos obrigatorios: usuario_id, categoria_id, valor, data_gasto' });
    }
    if (isNaN(valor) || Number(valor) <= 0) {
      return res.status(400).json({ erro: 'O valor deve ser um numero positivo' });
    }

    const [result] = await db.execute(
      'INSERT INTO gastos (usuario_id, categoria_id, descricao, valor, data_gasto) VALUES (?, ?, ?, ?, ?)',
      [usuario_id, categoria_id, descricao || null, valor, data_gasto]
    );

    res.status(201).json({ mensagem: 'Gasto criado com sucesso', id: result.insertId });
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao criar gasto', detalhe: err.message });
  }
}

// PUT /gastos/:id
async function atualizar(req, res) {
  try {
    const { categoria_id, descricao, valor, data_gasto } = req.body;

    const [result] = await db.execute(
      `UPDATE gastos
       SET categoria_id = COALESCE(?, categoria_id),
           descricao    = COALESCE(?, descricao),
           valor        = COALESCE(?, valor),
           data_gasto   = COALESCE(?, data_gasto)
       WHERE id = ?`,
      [categoria_id, descricao, valor, data_gasto, req.params.id]
    );

    if (result.affectedRows === 0) return res.status(404).json({ erro: 'Gasto nao encontrado' });
    res.json({ mensagem: 'Gasto atualizado com sucesso' });
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao atualizar gasto', detalhe: err.message });
  }
}

// DELETE /gastos/:id
async function excluir(req, res) {
  try {
    const [result] = await db.execute('DELETE FROM gastos WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ erro: 'Gasto nao encontrado' });
    res.json({ mensagem: 'Gasto excluido com sucesso' });
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao excluir gasto', detalhe: err.message });
  }
}

// GET /gastos/resumo?usuario_id=1&mes=6&ano=2025
async function resumoMensal(req, res) {
  try {
    const { usuario_id, mes, ano } = req.query;
    if (!usuario_id) return res.status(400).json({ erro: 'usuario_id e obrigatorio' });

    const [rows] = await db.execute(
      `SELECT categoria, cor_hex, qtd_gastos, total
       FROM resumo_mensal
       WHERE usuario_id = ? AND mes = ? AND ano = ?`,
      [usuario_id, mes || new Date().getMonth() + 1, ano || new Date().getFullYear()]
    );

    const totalGeral = rows.reduce((acc, r) => acc + Number(r.total), 0);
    res.json({ total_geral: totalGeral.toFixed(2), por_categoria: rows });
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao buscar resumo', detalhe: err.message });
  }
}

module.exports = { listar, buscarPorId, criar, atualizar, excluir, resumoMensal };
