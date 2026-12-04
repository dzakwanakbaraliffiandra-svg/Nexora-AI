# NEXORA AI Web Prototype

## Menjalankan di komputer
1. Install Node.js versi 18 atau lebih baru.
2. Ekstrak folder proyek.
3. Buka terminal di folder proyek, lalu jalankan `npm install`.
4. Salin `.env.example` menjadi `.env`.
5. Isi `OPENAI_API_KEY` dengan API key milikmu sendiri untuk mengaktifkan AI sungguhan.
6. Jalankan `npm start`.
7. Buka `http://localhost:3000`.

Tanpa API key, web tetap bisa dibuka dalam DEMO MODE, tetapi balasan chat dan pembuatan gambar hanya simulasi.

## Fitur
- Dashboard NEXORA AI responsif untuk desktop dan HP.
- Chat dengan mode Auto, Fast, Deep, Coding, Creative, dan Research.
- Image Studio.
- Riwayat chat sementara selama halaman belum di-refresh.
- API key disimpan di server melalui `.env`, bukan di browser.

## Catatan
- Ini adalah prototype awal dengan satu provider API, bukan gabungan otomatis GPT, Claude, Gemini, dan DeepSeek.
- Penggunaan API dapat menimbulkan biaya sesuai akun dan tarif provider. Jaga kerahasiaan API key; jangan kirim file `.env` ke orang lain atau unggah ke GitHub.
- Belum termasuk login, database Supabase, penyimpanan riwayat permanen, atau deployment.
