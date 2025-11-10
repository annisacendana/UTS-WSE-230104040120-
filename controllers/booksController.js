const fs = require('fs');
const path = require('path');
const { success, fail } = require('../utils/responseHelper');

// Lokasi file data JSON
const dataPath = path.join(__dirname, '..', 'data', 'books.json');

// Fungsi bantu untuk baca & tulis file JSON
function readData() {
  const raw = fs.readFileSync(dataPath, 'utf8');
  return JSON.parse(raw || '[]');
}

function writeData(arr) {
  fs.writeFileSync(dataPath, JSON.stringify(arr, null, 2), 'utf8');
}

// GET /api/books
exports.getAll = (req, res) => {
  const books = readData();
  res.status(200).json(success(books));
};

// GET /api/books/:id
exports.getById = (req, res) => {
  const id = Number(req.params.id);
  const books = readData();
  const book = books.find(b => b.id === id);
  if (!book) return res.status(404).json(fail('Resource tidak ditemukan'));
  res.status(200).json(success(book));
};

// POST /api/books
exports.create = (req, res) => {
  const { title, author, year } = req.body;
  const books = readData();
  const newId = books.length ? Math.max(...books.map(b => b.id)) + 1 : 1;
  const book = { id: newId, title, author, year: Number(year) };
  books.push(book);
  writeData(books);
  res.status(201).json(success(book, 'Resource dibuat'));
};

// PUT /api/books/:id
exports.update = (req, res) => {
  const id = Number(req.params.id);
  const { title, author, year } = req.body;
  const books = readData();
  const idx = books.findIndex(b => b.id === id);
  if (idx === -1) return res.status(404).json(fail('Resource tidak ditemukan'));
  books[idx] = { ...books[idx], title, author, year: Number(year) };
  writeData(books);
  res.status(200).json(success(books[idx], 'Resource diperbarui'));
};

// DELETE /api/books/:id
exports.remove = (req, res) => {
  const id = Number(req.params.id);
  const books = readData();
  const idx = books.findIndex(b => b.id === id);
  if (idx === -1) return res.status(404).json(fail('Resource tidak ditemukan'));
  books.splice(idx, 1);
  writeData(books);

  // 204 = No Content → tidak ada body
  res.status(204).send();
};

// GET /api/info (opsional kalau mau pindah dari app.js)
exports.info = (req, res) => {
  const meta = {
    name: 'UTS-WSE-NIM0-books',
    description: 'API sederhana untuk resource books — akhir NIM 0',
    version: '1.0.0',
    endpoints: [
      { method: 'GET', path: '/api/books' },
      { method: 'GET', path: '/api/books/:id' },
      { method: 'POST', path: '/api/books' },
      { method: 'PUT', path: '/api/books/:id' },
      { method: 'DELETE', path: '/api/books/:id' },
      { method: 'GET', path: '/api/info' }
    ]
  };
  res.status(200).json(success(meta));
};
