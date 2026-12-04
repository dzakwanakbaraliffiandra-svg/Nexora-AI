# NEXORA AI — Modular Backend

Backend modular Node.js + Express. Struktur folder memisahkan route, autentikasi, router AI, provider, dan media.

## Menjalankan
1. Install Node.js 20 atau lebih baru.
2. Ekstrak ZIP, lalu buka terminal di folder proyek.
3. Jalankan `npm install`.
4. Salin `.env.example` menjadi `.env`.
5. Isi `JWT_SECRET` dengan string acak yang panjang dan API key provider yang digunakan.
6. Jalankan `npm start` (atau `npm run dev` untuk mode pengembangan).

Server berjalan di `http://localhost:3000`.

## Endpoint
- `GET /api/health` — status server.
- `GET /api/config` — status ketersediaan API key (tidak menampilkan nilainya).
- `POST /api/auth/register` — `{ "email": "...", "password": "minimal 8 karakter" }`.
- `POST /api/auth/login` — `{ "email": "...", "password": "..." }`.
- `POST /api/chat` — membutuhkan `Authorization: Bearer <token>` dan body `{ "message": "Halo", "provider": "openai" }`.
- `GET /api/chat/history` — membutuhkan token.
- `POST /api/media/image` — membutuhkan token dan body `{ "prompt": "..." }`.

## Provider
Provider chat yang disiapkan: OpenAI, OpenRouter, Anthropic, dan Gemini. Provider harus memiliki API key pada `.env`. Endpoint gambar memakai Replicate dan memerlukan `REPLICATE_API_TOKEN`.

## Catatan keamanan
- Jangan membagikan file `.env` atau API key.
- Ganti `JWT_SECRET` sebelum deployment.
- Penyimpanan JSON cocok untuk prototipe lokal, bukan beban produksi atau banyak server.
- Tambahkan database, CORS policy, validasi input lanjutan, dan rate limiting terdistribusi sebelum deployment publik.
- Integrasi media lain (video, audio, musik) belum diaktifkan pada versi modular awal ini; adapter dapat ditambahkan di `src/media/`.
