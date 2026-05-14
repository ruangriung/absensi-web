# Web Absensi dengan Google Sheets Real-time

Aplikasi absensi berbasis web dengan React + Vite, mengandalkan Google Sheets API sebagai database real-time dan Google OAuth untuk autentikasi.

## Persiapan Server-less (Google Sheets + OAuth)

Agar aplikasi dapat berfungsi, ikuti langkah berikut:

### 1. Setup Google Cloud Project
1. Buka [Google Cloud Console](https://console.cloud.google.com/).
2. Buat Project Baru.
3. Buka **APIs & Services > Library**, cari **Google Sheets API** lalu klik **Enable**.

### 2. Setup OAuth Consent Screen
1. Masuk ke **APIs & Services > OAuth consent screen**.
2. Pilih jenis user "External" (atau "Internal" jika Anda memakai Google Workspace).
3. Isi informasi nama aplikasi dan email support.
4. Pada tahapan **Scopes**, tambahkan scope berikut:
   - `.../auth/userinfo.email`
   - `.../auth/userinfo.profile`
   - `.../auth/spreadsheets`
5. Simpan dan tambahkan email Anda sebagai Test User jika masih dalam mode Testing.

### 3. Buat Credentials
1. Buka **APIs & Services > Credentials**.
2. Buka **Create Credentials > OAuth client ID**.
3. Pilih Application type **Web application**.
4. Tambahkan bagian *Authorized JavaScript origins* dan *Authorized redirect URIs* sesuai domain aplikasi Anda (atau `http://localhost:3000` untuk dev).
5. Copy **Client ID**.
6. Kembali ke menu Credentials, klik **Create Credentials > API Key**.
7. Copy **API Key**.

### 4. Setup Google Sheets
1. Buat Spreadsheet baru di Google Sheets.
2. Buat tiga *sheet* (tab) dengan nama persis seperti di bawah:
   - `karyawan` (Kolom: ID, Nama, Email, Jabatan, StatusAktif)
   - `absensi` (Kolom: ID, Tanggal, User ID, Status, Waktu, Keterangan, DiisiOleh)
   - `users` (Opsional, untuk tracking data manual)
3. Karena aplikasi ini berbasis client-side murni, Anda **wajib** membagikan akses edit spreadsheet ini (`Share > Editor`) kepada setiap akun email yang diizinkan untuk login dan absensi. Jika semua karyawan boleh akses, atur sharing ke domain workspace Anda atau *Anyone with the link can Edit*.
4. Ambil **Spreadsheet ID** dari URL Spreadsheet Anda (contoh: `https://docs.google.com/spreadsheets/d/INI_SPREADSHEET_ID/edit`).

### 5. Konfigurasi Lingkungan (`.env`)
Salin file `.env.example` menjadi `.env` lalu masukkan seluruh credential yang Anda dapat dari tahapan sebelumya:
```env
VITE_GOOGLE_CLIENT_ID="xxx.apps.googleusercontent.com"
VITE_GOOGLE_SHEETS_API_KEY="AIzaSy_xxx"
VITE_SPREADSHEET_ID="xxx"
VITE_ALLOWED_DOMAIN="" # Kosongkan jika allow public, atau isi 'perusahaan.com'
VITE_ADMIN_EMAILS="admin1@contoh.com,admin2@contoh.com"
```

## Menjalankan Aplikasi
Aplikasi ini sudah dipaket dan diinstall untuk langsung dijalankan melalui script vite standar.
Cukup jalankan server dev, dan Anda bisa mulai menggunakannya.
