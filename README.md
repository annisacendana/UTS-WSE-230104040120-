# 📘 UTS Web Service Engineering  
## Resource: Books (Akhir NIM 0)

### 👩‍💻 Identitas Diri
| Data | Keterangan |
|------|-------------|
| **Nama** | An Nisa Putri Cendana |
| **NIM** | 230104040120 |
| **Kelas** | TI 23 A |
| **Mata Kuliah** | Web Service Engineering |
| **Dosen Pengampu** | Muhayat, M.IT |

---

## 📖 Deskripsi Proyek
Proyek ini merupakan implementasi **RESTful API** sederhana untuk resource **Books** (karena akhir NIM = 0).  
API ini dibangun menggunakan **Node.js** dan **Express.js** tanpa database — data disimpan pada file JSON lokal (`data/books.json`).

Tujuan utamanya adalah menerapkan prinsip RESTful yang mencakup:
- Resource-Oriented URI (`/api/books`)
- Penggunaan HTTP Method yang benar (GET, POST, PUT, DELETE)
- Stateless communication
- Konsistensi Status Code
- Format Response JSON standar
- Validasi input
- Error handling & discoverability (endpoint `/api/info`)

---

## ⚙️ Teknologi yang Digunakan
- Node.js
- Express.js
- Helmet (security)
- Morgan (HTTP logger)
- CORS
- Nodemon (dev tool)

---

## 🚀 Cara Menjalankan Project

1. Clone atau buat folder project baru:
   ```bash
   git clone <repository-url>
   cd UTS-WSE-230104040120

   Install dependency:
npm install



Jalankan server:
npm run dev



Server akan berjalan di:
http://localhost:3000




📂 Struktur Folder
UTS-WSE-NIM0-books/
├─ app.js
├─ package.json
├─ README.md
├─ data/
│  └─ books.json
├─ routes/
│  └─ books.js
├─ controllers/
│  └─ booksController.js
├─ middlewares/
│  └─ validateBook.js
└─ utils/
   └─ responseHelper.js


🔗 Endpoint API
MethodEndpointDeskripsiBody (JSON)Status CodeGET/api/booksMenampilkan semua data buku—200GET/api/books/:idMenampilkan data buku berdasarkan ID—200POST/api/booksMenambah data buku baru{ "title", "author", "year" }201PUT/api/books/:idMengubah data buku berdasarkan ID{ "title", "author", "year" }200DELETE/api/books/:idMenghapus data buku berdasarkan ID—204GET/api/infoMenampilkan metadata informasi API—200

🧾 Format Response JSON
✅ Response Berhasil
{
    "status": "success",
    "message": "Resource dibuat",
    "data": {
        "id": 4,
        "title": "Harga Sebuah Percaya",
        "author": "Tere Liye",
        "year": 2021
    }
}

❌ Response Gagal (Validasi)
{
    "status": "fail",
    "message": "Field 'title' wajib diisi"
}


🛡️ Validasi Input Buku
Validasi dilakukan menggunakan middleware validateBook.js.
FieldWajibTipe DataKeterangantitle✅stringTidak boleh kosongauthor✅stringHarus diisiyear✅numberHarus berupa angka tahun valid
Jika ada field yang tidak sesuai, maka response akan berupa JSON dengan status 400 (Bad Request).

🧩 Prinsip RESTful yang Diterapkan
NoPrinsip RESTfulImplementasi1Resource-Oriented URI/api/books2HTTP MethodsGET, POST, PUT, DELETE3StatelessTidak menyimpan state di server4Status Codes200, 201, 204, 400, 404, 5005JSON RepresentationSemua response dalam JSON6Validation & Error HandlingMiddleware validateBook.js7DiscoverabilityEndpoint /api/info menjelaskan API

🧠 Contoh Pengujian CRUD
▶️ 1. GET /api/books
Menampilkan semua buku
curl http://localhost:3000/api/books

▶️ 2. GET /api/books/1
Menampilkan buku dengan id = 1
curl http://localhost:3000/api/books/1

▶️ 3. POST /api/books
Menambah buku baru
{
  "title": "Harga Sebuah Percaya",
  "author": "Tere Liye",
  "year": 2021
}

▶️ 4. PUT /api/books/1
Memperbarui data buku
{
  "title": "Harga Sebuah Percaya (Cover Baru)",
  "author": "Tere Liye",
  "year": 2024
}

▶️ 5. DELETE /api/books/3
Menghapus buku dengan id = 3
Status Code: 204 No Content

📜 Contoh Data Awal (data/books.json)
[
  {
    "id": 1,
    "title": "Babel",
    "author": "R.F Kuang",
    "year": 2024
  },
  {
    "id": 2,
    "title": "Petualangan 5 Sekawan Bahaya di Tanjung Badai",
    "author": "Enid Blyton",
    "year": 1987
  },
  {
    "id": 4,
    "title": "Harga Sebuah Percaya (Cover Baru)",
    "author": "Tere Liye",
    "year": 2024
  }
]

💡 Keterangan Tambahan


Semua endpoint berbasis JSON.


Data disimpan menggunakan file JSON lokal, bukan database.


Server dijalankan pada port 3000.


helmet, morgan, dan cors digunakan untuk keamanan dan logging.



🧩 Contoh Screenshot yang Disarankan
NoEndpointStatus CodeKeterangan1GET /api/books200Menampilkan semua data2POST /api/books201Tambah data berhasil3POST /api/books (data tidak valid)400Validasi gagal4PUT /api/books/:id200Data diperbarui5DELETE /api/books/:id204Data dihapus6GET /api/info200Informasi API

✨ Kesimpulan
Proyek UTS Web Service Engineering ini berhasil menerapkan seluruh 7 prinsip RESTful API dengan baik.
API berfungsi penuh untuk operasi CRUD pada resource books, menggunakan pendekatan stateless, JSON-based, dan status code yang konsisten.
Implementasi ini bisa dikembangkan lebih lanjut dengan:


Menambahkan database (MySQL / MongoDB)


Autentikasi pengguna (JWT)


Deploy ke layanan cloud seperti Render atau Railway.



📚 Selesai — UTS Web Service Engineering (Books API)
© 2025 - An Nisa Putri Cendana | TI 23 A

---

Setelah kamu buat file baru bernama `README.md` (di folder yang sama dengan `app.js` dan `package.json`),  
➡️ **tempel semua isi di atas**,  
➡️ **tekan Ctrl + S**,  
dan selesai 🎉  

Mau aku bantu buatkan juga **tabel hasil pengujian CRUD (hasil nyata dari Postman)** biar bisa kamu salin ke laporan PDF UTS?

