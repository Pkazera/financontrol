-- ============================================================
--  FinanControl - Script de Criacao do Banco de Dados
--  Grupo: Guilherme Siliviano (199908)
--         Ana Eliza Campos (194679)
--         Paulo Kaique Galvao (198084)
-- ============================================================

CREATE DATABASE IF NOT EXISTS financontrol
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE financontrol;

-- ------------------------------------------------------------
-- Tabela: usuarios
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS usuarios (
  id         INT          NOT NULL AUTO_INCREMENT,
  nome       VARCHAR(100) NOT NULL,
  email      VARCHAR(150) NOT NULL UNIQUE,
  senha_hash VARCHAR(255) NOT NULL,
  criado_em  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Tabela: categorias
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS categorias (
  id        INT         NOT NULL AUTO_INCREMENT,
  nome      VARCHAR(50) NOT NULL UNIQUE,
  icone     VARCHAR(10) NULL,
  cor_hex   VARCHAR(7)  NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB;

-- Categorias padrao
INSERT INTO categorias (nome, icone, cor_hex) VALUES
  ('Alimentacao',  '🍔', '#EF5350'),
  ('Transporte',   '🚌', '#42A5F5'),
  ('Saude',        '💊', '#66BB6A'),
  ('Educacao',     '📚', '#AB47BC'),
  ('Lazer',        '🎮', '#FFA726'),
  ('Moradia',      '🏠', '#26C6DA'),
  ('Outros',       '📦', '#78909C');

-- ------------------------------------------------------------
-- Tabela: gastos
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS gastos (
  id           INT            NOT NULL AUTO_INCREMENT,
  usuario_id   INT            NOT NULL,
  categoria_id INT            NOT NULL,
  descricao    VARCHAR(255)   NULL,
  valor        DECIMAL(10, 2) NOT NULL,
  data_gasto   DATE           NOT NULL,
  criado_em    DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  atualizado_em DATETIME      NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  CONSTRAINT fk_gastos_usuario   FOREIGN KEY (usuario_id)   REFERENCES usuarios(id)   ON DELETE CASCADE,
  CONSTRAINT fk_gastos_categoria FOREIGN KEY (categoria_id) REFERENCES categorias(id) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Indices para performance
-- ------------------------------------------------------------
CREATE INDEX idx_gastos_usuario   ON gastos (usuario_id);
CREATE INDEX idx_gastos_categoria ON gastos (categoria_id);
CREATE INDEX idx_gastos_data      ON gastos (data_gasto);

-- ------------------------------------------------------------
-- View: resumo_mensal
-- ------------------------------------------------------------
CREATE OR REPLACE VIEW resumo_mensal AS
SELECT
  g.usuario_id,
  YEAR(g.data_gasto)  AS ano,
  MONTH(g.data_gasto) AS mes,
  c.nome              AS categoria,
  c.cor_hex,
  COUNT(*)            AS qtd_gastos,
  SUM(g.valor)        AS total
FROM gastos g
JOIN categorias c ON c.id = g.categoria_id
GROUP BY g.usuario_id, ano, mes, c.id;

-- ------------------------------------------------------------
-- Dados de exemplo
-- ------------------------------------------------------------
INSERT INTO usuarios (nome, email, senha_hash) VALUES
  ('Guilherme Siliviano', 'guilherme@email.com', '$2b$10$examplehashguilherme'),
  ('Ana Eliza Campos',    'ana@email.com',       '$2b$10$examplehashanae');

INSERT INTO gastos (usuario_id, categoria_id, descricao, valor, data_gasto) VALUES
  (1, 1, 'Almoco restaurante',   35.90, CURDATE()),
  (1, 2, 'Uber para a faculdade', 18.50, CURDATE()),
  (1, 4, 'Livro de calculo',     79.90, CURDATE()),
  (1, 5, 'Cinema',               32.00, CURDATE()),
  (2, 1, 'Mercado semanal',     120.00, CURDATE()),
  (2, 3, 'Farmacia',             45.00, CURDATE());
