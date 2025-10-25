import express from 'express'
import pkg from 'pg'
const { Client } = pkg

const app = express()
const PORT = process.env.PORT || 3000

const dbClient = new Client({
  host: process.env.DB_HOST || 'db',
  port: process.env.DB_PORT || 5432,
  user: process.env.POSTGRES_USER || 'admin',
  password: process.env.POSTGRES_PASSWORD || '12345',
  database: process.env.POSTGRES_DB || 'parcial_db'
})

dbClient.connect().catch(err => {
  console.error('Error conectando a DB:', err.message)
})

app.get('/', async (_req, res) => {
  res.json({
    nombre: "Rodolfo Armando Hernandez Esquina",
    expediente: "26096",
    codigo: "HE22-I04-001"
  })
})

app.get('/health', (_req, res) => {
  res.json({ status: 'OK' })
})

app.get('/db-check', async (_req, res) => {
  try {
    const result = await dbClient.query('SELECT NOW() as now')
    res.json({ db: 'OK', now: result.rows[0].now })
  } catch (err) {
    res.status(500).json({ db: 'ERROR', error: err.message })
  }
})

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`)
})

