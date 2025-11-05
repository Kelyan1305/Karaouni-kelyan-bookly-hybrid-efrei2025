const Book = require('../models/Book.model');

exports.listBooks = async (req, res) => {
  try {
    const books = await Book.findAll();
    res.json(books);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

exports.createBook = async (req, res) => {
  try {
    const { title, author, available } = req.body;
    if (!title || !author) return res.status(400).json({ error: 'title et author requis' });
    const book = await Book.create({ title, author, available });
    res.status(201).json(book);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};
