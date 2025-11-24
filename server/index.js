const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');

const db = require('./models');
const app = express();

app.use(cors());
app.use(bodyParser.json());

// FILE ROUTES
const dataPath = './data/data.json';

app.get('/file-data', (req, res) => {
  fs.readFile(dataPath, 'utf8', (err, data) => {
    if (err) return res.status(500).json({ error: "Ошибка чтения файла" });
    try {
      return res.json(JSON.parse(data));
    } catch (e) {
      return res.status(500).json({ error: "Неверный JSON" });
    }
  });
});

app.post('/file-data', (req, res) => {
  fs.writeFile(dataPath, JSON.stringify(req.body, null, 2), err => {
    if (err) return res.status(500).json({ error: "Ошибка записи файла" });
    return res.status(201).json({ message: "OK" });
  });
});

// API ROUTES
app.use('/api/products', require('./routes/products'));
app.use('/api/auth', require('./routes/auth'));

db.sequelize.sync().then(async () => {
  console.log("DB synced");

  await db.seedIfEmpty();

  const PORT = process.env.PORT || 4000;
  app.listen(PORT, () => console.log("Server running on", PORT));
});

