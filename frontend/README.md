# 📚 Bukuku — BookStore Frontend

Aplikasi toko buku online berbasis React + Tailwind CSS + Axios, terhubung ke backend Laravel.

---

## ⚡ Cara Menjalankan

```bash
# 1. Masuk ke folder project
cd bukuku-bookstore

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev
# → Buka http://localhost:3000
```

---

## ⚙️ Konfigurasi API

Buka file `src/utils/api.js` dan sesuaikan BASE_URL dengan URL Laravel kamu:

```js
const BASE_URL = "http://localhost:8000/api"; // ← ganti ini
```

Pastikan Laravel sudah mengaktifkan **CORS** (biasanya lewat `config/cors.php`).

---

## 📁 Struktur Folder

```
src/
├── components/
│   ├── UI.jsx          # Komponen reusable: Button, Input, Modal, Table, dll
│   ├── Navbar.jsx      # Navigasi user
│   └── BookCard.jsx    # Kartu buku (grid)
│
├── context/
│   ├── AuthContext.jsx # State login/logout global
│   └── CartContext.jsx # State keranjang belanja
│
├── pages/
│   ├── auth/
│   │   ├── LoginPage.jsx
│   │   └── RegisterPage.jsx
│   │
│   ├── user/
│   │   ├── HomePage.jsx    # Landing page + About Us + Hero
│   │   ├── BooksPage.jsx   # Daftar buku + search + filter
│   │   └── CartPage.jsx    # Keranjang + Checkout COD
│   │
│   └── admin/
│       ├── AdminLayout.jsx     # Sidebar admin
│       ├── DashboardPage.jsx   # Statistik ringkasan
│       ├── CategoriesPage.jsx  # CRUD kategori
│       ├── AdminBooksPage.jsx  # CRUD buku
│       ├── AdminUsersPage.jsx  # Daftar user
│       └── AdminOrdersPage.jsx # List & update status pesanan
│
├── utils/
│   └── api.js   # Axios instance + semua fungsi API
│
├── App.jsx      # Routing & entry utama
├── main.jsx
└── index.css
```

---

## 🔌 Endpoint API Laravel yang Dibutuhkan

### Auth
| Method | Endpoint       | Deskripsi            |
|--------|----------------|----------------------|
| POST   | /api/register  | Registrasi user baru |
| POST   | /api/login     | Login                |
| POST   | /api/logout    | Logout (Bearer token)|

### Categories
| Method | Endpoint              | Deskripsi        |
|--------|-----------------------|------------------|
| GET    | /api/categories       | List semua       |
| POST   | /api/categories       | Tambah baru      |
| PUT    | /api/categories/{id}  | Update           |
| DELETE | /api/categories/{id}  | Hapus            |

### Books
| Method | Endpoint         | Deskripsi                         |
|--------|------------------|-----------------------------------|
| GET    | /api/books       | List buku (query: search, category_id) |
| GET    | /api/books/{id}  | Detail buku                       |
| POST   | /api/books       | Tambah buku (multipart/form-data) |
| POST   | /api/books/{id}  | Update buku (+ `_method=PUT`)     |
| DELETE | /api/books/{id}  | Hapus buku                        |

### Users (Admin only)
| Method | Endpoint    | Deskripsi      |
|--------|-------------|----------------|
| GET    | /api/users  | List semua user|

### Orders
| Method | Endpoint                   | Deskripsi              |
|--------|----------------------------|------------------------|
| GET    | /api/orders                | List semua (admin)     |
| GET    | /api/orders/my             | Pesanan milik user     |
| POST   | /api/orders                | Buat pesanan baru      |
| PUT    | /api/orders/{id}/status    | Update status pesanan  |

### Contact
| Method | Endpoint      | Deskripsi           |
|--------|---------------|---------------------|
| POST   | /api/contact  | Kirim pesan kontak  |

---

## 👤 Role User

- **user** → akses halaman publik, buku, keranjang, checkout
- **admin** → akses panel admin (sidebar) dengan CRUD penuh

Role ditentukan dari field `role` pada response login.

---

## 🛒 Alur Checkout

1. User tambah buku ke keranjang
2. Buka halaman `/cart`
3. Klik "Lanjut ke Checkout"
4. Isi alamat & nomor telepon
5. Klik "Konfirmasi Pesanan" → POST ke `/api/orders`
6. Metode pembayaran: **COD (bayar saat buku tiba)**

---

## 📦 Tech Stack

- **React 18** — UI library
- **Tailwind CSS 3** — Styling
- **Axios** — HTTP client
- **Vite** — Build tool & dev server
- **DM Sans** (Google Fonts) — Tipografi
