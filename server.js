require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectMongo } = require('./config/db.mongo');
const db = require('./config/db.postgres');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (_, res) => res.send('Bookly Hybrid API 🚀'));

app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/books', require('./routes/bookRoutes'));
app.use('/api/profiles', require('./routes/profileRoutes'));
app.get('/api/user-full/:id', require('./controllers/profileController').getUserFull);

const PORT = process.env.PORT || 4000;

async function start() {
  try {
    await db.query('SELECT 1');
    console.log('✅ PostgreSQL connecté');
    await connectMongo();
    app.listen(PORT, () => console.log(`✅ API sur http://localhost:${PORT}`));
  } catch (e) {
    console.error('Échec de démarrage', e);
    process.exit(1);
  }
}
start();
