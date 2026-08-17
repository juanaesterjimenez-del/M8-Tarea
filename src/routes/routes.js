const { Router } = require('express');
const { getStatus, getAllBooks, createBook } = require('../controllers/books.controller');

const router = Router();

// Endpoint de prueba
router.get('/health', getStatus);

// Endpoints CRUD para libros
router.get('/books', getAllBooks);
router.post('/books', createBook);

module.exports = router;