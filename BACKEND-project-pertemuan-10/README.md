
# Sistem Katalog Produk UMKM Pertanian

## 1. Deskripsi Proyek

Sistem Katalog Produk UMKM Pertanian merupakan aplikasi berbasis web yang digunakan untuk mengelola dan menampilkan data produk UMKM pertanian.

Aplikasi ini dibuat menggunakan frontend HTML, CSS, dan JavaScript serta backend Flask dengan database MySQL.

Sistem memiliki halaman Dashboard Admin untuk mengelola produk dan Dashboard User untuk melihat katalog produk.

## 2. Teknologi yang Digunakan

- HTML
- CSS
- JavaScript (ES Modules)
- Fetch API
- Python
- Flask
- MySQL
- Flask-SQLAlchemy
- RESTful API

## 3. Fitur Aplikasi

- Menampilkan data produk (GET).
- Menambahkan produk (POST).
- Mengubah data produk (PUT).
- Menghapus produk (DELETE).
- Pencarian produk (Search).
- Pagination.
- Serialisasi data JSON.
- Dashboard Admin.
- Dashboard User.
- Relasi tabel kategori dan produk.
- Integrasi Flask dengan MySQL menggunakan SQLAlchemy.
- Integrasi MongoDB untuk menyimpan log aktivitas.
- Validasi data menggunakan Marshmallow.
- CORS untuk menghubungkan frontend dan backend.
- Global Error Handlers untuk menangani kesalahan HTTP.


## 4. Struktur Proyek

```text
BACKEND-project-pertemuan-10/
│
├── app/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── schemas/
│   └── __init__.py
│
├── config.py
├── requirements.txt
├── run.py
└── README.md
```


## 5. Konfigurasi Database

Aplikasi menggunakan dua jenis database, yaitu MySQL sebagai database relasional (RDBMS) dan MongoDB sebagai database NoSQL.

### A. MySQL

- Database: db_backend_stikom
- Username: root
- Password: kosong
- Host: localhost
- Port: 3306

Konfigurasi MySQL terdapat pada file `app/config.py`.

### B. MongoDB

- Database: db_backend_logs
- Host: localhost
- Port: 27017

MongoDB digunakan untuk menyimpan data log aktivitas aplikasi.

Konfigurasi MongoDB juga terdapat pada file `app/config.py`.

## 6. Cara Instalasi

### A. Clone Repository

```bash
git clone URL_REPOSITORY
```

### B. Masuk ke Folder Backend

```bash
cd BACKEND-project-pertemuan-10
```

### C. Membuat Virtual Environment

```bash
python -m venv venv
```

### D. Mengaktifkan Virtual Environment

Windows Git Bash:

```bash
source venv/Scripts/activate
```

### E. Menginstal Dependencies

```bash
pip install -r requirements.txt
```


## 7. Cara Menjalankan Backend

Pastikan MySQL dan MongoDB sudah berjalan.

Aktifkan virtual environment:

```bash
source venv/Scripts/activate
```

Instal dependencies:

```bash
pip install -r requirements.txt
```

Jalankan aplikasi backend:

```bash
python run.py
```

Backend berjalan pada alamat:

http://127.0.0.1:5000

Aplikasi menggunakan Flask dengan mode debug untuk membantu proses pengembangan.


## 8. Endpoint API

### A. Katalog Produk

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | /api/v1/advanced/products | Menampilkan produk dengan pagination dan search |
| POST | /api/v1/advanced/products/transaction-demo | Menambahkan kategori dan produk |
| PUT | /api/v1/advanced/products/{id} | Memperbarui produk |
| DELETE | /api/v1/advanced/products/{id} | Menghapus produk |

### B. Modul Backend Lainnya

Aplikasi juga mendaftarkan beberapa Blueprint:

- Product Routes
- Product Database Routes
- Advanced Routes
- MongoDB Log Routes
- Validation Routes


### C. Validation Routes (Marshmallow)

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | /api/v1/auth-val/register | Validasi data registrasi menggunakan Marshmallow |
| GET | /api/v1/auth-val/trigger-500-demo | Menguji Global Error Handler 500 |

Validasi registrasi meliputi:
- Pemeriksaan Content-Type JSON.
- Pemeriksaan format JSON.
- Validasi data menggunakan UserRegisterSchema.
- Penanganan kesalahan validasi menggunakan ValidationError.
- Serialisasi data respons menggunakan dump().
- Menyembunyikan field password pada respons.


## 9. Konfigurasi Aplikasi

Aplikasi Flask dibuat menggunakan fungsi `create_app()` pada file `app/__init__.py`.

Konfigurasi aplikasi meliputi:

- Memuat konfigurasi dari Config.
- Mengaktifkan Flask-CORS.
- Menginisialisasi SQLAlchemy.
- Mendaftarkan Blueprint.
- Mengaktifkan Global Error Handlers.
- Membuat tabel database menggunakan `db.create_all()`.


## 10. Pengujian API

Pengujian API dilakukan menggunakan Thunder Client.

Pengujian meliputi:
- GET untuk mengambil data produk.
- POST untuk menambahkan produk.
- PUT untuk memperbarui produk.
- DELETE untuk menghapus produk.
- Search untuk mencari produk.
- Pagination untuk membagi data produk ke beberapa halaman.

## 11. Frontend

Frontend dijalankan menggunakan ekstensi Live Server pada Visual Studio Code.

Halaman frontend terdiri dari:
- index.html
- dashboard-admin.html
- dashboard-user.html

## 12. Kesimpulan

Aplikasi Sistem Katalog Produk UMKM Pertanian berhasil dibuat dengan mengintegrasikan frontend dan backend menggunakan RESTful API serta database MySQL.
