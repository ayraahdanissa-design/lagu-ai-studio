# Aktivasi backend lirik Lagu AI Studio

Backend ini memakai Cloudflare Workers + Workers AI. Kode sudah ada, tetapi **belum aktif sampai dideploy dari akun Cloudflare yang berwenang**.

## Prasyarat

- Pemilik akun dewasa/wali menyelesaikan login dan persetujuan akses Cloudflare.
- Node.js dan npm tersedia pada komputer yang dipakai untuk deployment.
- Jangan pernah memasukkan password, API token, atau kode login ke GitHub, file proyek, atau percakapan.

## Deploy

1. Buka repositori GitHub dan unduh/clone proyek ke komputer.
2. Buka terminal pada folder `backend`.
3. Jalankan:

```bash
npx wrangler login
npx wrangler deploy
```

4. Selesaikan login Cloudflare pada halaman resmi yang dibuka oleh Wrangler. Pastikan akun tetap pada paket Free dan jangan mengaktifkan paket berbayar atau metode pembayaran.
5. Catat URL Worker yang dicetak setelah deploy. Bentuknya biasanya `https://lagu-ai-studio-lyrics.<subdomain>.workers.dev`.

## Uji layanan

Buka alamat berikut dengan mengganti bagian domain:

```
https://lagu-ai-studio-lyrics.<subdomain>.workers.dev/health
```

Respons yang diharapkan berisi `"ok":true` dan nama model.

Kemudian buka situs Lagu AI Studio, isi alamat Worker (tanpa akhiran slash) pada kolom **Alamat layanan AI lirik**, isi tema dan cerita, lalu tekan **BUAT LIRIK DENGAN AI**. Uji berhasil hanya jika lirik benar-benar muncul di kotak hasil lirik.

## Batas biaya

Workers AI menyediakan alokasi gratis harian yang terbatas. Setelah kuota habis, permintaan pada paket Free dapat gagal; jangan upgrade ke paket berbayar untuk proyek ini tanpa persetujuan wali. Pantau kuota di dashboard Cloudflare. Detail resmi: https://developers.cloudflare.com/workers-ai/platform/pricing/

## File backend

- `worker.js`: endpoint `GET /health` dan `POST /api/lyrics`.
- `wrangler.toml`: konfigurasi Worker dan binding AI.

Tidak ada token atau kredensial yang perlu ditulis ke source code.
