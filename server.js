import express from 'express'

const app = express()
const PORT = process.env.PORT || 3000

app.get('/', (_req, res) => {
  res.json({
    nombre: "RODOLFO ARMANDO HERNANDEZ ESQUINA",
    expediente: "26096",
    codigo: "HE22-I04-001"
  })
})

app.get('/health', (_req, res) => {
  res.json({ status: 'OK' })
})

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`)
})

