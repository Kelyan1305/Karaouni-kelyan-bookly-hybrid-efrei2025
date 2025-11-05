const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.PGHOST || 'localhost',
  port: process.env.PGPORT || 5432,
  user: process.env.PGUSER || 'postgres',
  password: process.env.PGPASSWORD || 'postgres',
  database: process.env.PGDATABASE || 'bookly_sql'
});

pool.on('error', (err) => console.error('Postgres pool error', err));

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool
};
