const db = require('../config/db');

// Endpoint de prueba
const getStatus = (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'API REST funcional y respondiendo correctamente.',
    timestamp: new Date()
  });
};

// Obtener todos los libros
const getAllBooks = async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM books ORDER BY id ASC');
    res.status(200).json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Error al consultar los libros.' });
  }
};

// Agregar un nuevo libro
const createBook = async (req, res) => {
  const { title, author, published_year } = req.body;

  // Validación básica
  if (!title || !author) {
    return res.status(400).json({
      success: false,
      error: 'Los campos "title" y "author" son obligatorios.'
    });
  }

  try {
    const query = `
      INSERT INTO books (title, author, published_year) 
      VALUES ($1, $2, $3) 
      RETURNING *;
    `;
    const values = [title, author, published_year];
    const result = await db.query(query, values);

    res.status(201).json({
      success: true,
      message: 'Libro creado exitosamente.',
      data: result.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Error al agregar el libro.' });
  }
};

module.exports = {
  getStatus,
  getAllBooks,
  createBook
};