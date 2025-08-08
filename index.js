require('dotenv').config();
const express = require('express');
const fs = require('fs');
const { loadSources, addSource, removeSource } = require('./src/sources');
const { analyzeSources } = require('./src/analyzer');

const app = express();
app.use(express.json());

app.get('/sources', (req, res) => {
  const sources = loadSources();
  res.json(sources);
});

app.post('/sources', (req, res) => {
  const { name, url } = req.body;
  addSource(name, url);
  res.json({ message: 'Fonte adicionada com sucesso' });
});

app.delete('/sources/:name', (req, res) => {
  const { name } = req.params;
  const removed = removeSource(name);
  if (removed) {
    res.json({ message: 'Fonte removida' });
  } else {
    res.status(404).json({ error: 'Fonte não encontrada' });
  }
});

app.get('/analyze', async (req, res) => {
  try {
    const result = await analyzeSources();
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
