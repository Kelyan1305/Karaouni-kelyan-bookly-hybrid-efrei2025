const db = require('../config/db.postgres');

const User = {
  async create({ name, email }) {
    const q = 'INSERT INTO users(name, email) VALUES($1, $2) RETURNING *';
    const { rows } = await db.query(q, [name, email]);
    return rows[0];
  },
  async findAll() {
    const { rows } = await db.query('SELECT * FROM users ORDER BY id ASC');
    return rows;
  },
  async findById(id) {
    const { rows } = await db.query('SELECT * FROM users WHERE id = $1', [id]);
    return rows[0] || null;
  }
};

module.exports = User;
