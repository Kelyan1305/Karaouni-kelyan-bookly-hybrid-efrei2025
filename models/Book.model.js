const db = require('../config/db.postgres');

const Book = {
  async create({ title, author, available = true }) {
    const q = 'INSERT INTO books(title, author, available) VALUES($1,$2,$3) RETURNING *';
    const { rows } = await db.query(q, [title, author, available]);
    return rows[0];
  },
  async findAll() {
    const { rows } = await db.query('SELECT * FROM books ORDER BY id ASC');
    return rows;
  }
};

module.exports = Book;
