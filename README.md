# Portofolio Aura Ryani Zahwa

Portofolio satu halaman dengan ringkasan dan detail DataByte serta Finesse. Situs statis ada di folder public.

## Jalankan lokal

    python -m http.server 8000 --bind 127.0.0.1 --directory public

Buka http://127.0.0.1:8000/. Tautan langsung ke detail ada di /#databyte-details dan /#finesse-details.

## Deploy ke Vercel

Di Vercel, buat proyek dengan mengimpor repository Narasthetic/portofolio-aura. Gunakan root repository dan branch produksi main. File vercel.json menetapkan preset Other dan folder output public. Situs dilayani langsung dari berkas statis dan tidak memerlukan build, instalasi dependensi, atau environment variable.

Setelah deployment produksi berstatus Ready, buka tab Domains untuk melihat alamat .vercel.app yang diberikan Vercel.

## Deploy ke VPS

Jika memakai VPS, sajikan isi folder public dari document root domain.
