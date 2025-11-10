const { fail } = require('../utils/responseHelper');

function validateBook(req, res, next) {
  const { title, author, year } = req.body;
  if (!title || title.toString().trim() === '') {
    return res.status(400).json(fail("Field 'title' wajib diisi"));
  }
  if (!author || author.toString().trim() === '') {
    return res.status(400).json(fail("Field 'author' wajib diisi"));
  }
  if (year === undefined || year === null || year.toString().trim() === '') {
    return res.status(400).json(fail("Field 'year' wajib diisi"));
  }
  const yearNum = Number(year);
  if (!Number.isInteger(yearNum) || yearNum < 0) {
    return res.status(400).json(fail("Field 'year' harus angka tahun yang valid"));
  }
  next();
}

module.exports = validateBook;
