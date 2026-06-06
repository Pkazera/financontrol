# FinanControl — Back-end API

API REST para o aplicativo de controle de gastos pessoais.

## Tecnologias
- Node.js + Express
- MySQL (mysql2)
- dotenv, cors, bcryptjs

## Como rodar

```bash
# 1. Instalar dependencias
npm install

# 2. Copiar o .env e preencher com suas credenciais
cp .env.example .env

# 3. Criar o banco de dados
mysql -u root -p < ../financontrol.sql

# 4. Iniciar o servidor
npm run dev
```

## Rotas da API

| Metodo | Rota                        | Descricao                     |
|--------|-----------------------------|-------------------------------|
| GET    | /api/gastos                 | Lista gastos (com filtros)    |
| GET    | /api/gastos/:id             | Busca gasto por ID            |
| POST   | /api/gastos                 | Cria novo gasto               |
| PUT    | /api/gastos/:id             | Atualiza gasto                |
| DELETE | /api/gastos/:id             | Exclui gasto                  |
| GET    | /api/gastos/resumo          | Resumo mensal por categoria   |
| GET    | /api/categorias             | Lista todas as categorias     |

## Integrantes
- Guilherme Siliviano de Souza — RA: 199908
- Ana Eliza Campos Teixeira — RA: 194679
- Paulo Kaique Galvao dos Santos — RA: 198084
