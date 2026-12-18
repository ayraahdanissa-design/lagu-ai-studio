# Lagu AI Studio

Aplikasi web untuk menyusun lirik, menyimpan proyek, dan menghubungkan proses pembuatan musik ke ACE-Step 1.5.

## Status

- Antarmuka web dan penyimpanan proyek lokal tersedia.
- Panel penghubung ACE-Step tersedia.
- Pembuatan MP3 memerlukan server ACE-Step 1.5 yang aktif dan dapat dijangkau melalui HTTPS.
- GitHub Pages hanya meng-host antarmuka web; GitHub Pages tidak menjalankan model AI atau komputasi musik.

## Penting untuk koneksi

Situs publik ini menggunakan HTTPS. Browser akan memblokir koneksi dari situs HTTPS ke alamat server HTTP biasa. Karena itu, alamat server pada panel harus berupa HTTPS dan server harus mengizinkan CORS untuk domain aplikasi.

Alamat `localhost` hanya menunjuk perangkat yang sedang membuka browser. Jika aplikasi dibuka dari HP, `localhost` menunjuk HP, bukan laptop.

## Generator cloud untuk dicoba dari HP

Aplikasi menyediakan tautan dan panel sematan (iframe) menuju demo ACE-Step di Hugging Face Spaces:
https://huggingface.co/spaces/ACE-Music/Ace-Step-v1.5

Demo tersebut dapat dicoba tanpa menyiapkan server milik sendiri. Ketersediaan, antrean, dan batas penggunaan mengikuti kebijakan Hugging Face/ZeroGPU dan dapat berubah. Jika panel sematan tidak tampil di browser, buka tautan demo secara langsung. Hasil audio tetap perlu diunduh dari demo lalu diimpor ke koleksi MP3 Lagu AI Studio; belum ada integrasi otomatis antara demo dan koleksi lokal.

## API ACE-Step

Panel menggunakan API resmi ACE-Step:
- `GET /health`
- `POST /v1/music/generate`
- `GET /v1/jobs/{job_id}` untuk memeriksa status pekerjaan
- hasil audio melalui `GET /v1/audio?path=...`

Dokumentasi: https://github.com/ACE-Music/ACE-Step-1.5/blob/main/docs/en/API.md

## Privasi

Jangan memasukkan kunci API ke perangkat atau situs yang tidak dipercaya. Kunci API hanya dimasukkan saat diperlukan dan tidak disimpan oleh formulir aplikasi.
