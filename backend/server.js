const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

pool.query(`
  CREATE TABLE IF NOT EXISTS sensores (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(100),
  localizacao VARCHAR(100),
  temperatura VARCHAR(20)
)
`);

app.get("/sensores", async (req, res) => {
  const result = await pool.query("SELECT * FROM sensores ORDER BY id DESC");
  res.json(result.rows);
});

app.post("/sensores", async (req, res) => {
  const { nome, localizacao, temperatura } = req.body;

  await pool.query(
    "INSERT INTO sensores (nome, localizacao, temperatura) VALUES ($1, $2, $3)",
    [nome, localizacao, temperatura]
  );

  res.json({ message: "Cadastrado!" });
});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});
