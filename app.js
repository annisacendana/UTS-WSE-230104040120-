const express = require('express');
const helmet = require('helmet');
const morgan = require('morgan');
const cors = require('cors');
const booksRouter = require('./routes/books');
const { success } = require('./utils/responseHelper');

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/books', booksRouter);

app.get('/api/info', (req, res) => {
  res.status(200).json(success({
    course: 'Web Service Engineering',
    author: 'Nama Anda',
    nim: '...0',
    resource: 'books'
  }));
});

app.use((req, res) => {
  res.status(404).json({ status: 'fail', message: 'Endpoint tidak ditemukan' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ status: 'error', message: 'Internal Server Error' });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
